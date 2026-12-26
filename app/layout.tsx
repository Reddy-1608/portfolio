import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { profile } from "@/content/profile";
import { SiteAnalytics } from "@/components/SiteAnalytics";

const SITE_URL = "https://manjunath-reddy.vercel.app"; // ✏️ change once the domain is bought

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${profile.name} · AI/ML Engineer`, template: `%s · ${profile.name}` },
  description:
    "AI/ML engineer building RAG apps, AI agents and the guardrails that stop prompt injection. MSc AI with Industry, University of Leicester. 12-month placement from June 2027.",
  openGraph: { type: "website", siteName: profile.name },
};

export const viewport: Viewport = { themeColor: "#060914", colorScheme: "dark light" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className="dark" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.remove("dark")}catch(e){}})()`,
          }}
        />
      </head>
      <body className="min-h-screen">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-card focus:px-4 focus:py-2">Skip to content</a>
        <Navbar />
        <main id="main" className="pt-16">{children}</main>
        <Footer />
        <SiteAnalytics />
      </body>
    </html>
  );
}
