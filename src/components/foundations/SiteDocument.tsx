import { Belleza, Hanken_Grotesk } from "next/font/google";
import type { ChildrenProps } from "./types";

const bellezaFont = Belleza({
  variable: "--font-belleza",
  subsets: ["latin"],
  weight: "400",
});

const hankenFont = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

export function SiteDocument({ children }: ChildrenProps) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${bellezaFont.variable} ${hankenFont.variable} antialiased`}
    >
      <body className="flex min-h-svh flex-col bg-canvas font-sans text-primary">{children}</body>
    </html>
  );
}
