import { desc } from 'drizzle-orm'
import { index, integer, pgTable, text, timestamp, uuid, varchar } from 'drizzle-orm/pg-core'

export const linksTable = pgTable(
  'links',
  {
    linkId: uuid('link_id').defaultRandom().primaryKey(),
    userId: uuid('user_id').notNull(),
    shortSlug: varchar('short_slug', { length: 20 }).notNull().unique(),
    originalUrl: text('original_url').notNull(),
    accessCount: integer('access_count').default(0).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index('user_id_index').on(table.userId, desc(table.createdAt))]
)

export type Link = typeof linksTable.$inferSelect
export type NewLink = typeof linksTable.$inferInsert
export type DeleteLink = Pick<Link, 'userId' | 'linkId'>
export type LinkExport = {
  originalUrl: string
  shortSlug: string
  accessCount: number
  createdAt: string
}