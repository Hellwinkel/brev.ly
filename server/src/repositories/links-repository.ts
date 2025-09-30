import type { DeleteLink, Link, LinkExport, NewLink } from '../db/schema/links'

export interface LinksRepository {
  create(data: NewLink): Promise<Link>
  findBySlug(slug: string): Promise<Link | null>
  findAndIncrementBySlug(slug: string): Promise<{ originalUrl: string } | null>
  listUserUrls(userId: string): Promise<Link[]>
  deleteLinkById(data: DeleteLink): Promise<Link[]>
  exportUserLinks(userId: string): AsyncGenerator<LinkExport[], void, void>
}
