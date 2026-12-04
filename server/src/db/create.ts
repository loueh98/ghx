import { mkdirSync } from "node:fs"
import path from "node:path"
import { Database } from "bun:sqlite"
import { drizzle } from "drizzle-orm/bun-sqlite"
import * as tables from "./tables"

export const MEMORY = ":memory:"

export function createDb(file: string) {
  if (file !== MEMORY) mkdirSync(path.dirname(file), { recursive: true })

  const sqlite = new Database(file, { create: true, strict: true })

  sqlite.run("PRAGMA journal_mode = WAL")
  sqlite.run("PRAGMA busy_timeout = 5000")
  sqlite.run("PRAGMA foreign_keys = ON")

  return drizzle({ client: sqlite, schema: tables, casing: "snake_case" })
}

export type DB = ReturnType<typeof createDb>
