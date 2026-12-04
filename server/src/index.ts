import app from "./app"

const port = Number(process.env.PORT) || 3000

const server = Bun.serve({ port, fetch: app.fetch })

console.log(`ghx server listening on ${server.url}`)

async function shutdown() {
  await server.stop()
  process.exit(0)
}

process.on("SIGINT", shutdown)
process.on("SIGTERM", shutdown)
