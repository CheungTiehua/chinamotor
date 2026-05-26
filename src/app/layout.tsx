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
  title: "chinamotor.org | The Guardian of Your Motor Supply Chain in China",
  description:
    "100% Transparent Buyer's Agent. Zero-Risk Pre-Compensation Protection. Backed by Decades of Industrial Excellence.",
  openGraph: {
    title: "chinamotor.org | The Guardian of Your Motor Supply Chain in China",
    description:
      "100% Transparent Buyer's Agent. Zero-Risk Pre-Compensation Protection.",
    type: "website",
    locale: "en_US",
    siteName: "chinamotor.org",
  },
  twitter: {
    card: "summary_large_image",
    title: "chinamotor.org | Motor Supply Chain Guardian",
    description:
      "100% Transparent Buyer's Agent. Zero-Risk Pre-Compensation Protection.",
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
