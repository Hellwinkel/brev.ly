import type { NewLink } from '../db/schema/links'
import { HttpError } from '../http/errors/http-error'
import type { LinksRepository } from '../repositories/links-repository'

export class CreateShortUrlUseCase {
  private linksRepository: LinksRepository

  constructor(linksRepository: LinksRepository) {
    this.linksRepository = linksRepository
  }

  async execute({ userId, shortSlug, originalUrl }: NewLink) {
    const existingUrl = await this.linksRepository.findBySlug(shortSlug)

    if (existingUrl) {
      throw new HttpError(
        'Infelizmente o link encurtado já está em uso. Por favor, escolha outro.',
        409,
        { shortSlug }
      )
    }

    const link = await this.linksRepository.create({ userId, shortSlug, originalUrl })

    return link
  }
}
