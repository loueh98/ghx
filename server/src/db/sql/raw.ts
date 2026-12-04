import { sql, type AnyColumn } from "drizzle-orm"
import { toSnakeCase } from "drizzle-orm/casing"
import { countryCode } from "modules/server"

export function col(column: AnyColumn) {
  return sql.identifier(toSnakeCase(column.name))
}

export function raw(input: string | number) {
  return sql.raw(String(input))
}

export const rawCountryCodes = sql.raw(
  countryCode.data.map((c) => `'${c}'`).join(", ")
)
