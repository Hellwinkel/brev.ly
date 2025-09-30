import { HttpError } from '../http/errors/http-error'
import type { LinksRepository } from '../repositories/links-repository'

export class FindAndIncrementBySlug {
  private linksRepository: LinksRepository

  constructor(linksRepository: LinksRepository) {
    this.linksRepository = linksRepository
  }

  async execute(slug: string): Promise<string> {
    const link = await this.linksRepository.findAndIncrementBySlug(slug)

    if (!link) {
      throw new HttpError('URL não encontrada', 404, { slug })
    }

    return link.originalUrl
  }
}
