import type { FastifyReply, FastifyRequest } from 'fastify'
import z from 'zod'
import { makeListUserUrlsUseCase } from '../../../use-cases/factories/make-list-user-urls-use-case'

const listUserUrlsParamsSchema = z.object({
  userId: z.uuid('Forneça um ID de usuário válido'),
})

export async function listUserUrls(request: FastifyRequest, reply: FastifyReply) {
  const listUserUrlsUseCase = makeListUserUrlsUseCase()
  const { userId } = listUserUrlsParamsSchema.parse(request.params)

  const userUrls = await listUserUrlsUseCase.execute(userId)
  return reply.status(200).send(userUrls)
}
