export const profile = {
  name: "Nicolas Tourne",
  /** Shown under the name. Structured data uses the role. */
  tagline: "Builder at heart, engineer by trade",
  role: "Principal Engineer",
  company: { name: "Twilight", url: "https://twilight.co" },
  footer: { text: "Greetings from Argentina", flag: "🇦🇷" },
  url: "https://nicotourne.com",
  description:
    "I’m a software engineer who likes finding out what new tech can do, then shipping something cool with it. Principal Engineer at Twilight, writing about software, AI and Web3.",
  /** From the address of the Goodreads profile: goodreads.com/user/show/<id>. */
  goodreadsId: "77754274",
  goodreadsUrl: "https://www.goodreads.com/user/show/77754274-nicolas-tourne",
  analyticsId: "G-XN1RCRRXP3",
};

/** Shown in the header as a logo and an action. Logos are in components/social-link.tsx. */
export const links = [
  {
    label: "LinkedIn",
    action: "Connect",
    url: "https://www.linkedin.com/in/nicolastourne/",
  },
  { label: "X", action: "Follow", url: "https://x.com/nicotourne" },
] as const;
