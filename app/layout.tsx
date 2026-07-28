import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CodeHurdle — Clear every hurdle to your first SWE offer",
  description:
    "Structured learning, real interview practice, and a clear path from your first line of code to your first offer letter.",
  metadataBase: new URL("https://codehurdle.example.com"),
  openGraph: {
    title: "CodeHurdle — Clear every hurdle to your first SWE offer",
    description:
      "Structured learning, real interview practice, and a clear path from your first line of code to your first offer letter.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
