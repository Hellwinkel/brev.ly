import type { LinksRepository } from '../repositories/links-repository'

export class ListUserUrlsUseCase {
  private linksRepository: LinksRepository

  constructor(linksRepository: LinksRepository) {
    this.linksRepository = linksRepository
  }

  async execute(userId: string) {
    const links = await this.linksRepository.listUserUrls(userId)

    return links
  }
}
