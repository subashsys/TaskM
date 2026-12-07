import { describe, expect, it } from "vitest";
import { inviteMemberSchema } from "../members/schema";

describe("inviteMemberSchema", () => {
  it("accepts admin and member roles", () => {
    expect(inviteMemberSchema.safeParse({ email: "a@b.com", role: "admin" }).success).toBe(true);
    expect(inviteMemberSchema.safeParse({ email: "a@b.com", role: "member" }).success).toBe(true);
  });

  it("never accepts the owner role", () => {
    expect(inviteMemberSchema.safeParse({ email: "a@b.com", role: "owner" }).success).toBe(false);
  });

  it("rejects an invalid email", () => {
    expect(inviteMemberSchema.safeParse({ email: "not-an-email", role: "member" }).success).toBe(false);
  });

  it("lowercases and trims the email", () => {
    const result = inviteMemberSchema.safeParse({ email: "  Boss@Office.COM ", role: "member" });
    expect(result.success && result.data.email).toBe("boss@office.com");
  });
});