import Link from "next/link";
import type { ComponentProps } from "react";

type SiteLinkProps = Omit<ComponentProps<"a">, "href" | "target"> & {
  href: string;
};

/** A link that opens other websites in a new tab, and says so to screen readers. */
export function SiteLink({ href, rel, children, ...props }: SiteLinkProps) {
  if (!/^https?:/.test(href)) {
    return (
      <Link href={href} rel={rel} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel={rel ? `${rel} noopener` : "noopener"}
      {...props}
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
