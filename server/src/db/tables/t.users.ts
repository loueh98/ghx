import { sql } from "drizzle-orm"
import {
  check,
  index,
  integer,
  sqliteTable,
  text,
} from "drizzle-orm/sqlite-core"
import { countryCode, passwordHash, tokenHash, unixTime } from "modules/server"
import { col, raw, rawCountryCodes } from "../sql/raw"

const time = {
  min: unixTime.range.min,
  max: unixTime.range.max,
} as const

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
  (t) => [
    check(
      "users_password_hash_ck",
      sql`length(${col(t.passwordHash)}) between ${raw(passwordHash.len.min)} and ${raw(passwordHash.len.max)}
          and length(${col(t.passwordHash)}) - length(replace(${col(t.passwordHash)}, '$', '')) = 5
          and ${col(t.passwordHash)} glob '${passwordHash.glob}'`
    ),
    check(
      "users_country_code_ck",
      sql`${col(t.countryCode)} glob '${raw(countryCode.glob)}'
          and ${col(t.countryCode)} in (${rawCountryCodes})`
    ),
    check("users_admin_ck", sql`${col(t.admin)} in (0, 1)`),
    check(
      "users_created_at_ck",
      sql`${col(t.createdAt)} between ${raw(time.min)} and ${raw(time.max)}`
    ),
  ]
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
    check(
      "user_sessions_token_hash_ck",
      sql`length(${col(t.tokenHash)}) = ${raw(tokenHash.len)}
          and ${col(t.tokenHash)} not glob '${raw(tokenHash.notGlob)}'`
    ),
    check(
      "user_sessions_created_at_ck",
      sql`${col(t.createdAt)} between ${raw(time.min)} and ${raw(time.max)}`
    ),
    check(
      "user_sessions_expires_at_ck",
      sql`${col(t.expiresAt)} between ${raw(time.min)} and ${raw(time.max)}
          and ${col(t.expiresAt)} > ${col(t.createdAt)}`
    ),
    index("user_sessions_user_id_idx").on(t.userId),
    index("user_sessions_expires_at_idx").on(t.expiresAt),
  ]
)
