import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "quantlean: QuantConnect LEAN as an npm package. TypeScript strategies, no Docker, no .NET, no Python.",
  description:
    "Run the real QuantConnect LEAN engine from a 20 MB npm package. Write strategies in TypeScript, get a backtest in a minute, go live from the same file. No Docker, no .NET SDK, no Python.",
  openGraph: {
    title: "You wanted to test a trading idea. Not install 50 GB.",
    description:
      "quantlean is QuantConnect's LEAN engine as a 20 MB npm package. TypeScript strategies, backtest in a minute, live from the same file.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@500;700;800&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
