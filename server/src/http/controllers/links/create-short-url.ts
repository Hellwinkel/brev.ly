import type { FastifyReply, FastifyRequest } from 'fastify'
import z from 'zod'
import { logger } from '../../../lib/pino'
import { makeCreateShortUrlUseCase } from '../../../use-cases/factories/make-create-short-url-use-case'

const createShortUrlBodySchema = z.object({
  userId: z.uuid('Forneça um ID de usuário válido'),
  shortSlug: z
    .string()
    .regex(/^[a-zA-Z0-9-_]+$/, 'Forneça uma slug válida')
    .min(3, 'A slug deve ter no mínimo 3 caracteres')
    .max(30, 'A slug deve ter no máximo 30 caracteres'),
  originalUrl: z.url('Forneça uma URL válida'),
})

export async function createShortUrl(request: FastifyRequest, reply: FastifyReply) {
  const createShortUrlUseCase = makeCreateShortUrlUseCase()
  const { userId, shortSlug, originalUrl } = createShortUrlBodySchema.parse(request.body)

  const result = await createShortUrlUseCase.execute({
    userId,
    shortSlug,
    originalUrl,
  })

  logger.info({ result }, 'URL encurtada criada com sucesso')
  reply.status(201).send(result)
}
