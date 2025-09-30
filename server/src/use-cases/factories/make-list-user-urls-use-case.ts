import { DrizzleLinksRepository } from '../../repositories/drizzle/drizzle-links-repository'
import { ListUserUrlsUseCase } from '../list-user-urls'

export function makeListUserUrlsUseCase() {
  const linksRepository = new DrizzleLinksRepository()
  const listUserUrlsUseCase = new ListUserUrlsUseCase(linksRepository)

  return listUserUrlsUseCase
}
