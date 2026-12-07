import { createAccessControl } from "better-auth/plugins/access";
import {
  defaultStatements,
  memberAc,
  adminAc,
  ownerAc,
} from "better-auth/plugins/organization/access";

const statement = {
  ...defaultStatements, // organization, member, invitation
  comment: ["create", "read", "delete"],
} as const;

export const ac = createAccessControl(statement);

export const member = ac.newRole({
  ...memberAc.statements,
  comment: ["create", "read"],
});

export const admin = ac.newRole({
  ...adminAc.statements,
  comment: ["create", "read", "delete"],
});

export const owner = ac.newRole({
  ...ownerAc.statements,
  comment: ["create", "read", "delete"],
});

const roleMap = { owner, admin, member };

export type PermissionRequest = Parameters<typeof member.authorize>[0];

export function can(role: string, request: PermissionRequest) {
  const roles = role.split(",");

  for (const r of roles) {
    const permission = roleMap[r.trim() as keyof typeof roleMap];

    if (permission?.authorize(request).success) {
      return true;
    }
  }

  return false;
}