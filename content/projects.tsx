import Image from "next/image";
import type { ReactNode } from "react";
import { WorldCupPreview } from "@/components/worldcup-preview";
import abandroids from "@/public/projects/abandroids.jpg";

type Project = {
  name: string;
  description: string;
  preview: ReactNode;
  /** The first link is also where the project name points. */
  links: [
    { label: string; url: string },
    ...Array<{ label: string; url: string }>,
  ];
};

export const projects: Project[] = [
  {
    name: "Abandroids",
    description:
      "A turn-based artillery game for the browser. Lead a team of abandoned robots through a scrapyard and be the last one standing.",
    preview: (
      <Image
        src={abandroids}
        alt=""
        sizes="(min-width: 640px) 192px, 100vw"
        className="size-full object-cover"
      />
    ),
    links: [{ label: "Play", url: "https://abandroids.nicotourne.com" }],
  },
  {
    name: "worldcup26-cli",
    description:
      "The 2026 World Cup in your terminal: fixtures, group standings, team stats and the knockout bracket.",
    preview: <WorldCupPreview />,
    links: [
      { label: "npm", url: "https://www.npmjs.com/package/worldcup26-cli" },
      { label: "GitHub", url: "https://github.com/ntourne/worldcup26-cli" },
    ],
  },
];
