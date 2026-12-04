import {
  OG_CONTENT_WIDTH,
  OgFrame,
  OgLogo,
  OgRoundedImage,
  fitTitle,
  notFoundImage,
  ogColors,
  ogContentType,
  ogFonts,
  ogSize,
  publicImage,
  renderOgImage,
} from "@/components/og/OgImage";
import { isLocale, locales } from "@/i18n/config";
import { getProjects } from "@/utils/projects";

const THUMBNAIL_WIDTH = 528;
const COLUMN_GAP = 56;
const TEXT_WIDTH = OG_CONTENT_WIDTH - THUMBNAIL_WIDTH - COLUMN_GAP;

// 이미지 경로(Route Handler)는 상위 레이아웃의 정적 경로를 물려받지 않아 직접 지정
export function generateStaticParams() {
  return locales.flatMap((lang) =>
    getProjects(lang).map((p) => ({ lang, slug: p.slug })),
  );
}

export const alt = "Project overview · sid12g.dev";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const project = isLocale(lang)
    ? getProjects(lang).find((p) => p.slug === slug)
    : undefined;
  if (!project) return notFoundImage();

  const { meta } = project;
  const [logo, thumbnail] = await Promise.all([
    publicImage(meta.logo),
    publicImage(meta.image),
  ]);
  const title = fitTitle(meta.title, TEXT_WIDTH);

  return renderOgImage(
    <OgFrame label="projects">
      <div
        style={{ display: "flex", flex: 1, alignItems: "center", gap: COLUMN_GAP }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: TEXT_WIDTH }}>
          <OgLogo src={logo} size={64} />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 28,
              fontSize: title.size,
              fontWeight: 600,
              lineHeight: 1.25,
              letterSpacing: "-0.03em",
            }}
          >
            {title.lines.map((line) => (
              <div
                key={line}
                style={{ display: "block", wordBreak: "keep-all", lineClamp: 2 }}
              >
                {line}
              </div>
            ))}
          </div>
          <div
            style={{
              display: "block",
              marginTop: 16,
              fontSize: 26,
              fontWeight: 500,
              lineHeight: 1.45,
              color: ogColors.secondary,
              wordBreak: "keep-all",
              lineClamp: 3,
            }}
          >
            {meta.description}
          </div>
          {/* 프로젝트 페이지의 팀·연도 */}
          <div
            style={{
              marginTop: 24,
              fontFamily: ogFonts.mono,
              fontSize: 22,
              fontWeight: 500,
              color: ogColors.tertiary,
            }}
          >
            {`${meta.team} · ${meta.date}`}
          </div>
        </div>
        {/* 프로젝트 페이지 상단 썸네일 (16:9) */}
        <OgRoundedImage
          src={thumbnail}
          width={THUMBNAIL_WIDTH}
          height={(THUMBNAIL_WIDTH * 9) / 16}
          radius={16}
        />
      </div>
    </OgFrame>,
  );
}
