import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main>
      <h1 className="font-semibold text-2xl tracking-tight">Page not found</h1>
      <p className="mt-4 leading-7">
        There’s nothing at this address.{" "}
        <Link href="/" className="text-link">
          Go to the homepage
        </Link>
        .
      </p>
    </main>
  );
}
