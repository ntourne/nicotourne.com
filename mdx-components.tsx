import type { MDXComponents } from "mdx/types";
import Image from "next/image";
import type { ReactNode } from "react";
import { SiteLink } from "@/components/site-link";

type FigureProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Optional caption. */
  children?: ReactNode;
};

function Figure({ children, alt, ...image }: FigureProps) {
  return (
    <figure>
      <Image {...image} alt={alt} sizes="(min-width: 672px) 624px, 100vw" />
      {children && <figcaption>{children}</figcaption>}
    </figure>
  );
}

const components: MDXComponents = {
  a: ({ href = "", children }) => <SiteLink href={href}>{children}</SiteLink>,
  Figure,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
