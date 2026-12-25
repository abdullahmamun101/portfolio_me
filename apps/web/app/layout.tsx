import type { Metadata } from "next";
import { Barlow_Condensed } from "next/font/google";
import { ThemeProvider, SiteNav, SmoothScroll, PageTransition } from "@portfolio/ui";
import { Toaster } from "sonner";
import "@portfolio/ui/styles.css";

const barlow = Barlow_Condensed({ subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-barlow", display: "swap" });
export const metadata: Metadata = { title: "Abdullah Al Mamun - Full Stack Developer", description: "Full stack developer portfolio." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" suppressHydrationWarning><body className={barlow.variable} suppressHydrationWarning><ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange><SmoothScroll /><header className="site-header"><span>© Abdullah Al Mamun</span><span className="header-right label">Full Stack Developer · Dhaka</span></header><SiteNav /><PageTransition>{children}</PageTransition><Toaster theme="system" position="top-right" offset={{ top: 72 }} className="toast-layer" /></ThemeProvider></body></html>; }
