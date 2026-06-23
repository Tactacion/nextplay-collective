import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import { ThemeProvider } from "@/lib/theme";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

/**
 * Load fonts via next/font/google
 * Archivo: display font (weights 700/800/900)
 * Inter: body font
 */
const archivo = Archivo({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-display",
  display: "swap"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

export const metadata: Metadata = {
  title: "NextPlay Collective — Where Athletes & Brands Find Their Match",
  description:
    "Rule-based NIL matchmaking platform connecting college athletes with authentic brand partnerships.",
  viewport: "width=device-width, initial-scale=1.0"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable} dark`}
      suppressHydrationWarning
    >
      <body className="theme-transition bg-ink text-chalk font-sans">
        <ThemeProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
