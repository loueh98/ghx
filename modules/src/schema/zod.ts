import { z } from "zod"
import { countryCode } from "../core/countries"
import { tokenHash } from "../core/crypto"
import { unixTime } from "../core/timestamp"
import { passwordHash } from "../fields/password"

function zInt({ min, max }: { min: number; max: number }) {
  return z.int().min(min).max(max)
}

function zStr({ min, max }: { min: number; max: number }, rgx?: RegExp) {
  const str = z.string().min(min).max(max)
  return rgx ? str.regex(rgx) : str
}

export const zCountryCode = z.enum(countryCode.data)

export const zId = z.int().positive()

export const zPasswordHash = zStr(passwordHash.len, passwordHash.rgx)

export const zTimestamp = zInt(unixTime.range)

export const zTokenHash = zStr(
  { min: tokenHash.len, max: tokenHash.len },
  tokenHash.rgx
)
