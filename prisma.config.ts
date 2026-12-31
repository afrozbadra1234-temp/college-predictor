import 'dotenv/config'
import { defineConfig } from 'prisma/config'

// `DIRECT_URL` is the direct Postgres connection used for migrations.
// `prisma generate` (and the npm `postinstall` hook) do not open a database
// connection, so we fall back to DATABASE_URL or a local placeholder. This
// keeps `npm install` working on a fresh clone and on hosts such as Vercel
// that only expose the pooled DATABASE_URL.
const datasourceUrl =
  process.env.DIRECT_URL ||
  process.env.DATABASE_URL ||
  'postgresql://postgres:postgres@localhost:5432/college_predictor?schema=public'

export default defineConfig({
  schema: 'prisma/schema.prisma',
  datasource: {
    url: datasourceUrl,
  },
})
