import { describe, expect, it } from "vitest";
import { LIMITS } from "@/lib/constants";
import { createCommentSchema } from "./schema";

describe("createCommentSchema", () => {
  it("accepts a normal comment", () => {
    expect(createCommentSchema.safeParse({ body: "Hello team" }).success).toBe(true);
  });

  it("rejects an empty comment", () => {
    expect(createCommentSchema.safeParse({ body: "" }).success).toBe(false);
  });

  it("rejects a comment that is only spaces", () => {
    expect(createCommentSchema.safeParse({ body: "     " }).success).toBe(false);
  });

  it("trims spaces around the text", () => {
    const result = createCommentSchema.safeParse({ body: "  hi  " });
    expect(result.success && result.data.body).toBe("hi");
  });

  it("rejects a comment over the length limit", () => {
    const body = "a".repeat(LIMITS.commentBody + 1);
    expect(createCommentSchema.safeParse({ body }).success).toBe(false);
  });
});