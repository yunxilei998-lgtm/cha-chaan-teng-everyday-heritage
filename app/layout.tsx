import type { Metadata } from "next";
import "./globals.css";

const title = "Cha Chaan Teng: Everyday Heritage";
const description =
  "Yunxi Lei's MA Digital Arts & Humanities project exploring cha chaan teng culture through food, space, service, memory and identity in anonymous Sheffield contexts.";
const siteUrl =
  "https://yunxilei998-lgtm.github.io/cha-chaan-teng-everyday-heritage/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: title,
  keywords: [
    "cha chaan teng",
    "everyday heritage",
    "digital humanities",
    "digital heritage",
    "Hong Kong culture",
    "Sheffield",
  ],
  authors: [{ name: "Yunxi Lei" }],
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description,
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
