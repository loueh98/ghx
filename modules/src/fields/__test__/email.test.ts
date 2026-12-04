import { describe, expect, test } from "bun:test"
import { email } from "../email"

const rgx = email.rgx

describe("Email Pattern", () => {
  test("Accepts lowercase ASCII, dot & plus adressing", () => {
    expect(rgx.test("-user.me+tag-@gmail.com")).toBe(true)
    expect(rgx.test("a-z0-9!#$%&'*+/=?^_`{|}~-@gmail.co.uk")).toBe(true)
    expect(rgx.test("User@gmail.com")).toBe(false)
    expect(rgx.test("user@例子.中国")).toBe(false)
    expect(rgx.test("例子@gmail.com")).toBe(false)
    expect(rgx.test("üser@gmail.com")).toBe(false)
  })
  test("Rejects multiple '@' symbols", () => {
    expect(rgx.test("us@er@gmail.com")).toBe(false)
    expect(rgx.test("user@@gmail.com")).toBe(false)
  })
  test("Rejects leading, trailing, consecutive periods", () => {
    expect(rgx.test(".user@gmail.com")).toBe(false)
    expect(rgx.test("user.@gmail.com")).toBe(false)
    expect(rgx.test("us..er@gmail.com")).toBe(false)
    expect(rgx.test("user@gmail.com.")).toBe(false)
  })
  test("Local [1, 64]@*", () => {
    expect(rgx.test("@gmail.com")).toBe(false)
    expect(rgx.test("a@gmail.com")).toBe(true)
    expect(rgx.test(`${"a".repeat(64)}@gmail.com`)).toBe(true)
    expect(rgx.test(`${"a".repeat(65)}@gmail.com`)).toBe(false)
  })
  test("Domain *@[1, 63].[2, 63]", () => {
    expect(rgx.test("user@.com")).toBe(false)
    expect(rgx.test("user@gmailcom")).toBe(false)
    expect(rgx.test("user@gmail.c")).toBe(false)
    expect(rgx.test("user@a.co")).toBe(true)
    expect(rgx.test(`user@${"a".repeat(63)}.${"a".repeat(63)}`)).toBe(true)
    expect(rgx.test(`user@${"a".repeat(64)}.com`)).toBe(false)
    expect(rgx.test(`user@gmail.${"a".repeat(64)}`)).toBe(false)
  })
  test("TLD lowercase ASCII letters only", () => {
    expect(rgx.test("user@gmail.COM")).toBe(false)
    expect(rgx.test("user@gmail.c0m")).toBe(false)
    expect(rgx.test("user@gmail.xn--fiqs8s")).toBe(false)
  })
})
