import { z } from "zod"
import { zId } from "./zod"

export const userRowSchema = z.strictObject({
  id: zId,
  name: z.string(),
  email: z.email(),
  username: z.string(),
  passwordHash: z.string(),
  countryCode: z.string().nullable(),
  aviKey: z.string().nullable(),
  admin: z.boolean(),
  createdAt: z.int().positive(),
})

export type UserRow = z.infer<typeof userRowSchema>

export const userSessionSchema = z.strictObject({
  tokenHash: z.string(),
  userId: userRowSchema.shape.id,
  createdAt: z.int().positive(),
  expiresAt: z.int().positive(),
})

export type UserSession = z.infer<typeof userSessionSchema>
