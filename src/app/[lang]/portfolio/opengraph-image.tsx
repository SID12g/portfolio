import {
  OgFrame,
  OgHeadline,
  OgLogo,
  OgProfileInfo,
  notFoundImage,
  ogContentType,
  ogSize,
  publicImage,
  renderOgImage,
} from "@/components/og/OgImage";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getProjects } from "@/utils/projects";

// 이미지 경로(Route Handler)는 상위 레이아웃의 정적 경로를 물려받지 않아 직접 지정
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const alt = "조성민 (Sungmin Cho) Portfolio · sid12g.dev";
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
  // 포트폴리오에서 크게 소개하는 대표 프로젝트의 로고
  const featured = getProjects(lang).filter(({ meta }) => meta.portfolio);
  const logos = await Promise.all(featured.map((p) => publicImage(p.meta.logo)));

  return renderOgImage(
    <OgFrame label="portfolio" top={<OgProfileInfo lang={lang} />}>
      <OgHeadline lines={[dict.portfolio.title]} />
      <div style={{ display: "flex", gap: 14, marginTop: 48 }}>
        {logos.map((logo, i) => (
          <OgLogo key={featured[i].slug} src={logo} size={80} />
        ))}
      </div>
    </OgFrame>,
  );
}
