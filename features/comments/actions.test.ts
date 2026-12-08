import { beforeEach, describe, expect, it, vi } from "vitest";

// vi.mock calls are moved to the top of the file before any imports run,
// so the fake functions must be created with vi.hoisted to exist by then.
const mocks = vi.hoisted(() => ({
  getAuthorizedContext: vi.fn(),
  insertOne: vi.fn(),
  deleteOne: vi.fn(),
  revalidatePath: vi.fn(),
}));

vi.mock("@/lib/session", () => ({
  getAuthorizedContext: mocks.getAuthorizedContext,
}));
vi.mock("./collections", () => ({
  comments: { insertOne: mocks.insertOne, deleteOne: mocks.deleteOne },
}));
vi.mock("next/cache", () => ({
  revalidatePath: mocks.revalidatePath,
}));

import { createComment, deleteComment } from "./actions";

const validId = "507f1f77bcf86cd799439011"; // 24 hex characters, a valid ObjectId

const adminContext = {
  userId: "user-1",
  userName: "Ada",
  organizationId: "org-1",
  role: "admin",
};

beforeEach(() => {
  vi.resetAllMocks();
});

describe("deleteComment", () => {
  it("refuses and never touches the database when not authorized", async () => {
    mocks.getAuthorizedContext.mockResolvedValue(null);

    const result = await deleteComment("acme", { commentId: validId });

    expect(result).toEqual({ ok: false, error: "You are not allowed to do this." });
    expect(mocks.deleteOne).not.toHaveBeenCalled();
  });

  it("asks for the delete permission, not a weaker one", async () => {
    mocks.getAuthorizedContext.mockResolvedValue(adminContext);

    await deleteComment("acme", { commentId: validId });

    expect(mocks.getAuthorizedContext).toHaveBeenCalledWith("acme", {
      comment: ["delete"],
    });
  });

  it("rejects an invalid comment id without touching the database", async () => {
    mocks.getAuthorizedContext.mockResolvedValue(adminContext);

    const result = await deleteComment("acme", { commentId: "not-an-id" });

    expect(result.ok).toBe(false);
    expect(mocks.deleteOne).not.toHaveBeenCalled();
  });

  it("only deletes inside the user's own organization", async () => {
    mocks.getAuthorizedContext.mockResolvedValue(adminContext);

    await deleteComment("acme", { commentId: validId });

    const filter = mocks.deleteOne.mock.calls[0][0];
    expect(filter.organizationId).toBe("org-1");
    expect(filter._id.toString()).toBe(validId);
  });

  it("refreshes the page after a successful delete", async () => {
    mocks.getAuthorizedContext.mockResolvedValue(adminContext);

    const result = await deleteComment("acme", { commentId: validId });

    expect(result).toEqual({ ok: true });
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/acme");
  });
});

describe("createComment", () => {
  it("refuses and never touches the database when not authorized", async () => {
    mocks.getAuthorizedContext.mockResolvedValue(null);

    const result = await createComment("acme", { body: "Hello" });

    expect(result.ok).toBe(false);
    expect(mocks.insertOne).not.toHaveBeenCalled();
  });

  it("asks for the create permission", async () => {
    mocks.getAuthorizedContext.mockResolvedValue(adminContext);

    await createComment("acme", { body: "Hello" });

    expect(mocks.getAuthorizedContext).toHaveBeenCalledWith("acme", {
      comment: ["create"],
    });
  });

  it("rejects an empty comment without touching the database", async () => {
    mocks.getAuthorizedContext.mockResolvedValue(adminContext);

    const result = await createComment("acme", { body: "   " });

    expect(result.ok).toBe(false);
    expect(mocks.insertOne).not.toHaveBeenCalled();
  });

  it("takes author and organization from the session, never from the input", async () => {
    mocks.getAuthorizedContext.mockResolvedValue(adminContext);

    await createComment("acme", {
      body: "Hi",
      authorId: "hacker",
      organizationId: "other-org",
    });

    const saved = mocks.insertOne.mock.calls[0][0];
    expect(saved.authorId).toBe("user-1");
    expect(saved.authorName).toBe("Ada");
    expect(saved.organizationId).toBe("org-1");
    expect(saved.body).toBe("Hi");
  });
});