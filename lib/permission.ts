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