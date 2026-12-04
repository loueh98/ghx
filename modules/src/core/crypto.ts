import { uuid } from "./crypto.uuid"

export const tokenHash = {
  algorithm: "sha256",
  variant: "hex",
  len: 64,
  rgx: /^[0-9a-f]{64}$/,
  notGlob: "*[^0-9a-f]*",
} as const

export const uuidV4 = {
  version: uuid.version,
  variant: uuid.variant,
  len: 36,
  rgx: { exact: uuid.exact, source: uuid.source },
  glob: uuid.glob,
} as const
