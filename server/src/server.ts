import cors from '@fastify/cors'
import Fastify from 'fastify'
import z, { ZodError } from 'zod'
import { env } from './env'
import { linkRoutes } from './http/controllers/links/routes'
import { HttpError } from './http/errors/http-error'
import { logger } from './lib/pino'

const server = Fastify()

server.register(cors, {
  origin: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
})

server.register(linkRoutes)

server.setErrorHandler((error, _, reply) => {
  if (error instanceof ZodError) {
    const tree = z.treeifyError(error)

    logger.error(error, 'Erro de validação')
    return reply.status(400).send({
      message: 'Erro de validação',
      issues: tree,
    })
  }

  if (error instanceof HttpError) {
    const code = error.statusCode ?? 400
    const message = error.message ?? 'Erro na requisição'

    logger.error(error, `${message} (${code})`)
    return reply.status(code).send({ message })
  }

  if (error instanceof Error) {
    logger.error(error, 'Erro inesperado na aplicação')
    return reply.status(500).send({
      message: 'Internal server error',
    })
  }

  // Fallback para erros não mapeados
  logger.error({ error }, 'Erro não tratado')
  return reply.status(500).send({ message: 'Internal server error' })
})

server
  .listen({
    port: env.PORT,
    host: '0.0.0.0',
  })
  .then(() => {
    logger.info('HTTP server running')
  })
