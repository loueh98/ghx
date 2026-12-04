import { countries, countryCodes } from "./countries.data"

export type Country = (typeof countries)[number]
export type CountryCode = (typeof countryCodes)[number]

const countryMap = new Map<string, Country>(
  countries.map((c) => [c.alpha2, c] as const)
)

export const country = {
  data: countries,
  fold: (n: string) => n.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
  lookup: (k: string) => countryMap.get(k),
} as const

export const countryCode = {
  data: countryCodes,
  rgx: /^[A-Z]{2}$/,
  glob: "[A-Z][A-Z]",
} as const
