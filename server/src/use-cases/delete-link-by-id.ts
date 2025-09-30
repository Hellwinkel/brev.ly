import { HttpError } from '../http/errors/http-error'
import { logger } from '../lib/pino'
import type { LinksRepository } from '../repositories/links-repository'

export class DeleteLinkByIdUseCase {
  private linksRepository: LinksRepository

  constructor(linksRepository: LinksRepository) {
    this.linksRepository = linksRepository
  }

  async execute(userId: string, linkId: string) {
    const deletedContent = await this.linksRepository.deleteLinkById({ userId, linkId })

    logger.info(deletedContent, 'Link deletado com sucesso')

    if (!deletedContent.length) {
      throw new HttpError('Nenhum registro encontrado', 404, { userId, linkId })
    }
  }
}
