import { z } from "zod"
import {
  zCountryCode,
  zEmail,
  zId,
  zPasswordHash,
  zTimestamp,
  zTokenHash,
  zUsername,
} from "./zod"

export const userRowSchema = z.strictObject({
  id: zId,
  name: z.string(),
  email: zEmail,
  username: zUsername,
  passwordHash: zPasswordHash,
  countryCode: zCountryCode.nullable(),
  aviKey: z.string().nullable(),
  admin: z.boolean(),
  createdAt: zTimestamp,
})

export type UserRow = z.infer<typeof userRowSchema>

export const userSessionSchema = z.strictObject({
  tokenHash: zTokenHash,
  userId: userRowSchema.shape.id,
  createdAt: zTimestamp,
  expiresAt: zTimestamp,
})

export type UserSession = z.infer<typeof userSessionSchema>
