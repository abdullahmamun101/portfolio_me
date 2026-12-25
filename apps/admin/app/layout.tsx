import type { Metadata } from "next";
import { Barlow_Condensed } from "next/font/google";
import { ThemeProvider } from "@portfolio/ui";
import { Toaster } from "sonner";
import "@portfolio/ui/styles.css";
import "./globals.css";

const barlow = Barlow_Condensed({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-barlow", display: "swap" });
export const metadata: Metadata = { title: "Admin | Abdullah Al Mamun", description: "Portfolio administration." };
export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" suppressHydrationWarning><body className={barlow.variable} suppressHydrationWarning><ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>{children}<Toaster theme="system" position="top-right" /></ThemeProvider></body></html>; }
