import type { Metadata } from "next";
import { Barlow_Condensed } from "next/font/google";
import { ThemeProvider, SiteNav, SmoothScroll, PageTransition } from "@portfolio/ui";
import { Toaster } from "sonner";
import { fetchSettings } from "../lib/content";
import "@portfolio/ui/styles.css";

const barlow = Barlow_Condensed({ subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-barlow", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const settings = await fetchSettings();
  const title = settings.siteTitle || "Abdullah Al Mamun - Full Stack Developer";
  const description = settings.description || "Full stack developer portfolio.";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  return {
    ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
    },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const settings = await fetchSettings();
  return <html lang="en" suppressHydrationWarning><body className={barlow.variable} suppressHydrationWarning><ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange><SmoothScroll /><header className="site-header"><span>© {settings.siteTitle || "Abdullah Al Mamun"}</span><span className="header-right label">Full Stack Developer · Dhaka</span></header><SiteNav labels={settings.navigationLabels} /><PageTransition>{children}</PageTransition><Toaster theme="system" position="top-right" offset={{ top: 72 }} className="toast-layer" /></ThemeProvider></body></html>;
}
