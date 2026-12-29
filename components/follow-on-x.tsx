import { SiteLink } from "@/components/site-link";

export function FollowOnX({ href }: { href: string }) {
  return (
    <SiteLink href={href} rel="me" className="title-link">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="mr-1.5 inline size-3.5 align-[-0.125em]"
      >
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
      </svg>
      Follow me<span className="sr-only"> on X</span>
    </SiteLink>
  );
}
