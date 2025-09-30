import { config } from 'dotenv'
import z from 'zod'
import { logger } from './lib/pino'

config()

const envSchema = z.object({
  PORT: z.coerce.number().default(3333),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('production'),
  DATABASE_URL: z.url(),
  CLOUDFLARE_ACCOUNT_ID: z.string(),
  CLOUDFLARE_ACCESS_KEY_ID: z.string(),
  CLOUDFLARE_SECRET_ACCESS_KEY: z.string(),
  CLOUDFLARE_BUCKET: z.string(),
  CLOUDFLARE_PUBLIC_URL: z.url(),
})

const _env = envSchema.safeParse(process.env)

if (_env.success === false) {
  const errorTree = z.treeifyError(_env.error)

  logger.error(errorTree, 'Invalid environment variables')
  process.exit(1)
}

export const env = _env.data
