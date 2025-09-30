import type { FastifyReply, FastifyRequest } from 'fastify'
import z from 'zod'
import { logger } from '../../../lib/pino'
import { makeFindAndIncrementBySlugUseCase } from '../../../use-cases/factories/make-find-and-increment-by-slug-use-case'

const findAndIncrementBySlugParamsSchema = z.object({
  shortSlug: z.string().regex(/^[a-zA-Z0-9-_]+$/, 'Forneça uma slug válida'),
})

export async function findAndIncrementBySlug(request: FastifyRequest, reply: FastifyReply) {
  const findAndIncrementBySlugUseCase = makeFindAndIncrementBySlugUseCase()
  const { shortSlug } = findAndIncrementBySlugParamsSchema.parse(request.params)

  const originalUrl = await findAndIncrementBySlugUseCase.execute(shortSlug)

  logger.info({ shortSlug, originalUrl }, 'Carregamento da URL realizado com sucesso')
  return reply.status(200).send({ originalUrl })
}
