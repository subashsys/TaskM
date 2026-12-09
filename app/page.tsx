import type { Metadata } from "next";
import Link from "next/link";
import { Inter, Sora } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });
const sora = Sora({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Subashsys: a shared workspace for teams",
  description:
    "A common workspace with roles, email invitations and message controls for your whole organization.",
};

// Replace with your real address
const CONTACT_EMAIL = "hellosubash7@gmail.com";

const base =
  "inline-flex items-center justify-center rounded-lg text-base font-semibold transition-colors motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

const styles = {
  solid: "bg-teal-900 text-white hover:bg-teal-800 focus-visible:outline-teal-900",
  line: "border border-teal-900 text-teal-900 hover:bg-teal-50 focus-visible:outline-teal-900",
  green: "bg-emerald-400 text-teal-950 hover:bg-emerald-300 focus-visible:outline-white",
  dark: "bg-teal-950 text-white hover:bg-teal-900 focus-visible:outline-teal-950",
  darkLine: "border border-teal-950 text-teal-950 hover:bg-emerald-300 focus-visible:outline-teal-950",
};

function btn(kind: keyof typeof styles, size = "min-h-12 px-6") {
  return `${base} ${size} ${styles[kind]}`;
}

const h2 = `${sora.className} text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl`;

const features = [
  { title: "Common workspace", text: "One shared board per organization. Everyone posts in the same place." },
  { title: "Roles", text: "Owner, admin or member. Each role has clear limits." },
  { title: "Invites", text: "Send an email invitation, pick a role, and they join once verified." },
  { title: "Delete", text: "Admins and owners can remove any message. Members cannot." },
  { title: "Private", text: "Every organization is separate from the others." },
  { title: "Tickets and priorities", text: "Raise requests, assign work and rank what is next. Coming in the next release." },
];

const steps = [
  { n: "1", title: "Create", text: "Sign up and create your organization. You become its owner." },
  { n: "2", title: "Invite", text: "Email an invitation and choose admin or member for each person." },
  { n: "3", title: "Collaborate", text: "Everyone posts on the board. Admins and owners remove what should not stay." },
];

const roles = [
  ["Read the board", "Yes", "Yes", "Yes"],
  ["Post messages", "Yes", "Yes", "Yes"],
  ["Delete messages", "Yes", "Yes", "No"],
  ["Invite people", "Yes", "Yes", "No"],
  ["Delete the organization", "Yes", "No", "No"],
] as const;

const plans = [
  {
    name: "Starter",
    price: "Free",
    unit: "",
    items: ["1 organization", "Up to 5 members", "Common workspace", "Owner, admin and member roles"],
    cta: "Get started",
    href: "/signup",
    featured: false,
  },
  {
    name: "Team",
    price: "$8",
    unit: "per member, per month",
    items: ["Unlimited organizations", "Unlimited members", "Email invitations", "Message deletion controls", "Tickets and priorities when released"],
    cta: "Start with Team",
    href: "/signup",
    featured: true,
  },
  {
    name: "Business",
    price: "Custom",
    unit: "",
    items: ["Everything in Team", "Priority support", "Guided onboarding"],
    cta: "Contact us",
    href: `mailto:${CONTACT_EMAIL}`,
    featured: false,
  },
];

function WorkspacePreview() {
  const messages = [
    { name: "Ada Lovelace", role: "Owner", text: "Q3 plan is in. Please review it today." },
    { name: "Subash G", role: "Admin", text: "Looks good. Inviting two more people." },
    { name: "Neupane", role: "Member", text: "Joined. Where should I start?" },
  ];

  return (
    <div className="rounded-3xl bg-emerald-400 p-5 sm:p-10">
      <div
        role="img"
        aria-label="A shared board showing messages from an owner, an admin and a member, each with a delete action, and a box to write a new message."
        className="rounded-2xl bg-white p-5 shadow-xl shadow-teal-950/15 sm:p-6"
      >
        <div className="flex items-center justify-between border-b border-teal-100 pb-4">
          <span className={`${sora.className} text-lg font-bold`}>Acme Corp</span>
          <span className="text-base font-semibold text-teal-800">Board</span>
        </div>
        <ul className="divide-y divide-teal-100">
          {messages.map((m) => (
            <li key={m.name} className="flex items-start justify-between gap-4 py-4">
              <div className="min-w-0">
                <p className="text-base font-semibold">
                  {m.name} <span className="ml-1 font-normal text-teal-700">{m.role}</span>
                </p>
                <p className="mt-1 text-base">{m.text}</p>
              </div>
              <span className="shrink-0 text-sm font-semibold text-teal-800">Delete</span>
            </li>
          ))}
        </ul>
        <div className="flex gap-3 border-t border-teal-100 pt-4">
          <div className="flex-1 rounded-lg border border-teal-200 px-4 py-2.5 text-base text-teal-700">Write a message</div>
          <div className="rounded-lg bg-teal-900 px-5 py-2.5 text-base font-semibold text-white">Send</div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className={`${inter.className} min-h-screen w-full overflow-x-hidden bg-white text-teal-950`}>
      <header className="border-b border-teal-100 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center px-5 sm:px-8">
          <nav aria-label="Primary" className="hidden gap-8 md:flex">
            {[
              ["Features", "#features"],
              ["How it works", "#how-it-works"],
              ["Roles", "#roles"],
              ["Pricing", "#pricing"],
            ].map(([label, href]) => (
              <a key={href} href={href} className="text-base font-medium text-teal-900 hover:text-teal-600">
                {label}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <Link
              href="/signin"
              className="inline-flex min-h-11 items-center rounded-lg px-3 text-base font-semibold text-teal-900 hover:bg-teal-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-900"
            >
              Sign in
            </Link>
            <Link href="/signup" className={btn("solid", "min-h-11 px-4 sm:px-6")}>Get started</Link>
          </div>
        </div>
      </header>

      <main>
        <section>
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:py-28">
            <div>
              <h1 className={`${sora.className} text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl`}>
                A shared workspace for teams, with roles you control.
              </h1>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link href="/signup" className={btn("solid")}>Create an account</Link>
                <Link href="/signin" className={btn("line")}>Sign in</Link>
              </div>
            </div>
            <div className="mx-auto w-full max-w-xl lg:max-w-none">
              <WorkspacePreview />
            </div>
          </div>
        </section>

        <section id="features" className="scroll-mt-20 border-t border-teal-100">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
            <h2 className={`${h2} max-w-3xl`}>A shared board with rules everyone can see.</h2>
            <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <li key={f.title} className="border-t-2 border-emerald-400 pt-6">
                  <h3 className={`${sora.className} text-xl font-semibold sm:text-2xl`}>{f.title}</h3>
                  <p className="mt-3 text-lg leading-7 text-teal-900">{f.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-20 bg-teal-950 text-white">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
            <h2 className={`${h2} max-w-3xl`}>From sign up to a working team.</h2>
            <ol className="mt-14 grid divide-y divide-teal-800 md:grid-cols-3 md:divide-x md:divide-y-0">
              {steps.map((s) => (
                <li key={s.title} className="py-8 first:pt-0 md:px-8 md:py-0 md:first:pl-0 md:last:pr-0">
                  <p className={`${sora.className} text-6xl font-bold leading-none text-emerald-400`}>{s.n}</p>
                  <h3 className={`${sora.className} mt-6 text-2xl font-semibold`}>{s.title}</h3>
                  <p className="mt-3 text-lg leading-7 text-teal-50">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="roles" className="scroll-mt-20">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
            <h2 className={`${h2} max-w-3xl`}>Who can do what.</h2>
            <div className="mt-14 overflow-hidden rounded-2xl border border-teal-200">
              <table className="w-full text-left text-base sm:text-lg">
                <caption className="sr-only">What each role can do</caption>
                <thead className={`${sora.className} bg-teal-50`}>
                  <tr>
                    <th scope="col" className="w-[40%] p-4 font-semibold sm:p-5">Action</th>
                    <th scope="col" className="p-4 font-semibold sm:p-5">Owner</th>
                    <th scope="col" className="p-4 font-semibold sm:p-5">Admin</th>
                    <th scope="col" className="p-4 font-semibold sm:p-5">Member</th>
                  </tr>
                </thead>
                <tbody>
                  {roles.map(([action, ...cells]) => (
                    <tr key={action} className="border-t border-teal-100">
                      <th scope="row" className="p-4 font-medium sm:p-5">{action}</th>
                      {cells.map((c, i) => (
                        <td key={i} className={`p-4 sm:p-5 ${c === "Yes" ? "font-semibold text-teal-800" : "text-slate-500"}`}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="pricing" className="scroll-mt-20 border-t border-teal-100 bg-teal-50">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
            <h2 className={`${h2} max-w-3xl`}>Pricing.</h2>
            <ul className="mt-14 grid gap-6 md:grid-cols-3">
              {plans.map((p) => (
                <li
                  key={p.name}
                  className={`flex flex-col rounded-2xl border p-8 ${
                    p.featured ? "border-teal-950 bg-teal-950 text-white" : "border-teal-200 bg-white"
                  }`}
                >
                  <h3 className={`${sora.className} text-xl font-semibold`}>{p.name}</h3>
                  <p className={`${sora.className} mt-6 text-5xl font-bold`}>{p.price}</p>
                  {p.unit && <p className="mt-2 text-base">{p.unit}</p>}
                  <ul className={`mt-8 flex-1 divide-y text-lg ${p.featured ? "divide-teal-800" : "divide-teal-100"}`}>
                    {p.items.map((item) => (
                      <li key={item} className="py-3">{item}</li>
                    ))}
                  </ul>
                  <Link href={p.href} className={`${btn(p.featured ? "green" : "solid")} mt-8`}>
                    {p.cta}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-emerald-400">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
            <h2 className={`${h2} max-w-3xl`}>Create your organization today.</h2>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/signup" className={btn("dark")}>Create an account</Link>
              <Link href="/signin" className={btn("darkLine")}>Sign in</Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-teal-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-base sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>Subashsys. All rights reserved.</p>
          <div className="flex gap-6 font-medium text-teal-900">
            <Link href="/signin" className="hover:underline">Sign in</Link>
            <Link href="/signup" className="hover:underline">Sign up</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}