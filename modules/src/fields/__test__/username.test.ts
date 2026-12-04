import { describe, expect, test } from "bun:test"
import { username } from "../username"

const rgx = username.rgx

describe("Username", () => {
  test("Accepts lowercase ASCII letters, numbers & underscores", () => {
    expect(rgx.test("user_name1")).toBe(true)
    expect(rgx.test("üser_name1")).toBe(false)
    expect(rgx.test("user-name1")).toBe(false)
    expect(rgx.test("user.name1")).toBe(false)
    expect(rgx.test("User_name1")).toBe(false)
  })
  test("Rejects leading, trailing, consecutive underscores", () => {
    expect(rgx.test("_username")).toBe(false)
    expect(rgx.test("user__name")).toBe(false)
    expect(rgx.test("username_")).toBe(false)
  })
  test("Must contain atleast one letter", () => {
    expect(rgx.test("333")).toBe(false)
    expect(rgx.test("33a")).toBe(true)
  })
})
