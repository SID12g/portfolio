import {
  OgFrame,
  OgHeadline,
  OgProfileInfo,
  notFoundImage,
  ogContentType,
  ogSize,
  renderOgImage,
} from "@/components/og/OgImage";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

// 이미지 경로(Route Handler)는 상위 레이아웃의 정적 경로를 물려받지 않아 직접 지정
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const alt = "조성민 (Sungmin Cho) · Product Engineer · sid12g.dev";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) return notFoundImage();

  const dict = getDictionary(lang);

  return renderOgImage(
    <OgFrame label={dict.document.role} top={<OgProfileInfo lang={lang} />}>
      <OgHeadline lines={dict.portfolio.greeting} />
    </OgFrame>,
  );
}
