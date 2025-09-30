import { DrizzleLinksRepository } from '../../repositories/drizzle/drizzle-links-repository'
import { FindAndIncrementBySlug } from '../find-and-increment-by-slug'

export function makeFindAndIncrementBySlugUseCase() {
  const linksRepository = new DrizzleLinksRepository()
  const findAndIncrementBySlugUseCase = new FindAndIncrementBySlug(linksRepository)

  return findAndIncrementBySlugUseCase
}
