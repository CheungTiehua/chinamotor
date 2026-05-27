import type { Metadata } from "next";
import { Inter, Roboto } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChatWidget from "@/components/chat/ChatWidget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const roboto = Roboto({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "chinamotor.org | China Motor Sourcing Review",
  description:
    "Procurement knowledge base and verification service for selected motor categories sourced from China.",
  openGraph: {
    title: "chinamotor.org | China Motor Sourcing Review",
    description:
      "Review supplier information, sample consistency, production evidence, and shipment-stage risk before purchasing decisions.",
    type: "website",
    locale: "en_US",
    siteName: "chinamotor.org",
  },
  twitter: {
    card: "summary_large_image",
    title: "chinamotor.org | China Motor Sourcing Review",
    description:
      "Procurement knowledge base and verification service for selected motor categories sourced from China.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${roboto.variable} font-sans antialiased`}>
        <LanguageProvider>
          <Navbar />
          {children}
          <Footer />
          <ChatWidget />
        </LanguageProvider>
      </body>
    </html>
  );
}
