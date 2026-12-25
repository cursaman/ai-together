import { origin } from "@/lib/site";
import type { Metadata } from "next";
import { Noto_Sans_KR, Noto_Serif_KR } from "next/font/google";
import "./globals.css";
import "./editorial.css";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const notoSerifKr = Noto_Serif_KR({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: "AI Together | 부산 홈페이지 제작·업무 시스템 교육",
  description: "부산 소상공인·개인사업자를 위한 AI 실습 교육. 2027년 매주 수요일과 토요일에 홈페이지 제작과 도메인 연결, SEO·GEO, 구글·네이버 검색 등록부터 업무 시스템 구축까지 실습합니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${notoSansKr.variable} ${notoSerifKr.variable}`}>
      <body><a className="skip-link" href="#main-content">본문 바로가기</a>{children}</body>
    </html>
  );
}
