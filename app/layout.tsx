import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KEMI LAB — Don't Guess, Calculate",
  description:
    "AI 기반 화장품 성분 분석. pH 충돌 판정, 배리어 점수, 레이어링 가이드, K-뷰티 레시피를 과학적으로 제공합니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#F6F2EF] text-[#363E4F]`}
      >
        <Header />
        <main className="mx-auto min-h-screen max-w-6xl px-6 py-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
