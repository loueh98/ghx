import { dummyHash, hashParams } from "./password.hash"

export const passwordHash = {
  params: hashParams,
  len: { min: 117, max: 119 },
  rgx: /^\$argon2id\$v=19\$m=[1-9]\d{3,5},t=[1-9],p=1\$[A-Za-z0-9+/]{43}\$[A-Za-z0-9+/]{43}$/,
  glob: "$argon2id$v=19$m=*,t=*,p=1$*$*",
  dummy: dummyHash,
} as const
