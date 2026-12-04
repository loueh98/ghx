import { passwordHash, tokenHash } from "modules/server"

const algorithm = passwordHash.params.algorithm

export async function hashPassword(password: string) {
  return Bun.password.hash(password, {
    algorithm: algorithm,
    memoryCost: passwordHash.params.memoryCost,
    timeCost: passwordHash.params.timeCost,
  })
}

export async function verifyPassword(password: string, hash: string) {
  try {
    return await Bun.password.verify(password, hash, algorithm)
  } catch {
    return false
  }
}

export function hashToken(token: string) {
  return Bun.SHA256.hash(token, tokenHash.variant)
}
