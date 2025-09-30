import { DrizzleLinksRepository } from '../../repositories/drizzle/drizzle-links-repository'
import { CreateShortUrlUseCase } from '../create-short-url'

export function makeCreateShortUrlUseCase() {
  const linksRepository = new DrizzleLinksRepository()
  const createShortUrlUseCase = new CreateShortUrlUseCase(linksRepository)

  return createShortUrlUseCase
}
