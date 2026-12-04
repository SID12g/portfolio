import {
  OgCaption,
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

export const alt = "조성민 (Sungmin Cho) Resume · sid12g.dev";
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
  // 이력서에 실린 순서대로 섹션 이름을 나열
  const { education, activities, certifications, stack, contributions, projects } =
    dict.sections;

  return renderOgImage(
    <OgFrame label="resume" top={<OgProfileInfo lang={lang} />}>
      <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
        <OgHeadline lines={[dict.resume.title]} />
        <OgCaption font="sans">
          {[education, activities, certifications, stack, contributions, projects].join(
            " · ",
          )}
        </OgCaption>
      </div>
    </OgFrame>,
  );
}
