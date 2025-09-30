import { and, desc, eq, sql } from 'drizzle-orm'
import Cursor from 'pg-cursor'
import { linksTable, type DeleteLink, type NewLink } from '../../db/schema/links'
import { db, pool } from '../../lib/drizzle'
import type { LinksRepository } from '../links-repository'

export class DrizzleLinksRepository implements LinksRepository {
  async create(data: NewLink) {
    const { userId, shortSlug, originalUrl } = data

    const link = await db
      .insert(linksTable)
      .values({
        userId,
        shortSlug,
        originalUrl,
      })
      .returning()

    return link[0]
  }

  async findBySlug(slug: string) {
    const link = await db.select().from(linksTable).where(eq(linksTable.shortSlug, slug)).limit(1)

    return link[0] ?? null
  }

  async findAndIncrementBySlug(slug: string) {
    const link = await db
      .update(linksTable)
      .set({
        accessCount: sql`${linksTable.accessCount} + 1`,
      })
      .where(eq(linksTable.shortSlug, slug))
      .returning({ originalUrl: linksTable.originalUrl })

    return link[0] ?? null
  }

  async listUserUrls(userId: string) {
    const links = await db
      .select()
      .from(linksTable)
      .where(eq(linksTable.userId, userId))
      .orderBy(desc(linksTable.createdAt))

    return links
  }

  async deleteLinkById({ userId, linkId }: DeleteLink) {
    const deletedLinks = await db
      .delete(linksTable)
      .where(and(eq(linksTable.userId, userId), eq(linksTable.linkId, linkId)))
      .returning()

    return deletedLinks
  }

  async *exportUserLinks(userId: string) {
    const client = await pool.connect()

    try {
      const text =
        'SELECT "original_url", "short_slug", "access_count", "created_at" FROM "links" WHERE "user_id" = $1 ORDER BY "created_at" DESC'
      const values = [userId]
      const chunkSize = 5

      const cursor = client.query(new Cursor(text, values))

      let rows = await cursor.read(chunkSize)

      while (rows.length) {
        yield rows

        rows = await cursor.read(chunkSize)
      }
    } finally {
      client.release()
    }
  }
}
