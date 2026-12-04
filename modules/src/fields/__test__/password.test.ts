import { describe, expect, test } from "bun:test"
import { passwordHash } from "../password"
import { segment } from "../password.hash"

const { algo, rgx, dummy, len, salt, digest } = {
  algo: passwordHash.params.algorithm,
  rgx: passwordHash.rgx,
  dummy: passwordHash.dummy,
  len: passwordHash.len,
  salt: segment.salt,
  digest: segment.digest,
}

const m = { min: 1_000, max: 999_999 }
const t = { min: 1, max: 9 }

const hash = await Bun.password.hash("test", {
  algorithm: algo,
  memoryCost: passwordHash.params.memoryCost,
  timeCost: passwordHash.params.timeCost,
})

const match = await Bun.password.verify("test", hash, algo)
const misMatch = await Bun.password.verify("bad", hash, algo)

describe("Password Hash", () => {
  test("Verify accepts match, rejects mismatch", () => {
    expect(match).toBe(true)
    expect(misMatch).toBe(false)
  })
  test("Regex accepts fn output & dummy", () => {
    expect(rgx.test(hash)).toBe(true)
    expect(rgx.test(dummy())).toBe(true)
  })
  test("Regex accepts params in range", () => {
    expect(rgx.test(dummy({ memoryCost: m.min, timeCost: t.min }))).toBe(true)
    expect(rgx.test(dummy({ memoryCost: m.max, timeCost: t.max }))).toBe(true)
  })
  test("Regex rejects params outside range", () => {
    expect(rgx.test(dummy({ memoryCost: m.min - 1 }))).toBe(false)
    expect(rgx.test(dummy({ memoryCost: m.max + 1 }))).toBe(false)
    expect(rgx.test(dummy({ timeCost: t.min - 1 }))).toBe(false)
    expect(rgx.test(dummy({ timeCost: t.max + 1 }))).toBe(false)
  })
  test("Regex rejects invalid salt length", () => {
    expect(rgx.test(dummy({ salt: `${salt}=` }))).toBe(false)
    expect(rgx.test(dummy({ salt: `${salt.slice(0, -1)}` }))).toBe(false)
  })
  test("Regex rejects invalid digest length", () => {
    expect(rgx.test(dummy({ digest: `${digest}=` }))).toBe(false)
    expect(rgx.test(dummy({ digest: `${digest.slice(0, -1)}` }))).toBe(false)
  })
  test("Memory cost outside range makes string length invalid", () => {
    expect(dummy({ memoryCost: m.min - 1 }).length).toEqual(len.min - 1)
    expect(dummy({ memoryCost: m.max + 1 }).length).toEqual(len.max + 1)
  })
})
