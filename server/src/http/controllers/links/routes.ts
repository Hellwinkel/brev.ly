import type { FastifyInstance } from 'fastify'
import { createShortUrl } from './create-short-url'
import { deleteLinkById } from './delete-link-by-id'
import { exportUserLinks } from './export-user-links'
import { findAndIncrementBySlug } from './find-and-increment-by-slug'
import { listUserUrls } from './list-user-urls'

export async function linkRoutes(server: FastifyInstance) {
  server.get('/:shortSlug', findAndIncrementBySlug)
  server.get('/links/:userId', listUserUrls)
  server.post('/links', createShortUrl)
  server.delete('/links', deleteLinkById)
  server.get('/links/export/:userId', exportUserLinks)
}
