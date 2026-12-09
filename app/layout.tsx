import type { Metadata, Viewport } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import { SITE_URL, company } from "@/lib/site";

const title = "제이피 디자인 | 의정부 유리·랩핑·SGP·석고 칸막이 시공";
const description =
  "의정부 제이피 디자인. 유리·랩핑·SGP·석고 칸막이 시공과 철거·A/S, 인테리어·리모델링, 사무실·학원 칸막이, 옥상방수·페인트, 전기·위생공사. 견적 문의 010-8227-2447";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: SITE_URL,
    siteName: company.name,
    title,
    description,
    images: [{ url: "/images/hero.jpg", alt: "검은 프레임 유리 칸막이로 나눈 사무실 복도" }],
  },
  robots: { index: true, follow: true },
  verification: {
    // 네이버 서치어드바이저·구글 서치콘솔 인증값을 받으면 여기에 넣으세요.
    // google: "",
    // other: { "naver-site-verification": "" },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: company.name,
  url: SITE_URL,
  image: `${SITE_URL}/images/hero.jpg`,
  telephone: "+82-10-8227-2447",
  founder: company.ceo,
  address: {
    "@type": "PostalAddress",
    streetAddress: "오목로 150, 203동 1701호",
    addressLocality: "의정부시",
    addressRegion: "경기도",
    addressCountry: "KR",
  },
  areaServed: "KR",
  description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
