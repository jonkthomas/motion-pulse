import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/smooth-scroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://motionpulse.io"),
  title: {
    default: "Motion Pulse | Amplifying Your Digital Presence",
    template: "%s | Motion Pulse",
  },
  description:
    "Motion Pulse is a digital media agency specializing in advertising, e-commerce solutions, and brand safety. We amplify your digital presence with data-driven strategies that deliver measurable results.",
  keywords: [
    "digital marketing",
    "media agency",
    "advertising",
    "e-commerce",
    "brand safety",
    "content creation",
    "digital media",
    "performance marketing",
  ],
  authors: [{ name: "Motion Pulse" }],
  creator: "Motion Pulse",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://motionpulse.io",
    siteName: "Motion Pulse",
    title: "Motion Pulse | Amplifying Your Digital Presence",
    description:
      "Digital media agency specializing in advertising, e-commerce, and brand safety. Transform your digital presence with data-driven strategies.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Motion Pulse - Amplifying Your Digital Presence",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Motion Pulse | Amplifying Your Digital Presence",
    description:
      "Digital media agency specializing in advertising, e-commerce, and brand safety.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
