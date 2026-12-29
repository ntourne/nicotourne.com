import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { ThemeScript } from "@/components/theme-script";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile } from "@/content/profile";
import "./globals.css";

/** Every page is built ahead of time. A change that needs per-request rendering fails the build. */
export const ensureStatic = "navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: {
    default: profile.name,
    template: `%s | ${profile.name}`,
  },
  description: profile.description,
  openGraph: { siteName: profile.name, locale: "en_US", type: "website" },
  robots: { "max-image-preview": "large" },
  twitter: { card: "summary_large_image", creator: "@nicotourne" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111112" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // ThemeScript may add data-theme before React hydrates.
    <html
      lang="en"
      className={`${geistSans.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className="mx-auto max-w-2xl px-6 py-10 font-sans sm:py-16">
        {children}
        <footer className="mt-16 flex items-center justify-between gap-6 border-line border-t pt-6 text-muted text-sm">
          <p className="group">
            {profile.footer.text}{" "}
            <span
              aria-hidden="true"
              className="inline-block origin-left align-[-0.1em] text-base leading-none motion-safe:transition-[scale] motion-safe:duration-200 motion-safe:group-hover:scale-175 motion-safe:group-hover:animate-wave"
            >
              {profile.footer.flag}
            </span>
          </p>
          <ThemeToggle />
        </footer>
      </body>
      {process.env.VERCEL_ENV === "production" && (
        <GoogleAnalytics gaId={profile.analyticsId} />
      )}
    </html>
  );
}
