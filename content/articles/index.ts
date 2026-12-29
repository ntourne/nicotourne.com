import type { MDXContent } from "mdx/types";
import AQuickIntroToNfts from "./a-quick-intro-to-nfts.mdx";
import AgentHarness from "./agent-harness.mdx";
import ExploringRealWorldAssets from "./exploring-real-world-assets.mdx";
import HowWillAiChange from "./how-will-ai-change-the-way-we-write-software.mdx";
import LivingOnTheEdge from "./living-on-the-edge.mdx";
import TheWebWasJustTheRehearsal from "./the-web-was-just-the-rehearsal.mdx";
import WhatIsNftTokenGating from "./what-is-nft-token-gating.mdx";

export type Article = {
  /** The article is served at nicotourne.com/<slug>. */
  slug: string;
  title: string;
  /** Used for search results and link previews. */
  description: string;
  /** Publication date, YYYY-MM-DD. */
  date: string;
  alsoPublishedOn: Array<{ label: string; url: string }>;
  Content: MDXContent;
};

/** Listed on the homepage, but read on another site. */
export type ExternalArticle = { title: string; date: string; url: string };

export const articles: Article[] = [
  {
    slug: "agent-harness",
    title: "Agent Harness: Taming the Wild AI Agent",
    description:
      "How evaluation frameworks give structure, repeatability, and trust to systems that think for themselves.",
    date: "2026-04-26",
    alsoPublishedOn: [
      {
        label: "X",
        url: "https://x.com/nicotourne/status/2048369193972559877",
      },
    ],
    Content: AgentHarness,
  },
  {
    slug: "the-web-was-just-the-rehearsal",
    title:
      "The Web Was Just the Rehearsal: How Agents Will Rewrite the Internet",
    description:
      "The web first copied desktop software, then enabled things that could only exist online. AI agents look set to follow the same two-phase pattern.",
    date: "2026-03-10",
    alsoPublishedOn: [
      {
        label: "X",
        url: "https://x.com/nicotourne/status/2031369137813905685",
      },
    ],
    Content: TheWebWasJustTheRehearsal,
  },
  {
    slug: "exploring-real-world-assets",
    title: "Exploring Real World Assets (RWA)",
    description:
      "What real world assets are, how tokenization works, and what it could mean for finance and investment.",
    date: "2024-04-21",
    alsoPublishedOn: [
      {
        label: "Medium",
        url: "https://medium.com/@nicotourne/exploring-real-world-assets-rwa-bridging-traditional-and-digital-economies-edaa73dc3816",
      },
    ],
    Content: ExploringRealWorldAssets,
  },
  {
    slug: "living-on-the-edge",
    title:
      "Living on the Edge: How Computing’s New Frontier Is Closer Than You Think!",
    description:
      "What edge computing is, why it matters, and where it is already being used.",
    date: "2023-08-24",
    alsoPublishedOn: [
      {
        label: "Medium",
        url: "https://medium.com/beereal/living-on-the-edge-how-computings-new-frontier-is-closer-than-you-think-a3f1d72f1a80",
      },
    ],
    Content: LivingOnTheEdge,
  },
  {
    slug: "how-will-ai-change-the-way-we-write-software",
    title: "How will AI change the way we Write Software?",
    description:
      "Five ways AI could change software development, from efficiency and accuracy to security.",
    date: "2023-03-06",
    alsoPublishedOn: [
      {
        label: "Medium",
        url: "https://medium.com/beereal/how-will-ai-change-the-way-we-write-software-b52601cbffc1",
      },
    ],
    Content: HowWillAiChange,
  },
  {
    slug: "what-is-nft-token-gating",
    title: "What is NFT token gating?",
    description:
      "How NFTs can control access to digital assets, communities and experiences, and what creators gain from it.",
    date: "2023-01-27",
    alsoPublishedOn: [
      {
        label: "Medium",
        url: "https://medium.com/@nicotourne/what-is-nft-token-gating-d06b2ed2646e",
      },
    ],
    Content: WhatIsNftTokenGating,
  },
  {
    slug: "a-quick-intro-to-nfts",
    title: "A Quick Intro to NFTs",
    description:
      "What non-fungible tokens are, how they work, and how games, art, health and music use them.",
    date: "2022-02-01",
    alsoPublishedOn: [
      {
        label: "Medium",
        url: "https://medium.com/beereal/a-quick-intro-to-nfts-9eb3c25ce8c0",
      },
    ],
    Content: AQuickIntroToNfts,
  },
];

export const externalArticles: ExternalArticle[] = [];
