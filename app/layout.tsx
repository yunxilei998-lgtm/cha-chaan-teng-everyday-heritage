import type { Metadata } from "next";
import "./globals.css";

const title = "Cha Chaan Teng: Everyday Heritage";
const description =
  "A public digital heritage exhibition exploring cha chaan teng culture through food, space, service, memory and identity in anonymous Sheffield contexts.";
const siteUrl =
  "https://yunxilei998-lgtm.github.io/cha-chaan-teng-everyday-heritage/";
const imageUrl =
  "https://yunxilei998-lgtm.github.io/cha-chaan-teng-everyday-heritage/og.png";
const iconUrl =
  "https://yunxilei998-lgtm.github.io/cha-chaan-teng-everyday-heritage/icon.png";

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
  authors: [{ name: "MA Digital Humanities Project" }],
  icons: {
    icon: iconUrl,
    shortcut: iconUrl,
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description,
    images: [
      {
        url: imageUrl,
        width: 1536,
        height: 1024,
        alt: "Cha Chaan Teng: Everyday Heritage archival exhibition title card",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [imageUrl],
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
