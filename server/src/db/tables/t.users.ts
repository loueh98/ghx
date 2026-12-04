import { sql } from "drizzle-orm"
import {
  check,
  index,
  integer,
  sqliteTable,
  text,
} from "drizzle-orm/sqlite-core"
import { col } from "../sql/raw"

export const users = sqliteTable(
  "users",
  {
    id: integer().primaryKey({ autoIncrement: true }),
    name: text().notNull(),
    email: text().notNull().unique(),
    username: text().notNull().unique(),
    passwordHash: text().notNull(),
    countryCode: text(),
    aviKey: text(),
    admin: integer({ mode: "boolean" }).notNull().default(false),
    createdAt: integer({ mode: "number" })
      .notNull()
      .default(sql`(unixepoch())`),
  },
  (t) => [check("users_admin_ck", sql`${col(t.admin)} in (0, 1)`)]
)

export const userSessions = sqliteTable(
  "user_sessions",
  {
    tokenHash: text().primaryKey(),
    userId: integer({ mode: "number" })
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    createdAt: integer({ mode: "number" })
      .notNull()
      .default(sql`(unixepoch())`),
    expiresAt: integer({ mode: "number" }).notNull(),
  },
  (t) => [
    index("user_sessions_user_id_idx").on(t.userId),
    index("user_sessions_expires_at_idx").on(t.expiresAt),
  ]
)
