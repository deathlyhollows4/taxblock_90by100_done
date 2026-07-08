import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ChatBubble } from "@/components/ChatBubble";
import { MobileOverlayProvider } from "@/components/MobileOverlayCoordinator";
import { RevealController } from "@/components/RevealController";
import { ConsentBanner } from "@/components/ConsentBanner";
import { TrackingScripts } from "@/components/TrackingScripts";
import { StructuredData } from "@/components/StructuredData";

const siteUrl = "https://taxblock.in";
const siteTitle = "Taxblock - Income Tax, GST and Compliance Services";
const siteDescription =
  "Taxblock helps individuals and businesses with income tax filing, GST compliance, accounting support, tax notices, and practical tax guidance.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: "Taxblock Professional Services Private Limited" }],
  alternates: {
    canonical: "/"
  },
  keywords: [
    "efiling tax",
    "income efiling",
    "income tax efiling",
    "itr filing",
    "gst filing",
    "gst registration",
    "tax audit",
    "tds return filing",
    "income tax notice",
    "tax compliance",
    "Taxblock"
  ],
  icons: {
    icon: "/favicon.ico"
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Taxblock",
    images: ["/taxblock-logo.png"],
    locale: "en_IN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/taxblock-logo.png"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" dir="ltr" data-scroll-behavior="smooth">
      <body>
        <StructuredData />
        <TrackingScripts />
        <MobileOverlayProvider>
          <Header />
          <RevealController />
          <div className="pt-16">{children}</div>
          <Footer />
          <ChatBubble />
          <ConsentBanner />
        </MobileOverlayProvider>
      </body>
    </html>
  );
}
