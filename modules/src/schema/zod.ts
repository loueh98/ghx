import { z } from "zod"
import { countryCode } from "../core/countries"
import { unixTime } from "../core/timestamp"

function zInt({ min, max }: { min: number; max: number }) {
  return z.int().min(min).max(max)
}

export const zCountryCode = z.enum(countryCode.data)

export const zId = z.int().positive()

export const zTimestamp = zInt(unixTime.range)
