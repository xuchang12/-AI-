import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI \u89c6\u89c9\u8bbe\u8ba1\u5de5\u4f5c\u53f0",
  description:
    "\u9762\u5411\u670d\u88c5\u3001\u5bb6\u7eba\u548c\u7535\u5546\u89c6\u89c9\u751f\u4ea7\u7684 AI \u8bbe\u8ba1\u5de5\u4f5c\u53f0 Web \u7248\u3002",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
