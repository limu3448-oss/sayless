import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "sayless | new vintage fieldwear",
  description: "sayless new vintage fieldwear for everyday escape"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
