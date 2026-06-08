import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Public_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Green Guard Landscaping | Top-Rated Lawn Care in Boca Raton, FL',
  description: 'Green Guard Landscaping offers professional, eco-friendly lawn care services in Boca Raton, FL. Get a free quote for mowing, trimming, fertilization, and more. Generate leads and calls with us!',
  keywords: ["lawn care, landscaping, Boca Raton, lawn mowing, hedge trimming, fertilization, yard cleanup, eco-friendly, electric equipment"],
  openGraph: {
    "title": "Green Guard Landscaping | Professional Lawn Care Services",
    "description": "Green Guard Landscaping offers top-rated, eco-friendly lawn care in Boca Raton, FL. Get your free quote today!",
    "url": "https://www.greenguardlandscaping.com",
    "siteName": "Green Guard Landscaping",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/beautiful-shot-stone-building-with-lovely-yard-blue-sky-punta-de-lobos-chile_181624-13685.jpg",
        "alt": "Lush green lawn with professional landscaping"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Green Guard Landscaping | Lawn Care Experts",
    "description": "Green Guard Landscaping: Your partner for a beautiful, healthy lawn in Boca Raton. Professional & eco-friendly services.",
    "images": [
      "http://img.b2bpic.net/free-photo/beautiful-shot-stone-building-with-lovely-yard-blue-sky-punta-de-lobos-chile_181624-13685.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${publicSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
