import { z } from "zod"
import { zCountryCode, zId, zTimestamp } from "./zod"

export const userRowSchema = z.strictObject({
  id: zId,
  name: z.string(),
  email: z.email(),
  username: z.string(),
  passwordHash: z.string(),
  countryCode: zCountryCode.nullable(),
  aviKey: z.string().nullable(),
  admin: z.boolean(),
  createdAt: zTimestamp,
})

export type UserRow = z.infer<typeof userRowSchema>

export const userSessionSchema = z.strictObject({
  tokenHash: z.string(),
  userId: userRowSchema.shape.id,
  createdAt: zTimestamp,
  expiresAt: zTimestamp,
})

export type UserSession = z.infer<typeof userSessionSchema>
