import { describe, expect, test } from "bun:test"
import { tokenHash, uuidV4 } from "../crypto"

describe("Token Hash", () => {
  const rgx = tokenHash.rgx
  const sha256 = Bun.SHA256.hash("test", tokenHash.variant)
  test("Regex accepts fn output", () => {
    expect(rgx.test(sha256)).toBe(true)
  })
  test("Regex accepts 64 lowercase hex chars only", () => {
    expect(rgx.test("a".repeat(64))).toBe(true)
    expect(rgx.test("f".repeat(64))).toBe(true)
    expect(rgx.test("0".repeat(64))).toBe(true)
    expect(rgx.test("A".repeat(64))).toBe(false)
    expect(rgx.test("g".repeat(64))).toBe(false)
    expect(rgx.test("a".repeat(63))).toBe(false)
    expect(rgx.test("a".repeat(65))).toBe(false)
  })
})

function dummy({
  version = uuidV4.version,
  variant = "a",
}: {
  version?: number
  variant?: string
} = {}) {
  return `3f3e8962-d9f5-${version}434-${variant}39a-845db6e19f40`
}

describe("uuidV4", () => {
  const rgx = uuidV4.rgx
  const uuid = crypto.randomUUID()
  test("Accepts fn output & dummy", () => {
    expect(rgx.source.test(uuid)).toBe(true)
    expect(rgx.source.test(dummy())).toBe(true)
    expect(rgx.exact.test(uuid)).toBe(true)
    expect(rgx.exact.test(dummy())).toBe(true)
  })
  test("Accepts valid variants, rejects invalid", () => {
    for (const c of uuidV4.variant) {
      expect(rgx.exact.test(dummy({ variant: c }))).toBe(true)
    }
    expect(rgx.exact.test(dummy({ variant: "c" }))).toBe(false)
    expect(rgx.exact.test(dummy({ variant: "0" }))).toBe(false)
  })
  test("Rejects invalid version", () => {
    expect(rgx.exact.test(dummy({ version: 1 }))).toBe(false)
    expect(rgx.exact.test(dummy({ version: 5 }))).toBe(false)
  })
  test("Source accepts uuid within larger expression, exact does not", () => {
    expect(rgx.source.test(`r2/path/${uuid}`)).toBe(true)
    expect(rgx.exact.test(`r2/path/${uuid}`)).toBe(false)
  })
})
