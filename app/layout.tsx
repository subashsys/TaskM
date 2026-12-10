import type { Metadata } from "next";
import { inter, sora } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Subashsys", template: "%s | Subashsys" },
  description:
    "A shared workspace with roles, email invitations and message controls for your organization.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} h-full antialiased`}
    >
      <body className={`${inter.className} min-h-full flex flex-col`}>
        {children}
      </body>
    </html>
  );
}