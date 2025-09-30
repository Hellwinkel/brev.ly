import { DrizzleLinksRepository } from '../../repositories/drizzle/drizzle-links-repository'
import { ExportUserLinksUseCase } from '../export-user-links'

export function makeExportUserLinks() {
  const linksRepository = new DrizzleLinksRepository()
  const exportUserLinks = new ExportUserLinksUseCase(linksRepository)

  return exportUserLinks
}
