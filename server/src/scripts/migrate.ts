import { migrate } from 'drizzle-orm/node-postgres/migrator'
import { db, pool } from '../lib/drizzle'

async function main() {
  console.log('Running migrations...')
  await migrate(db, { migrationsFolder: './drizzle' })
  console.log('Migrations successfully executed!')

  await pool.end()
  process.exit(0)
}

main().catch((err) => {
  console.error('Migrations failed.')
  console.error(err)
  process.exit(1)
})
