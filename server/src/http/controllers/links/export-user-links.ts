import type { FastifyReply, FastifyRequest } from 'fastify'
import z from 'zod'
import { makeExportUserLinks } from '../../../use-cases/factories/make-export-user-links-use-case'

const exportUserLinksParamsSchema = z.object({
  userId: z.uuid('Forneça um ID de usuário válido'),
})

export async function exportUserLinks(request: FastifyRequest, reply: FastifyReply) {
  const exportUserLinksUseCase = makeExportUserLinks()
  const { userId } = exportUserLinksParamsSchema.parse(request.params)

  const userUrls = await exportUserLinksUseCase.execute({ userId })
  return reply.status(200).send(userUrls)
}
