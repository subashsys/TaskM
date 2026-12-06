import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { organization } from "better-auth/plugins";
import { db } from "./db";
import { ac, owner, admin, member } from "./permission";

export const auth = betterAuth({
  database: mongodbAdapter(db),
  emailAndPassword: { enabled: true },
  plugins: [
    organization({
      ac,
      roles: { owner, admin, member },
      creatorRole: "owner",
      async sendInvitationEmail(data) {
        // No email service yet: print the link in the terminal during development
        console.log(
          `Invite link: ${process.env.BETTER_AUTH_URL}/accept-invitation/${data.id}`
        );
      },
    }),
  ],
});