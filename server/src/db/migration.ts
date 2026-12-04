import path from "node:path"
import { migrate } from "drizzle-orm/bun-sqlite/migrator"
import type { DB } from "./create"

const migrationsFolder = path.resolve(import.meta.dir, "../../drizzle")

export function applyMigration(db: DB) {
  db.$client.run("PRAGMA foreign_keys = OFF")
  try {
    migrate(db, { migrationsFolder: migrationsFolder })
    const err = db.$client.query("PRAGMA foreign_key_check").all()
    if (err.length > 0) throw new Error(`FK violations: ${JSON.stringify(err)}`)
  } finally {
    db.$client.run("PRAGMA foreign_keys = ON")
  }
}
