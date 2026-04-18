import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yehi Agency — Social media that actually performs",
  description:
    "A boutique social media agency for North American brands. Strategy, content, community, and paid social — done for you.",
  openGraph: {
    title: "Yehi Agency — Social media that actually performs",
    description:
      "A boutique social media agency for North American brands.",
    url: "https://yehiagency.com",
    siteName: "Yehi Agency",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="grain">{children}</body>
    </html>
  );
}
