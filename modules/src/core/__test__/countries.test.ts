import { describe, expect, test } from "bun:test"
import { country, countryCode } from "../countries"

const size = 242
const omit = new Set(["AQ", "BV", "GS", "HM", "IO", "TF", "UM"])

const countries = country.data
const fold = country.fold
const lookup = country.lookup

describe("Country Fold", () => {
  test("Decomposes, removes combining marks & to lower", () => {
    expect(fold("Côte d'Ivoire")).toEqual("cote d'ivoire")
    expect(fold("São Tomé")).toEqual("sao tome")
    expect(fold("Türkiye")).toEqual("turkiye")
  })
})

describe("Country ISO Data", () => {
  test("Contains correct number of entries", () => {
    expect(countries.length).toEqual(size)
  })
  test("Does not include omitted entries", () => {
    for (const c of countries) {
      expect(omit.has(c.alpha2)).toBe(false)
    }
  })
  test("Sorted by folded ASCII name", () => {
    const names = countries.map((c) => fold(c.name))
    expect(names).toEqual(names.toSorted())
  })
  test(`Codes are formatted as '${countryCode.glob}'`, () => {
    for (const c of countryCode.data) {
      expect(countryCode.rgx.test(c)).toBe(true)
    }
  })
  test("All elements are unique", () => {
    const codes = new Set<string>()
    const names = new Set<string>()
    const folds = new Set<string>()
    const alias = new Set<string>()

    for (const c of countries) {
      expect(codes.has(c.alpha2)).toBe(false)
      codes.add(c.alpha2)
      expect(names.has(c.name)).toBe(false)
      names.add(c.name)
      expect(folds.has(fold(c.name))).toBe(false)
      folds.add(fold(c.name))

      if ("aliases" in c) {
        for (const a of c.aliases) {
          expect(alias.has(fold(a))).toBe(false)
          alias.add(fold(a))
        }
      }
    }
  })
})

describe("Country Lookup", () => {
  test("Returns Country from valid Country Code", () => {
    expect(lookup("US")).toEqual({
      alpha2: "US",
      name: "United States",
      aliases: ["USA", "United States of America"],
    })
    for (const c of countries) {
      expect(lookup(c.alpha2)).toEqual(c)
    }
  })
  test("Returns undefined from invalid Country Code", () => {
    expect(lookup("us")).toBeUndefined()
    expect(lookup("USA")).toBeUndefined()
    expect(lookup("")).toBeUndefined()
    expect(lookup("a")).toBeUndefined()
    expect(lookup("AA")).toBeUndefined()
  })
})
