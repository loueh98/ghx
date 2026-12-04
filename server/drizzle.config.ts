import { defineConfig } from "drizzle-kit"

export default defineConfig({
  dialect: "sqlite",
  schema: "./src/db/tables/index.ts",
  out: "./drizzle",
  dbCredentials: { url: process.env.DB_FILE_NAME ?? "./data/rbx.sqlite" },
  casing: "snake_case",
  strict: true,
  verbose: true,
})
