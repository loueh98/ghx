import app from "./app"
import { applyMigration } from "./db/migration"
import { db } from "./db/sqlite"

applyMigration(db)

const port = Number(process.env.PORT) || 3000

const server = Bun.serve({ port, fetch: app.fetch })

console.log(`ghx server listening on ${server.url}`)

async function shutdown() {
  await server.stop()
  db.$client.close()
  process.exit(0)
}

process.on("SIGINT", shutdown)
process.on("SIGTERM", shutdown)
