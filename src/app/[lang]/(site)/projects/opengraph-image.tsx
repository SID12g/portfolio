import {
  OG_CONTENT_WIDTH,
  OgCaption,
  OgFrame,
  OgLogo,
  notFoundImage,
  ogContentType,
  ogFonts,
  ogSize,
  publicImage,
  renderOgImage,
} from "@/components/og/OgImage";
import { isLocale, locales } from "@/i18n/config";
import { getProjects } from "@/utils/projects";

const LOGO_GAP = 12;

// 이미지 경로(Route Handler)는 상위 레이아웃의 정적 경로를 물려받지 않아 직접 지정
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const alt = "Projects · 조성민 (Sungmin Cho) · sid12g.dev";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) return notFoundImage();

  const projects = getProjects(lang);
  const logos = await Promise.all(projects.map((p) => publicImage(p.meta.logo)));
  // 모든 로고가 한 줄에 들어가는 크기 (프로젝트가 적으면 72px까지)
  const logoSize = Math.min(
    72,
    Math.floor((OG_CONTENT_WIDTH - LOGO_GAP * (logos.length - 1)) / logos.length),
  );

  return renderOgImage(
    <OgFrame label="projects">
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {/* 프로젝트 페이지 제목처럼 mono로 표시 */}
        <div
          style={{
            fontFamily: ogFonts.mono,
            fontSize: 76,
            fontWeight: 600,
            lineHeight: 1.2,
            letterSpacing: "-0.03em",
          }}
        >
          Projects
        </div>
        <OgCaption>{projects.length} projects</OgCaption>
      </div>
      <div style={{ display: "flex", gap: LOGO_GAP, marginTop: 48 }}>
        {logos.map((logo, i) => (
          <OgLogo key={projects[i].slug} src={logo} size={logoSize} />
        ))}
      </div>
    </OgFrame>,
  );
}
