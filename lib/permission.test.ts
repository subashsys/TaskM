import { describe, expect, it } from "vitest";
import { can } from "./permission";

type Action = "create" | "read" | "delete";

// [role, action on comment, should it be allowed?]
const commentMatrix: [string, Action, boolean][] = [
  ["owner", "create", true],
  ["owner", "read", true],
  ["owner", "delete", true],
  ["admin", "create", true],
  ["admin", "read", true],
  ["admin", "delete", true],
  ["member", "create", true],
  ["member", "read", true],
  ["member", "delete", false], 
];

describe("comment permissions", () => {
  it.each(commentMatrix)("%s / comment:%s -> %s", (role, action, expected) => {
    expect(can(role, { comment: [action] })).toBe(expected);
  });
});

describe("organization permissions", () => {
  it("member cannot invite people", () => {
    expect(can("member", { invitation: ["create"] })).toBe(false);
  });

  it("admin can invite people", () => {
    expect(can("admin", { invitation: ["create"] })).toBe(true);
  });

  it("only the owner can delete the organization", () => {
    expect(can("owner", { organization: ["delete"] })).toBe(true);
    expect(can("admin", { organization: ["delete"] })).toBe(false);
  });
});

describe("unusual role values", () => {
  it("denies an unknown role", () => {
    expect(can("visitor", { comment: ["read"] })).toBe(false);
  });

  it("denies an empty role", () => {
    expect(can("", { comment: ["read"] })).toBe(false);
  });

  it("allows when any one of several roles allows it", () => {
    expect(can("member,admin", { comment: ["delete"] })).toBe(true);
  });
});