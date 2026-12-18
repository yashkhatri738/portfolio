import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Outfit, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yash Khatri | Full-stack Developer",
  description:
    "Yash Khatri is a full-stack developer at PrimexMeta in Delhi, building fast, scalable web apps with Next.js, React, Node.js and Supabase.",
};

export const viewport: Viewport = {
  themeColor: "#07070c",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${outfit.variable} ${mono.variable}`}>
      <body>
        {children}
        <noscript>
          {/* Without JavaScript the intro loader never lifts, so hide it. */}
          <style>{`[data-loader]{display:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
