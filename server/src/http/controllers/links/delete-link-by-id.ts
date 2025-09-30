import type { FastifyReply, FastifyRequest } from 'fastify'
import z from 'zod'
import { makeDeleteLinkById } from '../../../use-cases/factories/make-delete-link-by-id-use-case'

const deleteLinkByIdBodySchema = z.object({
  userId: z.uuid('Informe um ID de usuário válido'),
  linkId: z.uuid('Informe um ID de link válido'),
})

export async function deleteLinkById(request: FastifyRequest, reply: FastifyReply) {
  const deleteLinkByIdUseCase = makeDeleteLinkById()
  const { userId, linkId } = deleteLinkByIdBodySchema.parse(request.body)

  await deleteLinkByIdUseCase.execute(userId, linkId)

  return reply.status(204).send()
}
