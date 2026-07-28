import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

const title = "Cha Chaan Teng: Everyday Heritage";
const description =
  "A public digital heritage exhibition exploring cha chaan teng culture through food, space, service, memory and identity in anonymous Sheffield contexts.";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);
  const imageUrl = new URL("/og.png", metadataBase).toString();

  return {
    metadataBase,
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
      icon: "/icon.png",
      shortcut: "/icon.png",
    },
    openGraph: {
      type: "website",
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
}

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
