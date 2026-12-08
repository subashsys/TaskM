import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { organization } from "better-auth/plugins";
import { db } from "./db";
import { ac, owner, admin, member } from "./permission";
import { sendEmail } from "./email";

export const auth = betterAuth({
  database: mongodbAdapter(db),
  emailAndPassword: { enabled: true },
  plugins: [
    organization({
      ac,
      roles: { owner, admin, member },
      creatorRole: "owner",
      async sendInvitationEmail(data) {
        const link = `${process.env.BETTER_AUTH_URL}/accept-invitation/${data.id}`;
        await sendEmail({
          to: data.email,
          subject: `Invitation to join ${data.organization.name}`,
          text: `${data.inviter.user.name} invited you to join ${data.organization.name} as ${data.role}.\n\nAccept the invitation:\n${link}\n`,
        });
      },
    }),
  ],
  emailVerification: {
    sendOnSignUp: true,
    async sendVerificationEmail({ user, url }) {
      await sendEmail({
        to: user.email,
        subject: "Verify your email",
        text: `Hi ${user.name},\n\nVerify your email address:\n${url}\n`,
      });
    },
  },
});
