import { sql, type AnyColumn } from "drizzle-orm"
import { toSnakeCase } from "drizzle-orm/casing"

export function col(column: AnyColumn) {
  return sql.identifier(toSnakeCase(column.name))
}

export function raw(input: string | number) {
  return sql.raw(String(input))
}
