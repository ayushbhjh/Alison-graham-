import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alisongraham.com"),
  title: "Alison Graham | Executive Coach & Human Thinking Partner",
  description:
    "Private advisory and executive coaching for senior leaders, finance professionals, and board-level decision-makers.",
  keywords: [
    "Executive Coach",
    "Leadership Coach",
    "Human Thinking Partner",
    "Critical Friend",
    "Governance Advisor",
    "Board Advisory",
    "Alison Graham",
  ],
  openGraph: {
    title: "Alison Graham | Clarity for Complex Decisions",
    description:
      "Calm, high-trust advisory support for senior professionals navigating consequential decisions.",
    type: "website",
    url: "https://alisongraham.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alison Graham | Clarity for Complex Decisions",
    description:
      "Executive coaching and strategic thinking partnership for leaders carrying responsibility.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${serif.variable} ${sans.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
