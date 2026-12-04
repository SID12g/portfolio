import type { Metadata } from "next";
import { defaultLocale, locales, localizePath, type Locale } from "@/i18n/config";

export const siteName = "sid12g";

const ogLocale: Record<Locale, string> = { ko: "ko_KR", en: "en_US" };

/**
 * 페이지마다 제목·설명·주소를 Open Graph와 함께 지정합니다.
 *
 * 메타데이터는 얕게 병합되어, 하위 페이지가 openGraph를 따로 지정하지 않으면
 * 상위 레이아웃의 제목·설명이 그대로 공유 미리보기에 나옵니다. 그래서 모든 페이지가 이 함수를 씁니다.
 * openGraph.images는 지정하지 않아야 같은 폴더의 opengraph-image.tsx가 적용됩니다.
 * (X 카드의 제목·설명·이미지는 Next.js가 openGraph에서 채움)
 */
export function pageMetadata(
  lang: Locale,
  path: string,
  { title, description }: { title: string; description: string },
): Metadata {
  const url = localizePath(lang, path);

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(
          locales.map((locale) => [locale, localizePath(locale, path)]),
        ),
        "x-default": localizePath(defaultLocale, path),
      },
    },
    openGraph: {
      type: "website",
      siteName,
      title,
      description,
      url,
      locale: ogLocale[lang],
      alternateLocale: locales
        .filter((locale) => locale !== lang)
        .map((locale) => ogLocale[locale]),
    },
  };
}
