import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "中文脚手架 | chinamotor.org",
  description: "chinamotor.org 内部中文镜像，仅用于审阅与说明，不作为公开中文版。",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function ZhLayout({ children }: { children: React.ReactNode }) {
  return children;
}
