
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionProvider } from "@/components/providers/motion-provider";
import { SITE_METADATA, SITE_URL, STORE_INFO } from "@/lib/constants/store";
import { DEFAULT_SOCIAL_IMAGE } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_METADATA.defaultTitle,
    template: `%s | ${STORE_INFO.name}`,
  },
  description: SITE_METADATA.defaultDescription,
  keywords: [
    "Jay Ranjeet Electronics",
    "Speakers",
    "Bike Accessories",
    "Car Accessories",
    "Tractor Accessories",
    "Helmets",
    "Electronics Shop Ashta",
  ],
  applicationName: STORE_INFO.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: STORE_INFO.name,
    title: SITE_METADATA.defaultTitle,
    description: SITE_METADATA.defaultDescription,
    images: [DEFAULT_SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_METADATA.defaultTitle,
    description: SITE_METADATA.defaultDescription,
    images: [DEFAULT_SOCIAL_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="bg-background text-foreground flex min-h-full flex-col font-sans">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
