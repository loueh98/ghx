export const hashParams = {
  algorithm: "argon2id",
  memoryCost: 65_536,
  timeCost: 2,
} as const

export const segment = {
  salt: "kcaxaWdkqbHBGdwl+6jjB79+UpxYANR64Ow/RVJs44c",
  digest: "kbSlLuPVxD5WqrzOvXkm8S+rg/0nrn2lunJlYV9KRjI",
} as const

export function dummyHash({
  memoryCost = hashParams.memoryCost,
  timeCost = hashParams.timeCost,
  salt = segment.salt,
  digest = segment.digest,
}: {
  memoryCost?: number
  timeCost?: number
  salt?: string
  digest?: string
} = {}) {
  return `$argon2id$v=19$m=${memoryCost},t=${timeCost},p=1$${salt}$${digest}`
}
