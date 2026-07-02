import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "艾为电商助理 | 亚马逊运营助手 SaaS",
  description:
    "艾为电商助理为亚马逊商家提供竞品分析、Listing 生成与自动刊登、AI 自动化运营和 AI 客服服务。",
  keywords: [
    "艾为电商助理",
    "亚马逊运营",
    "Amazon SaaS",
    "Listing 自动刊登",
    "AI 客服",
    "竞品分析",
  ],
  openGraph: {
    title: "艾为电商助理",
    description: "面向亚马逊商家的 AI 运营助手 SaaS 服务。",
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
