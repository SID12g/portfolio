import type { Metadata, Viewport } from "next";
import "../globals.css";
import { jetBrainsMono, pretendard } from "../fonts";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { siteUrl } from "@/data/links";
import { siteName } from "@/utils/metadata";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import { SpeedInsights } from "@vercel/speed-insights/next";

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  const { title, description } = getDictionary(lang).home;

  // 페이지별 주소·Open Graph는 각 페이지에서 pageMetadata로 지정
  // (주소(canonical)를 여기 두면 따로 지정하지 않은 하위 페이지가 모두 홈을 가리키게 됨)
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: siteName,
    authors: [{ name: "Sungmin Cho", url: siteUrl }],
    creator: "Sungmin Cho",
    openGraph: {
      type: "website",
      siteName,
      title,
      description,
      locale: lang === "ko" ? "ko_KR" : "en_US",
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f7" },
    { media: "(prefers-color-scheme: dark)", color: "#111111" },
  ],
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const lang = (await params).lang as Locale;

  return (
    // 이력서·포트폴리오의 인라인 스크립트가 하이드레이션 전에 배율(--document-zoom)을 넣으므로 style 차이는 무시
    <html
      lang={lang}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${pretendard.variable} ${jetBrainsMono.variable} antialiased`}
    >
      <body>
        <Analytics />
        <SpeedInsights />
        {/* 헤더·푸터가 있는 일반 페이지는 (site) 레이아웃, 이력서·포트폴리오는 각 페이지에서 구성 */}
        {children}
      </body>

      <Script
        async
        src="https://www.googletagmanager.com/gtag/js?id=G-GEJF001B08"
      />
      <Script id="google-analytics">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-GEJF001B08');
          `}
      </Script>
    </html>
  );
}
