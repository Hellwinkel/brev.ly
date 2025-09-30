import { DrizzleLinksRepository } from '../../repositories/drizzle/drizzle-links-repository'
import { DeleteLinkByIdUseCase } from '../delete-link-by-id'

export function makeDeleteLinkById() {
  const linksRepository = new DrizzleLinksRepository()
  const deleteLinkById = new DeleteLinkByIdUseCase(linksRepository)

  return deleteLinkById
}
