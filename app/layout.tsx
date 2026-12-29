import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { ThemeScript } from "@/components/theme-script";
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
    default: `${profile.name}, ${profile.role} at ${profile.company.name}`,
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
      <body className="mx-auto max-w-2xl px-6 pt-10 pb-16 font-sans sm:pt-16 sm:pb-24">
        {children}
      </body>
      {process.env.VERCEL_ENV === "production" && (
        <GoogleAnalytics gaId={profile.analyticsId} />
      )}
    </html>
  );
}
