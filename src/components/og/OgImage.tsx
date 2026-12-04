import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import type { ReactElement, ReactNode } from "react";
import { education } from "@/data/education";
import { profileLinks } from "@/data/links";
import type { Locale } from "@/i18n/config";

// 링크 미리보기 이미지 공통 틀 (opengraph-image.tsx에서 사용)
// 사이트(라이트 테마)의 색·글꼴·헤더를 그대로 옮겨 미리보기와 실제 페이지가 같은 인상을 주게 함

// 1.91:1, Open Graph·X·카카오톡·슬랙·디스코드 공통 권장 크기
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

// globals.css 라이트 테마와 같은 값
const colors = {
  background: "#f7f7f7",
  primary: "#161616",
  secondary: "#555555",
  tertiary: "#8b8b8b",
  line: "rgba(22, 22, 22, 0.1)",
  surface: "rgba(22, 22, 22, 0.04)",
};

const sans = "Pretendard";
// JetBrains Mono에 없는 한글은 Pretendard로 표시 (사이트의 --font-mono와 같은 순서)
const mono = "JetBrains Mono, Pretendard";

const PADDING_X = 72;
const PADDING_Y = 60;
/** 좌우 여백을 뺀 본문 너비 */
export const OG_CONTENT_WIDTH = ogSize.width - PADDING_X * 2;

// Satori는 woff2와 가변 글꼴을 읽지 못해, 사이트 글꼴에서 굵기별 정적 TTF를 따로 만들어 둠
// (Pretendard는 라틴 + KS X 1001 완성형 한글 2,350자, JetBrains Mono는 라틴만)
const fontDir = path.join(process.cwd(), "src/app/fonts/og");
const fontFiles = [
  { name: "Pretendard", file: "Pretendard-Medium.subset.ttf", weight: 500 },
  { name: "Pretendard", file: "Pretendard-SemiBold.subset.ttf", weight: 600 },
  { name: "JetBrains Mono", file: "JetBrainsMono-Medium.subset.ttf", weight: 500 },
  { name: "JetBrains Mono", file: "JetBrainsMono-SemiBold.subset.ttf", weight: 600 },
] as const;

let fontsPromise: ReturnType<typeof readFonts> | undefined;

function readFonts() {
  return Promise.all(
    fontFiles.map(async ({ name, file, weight }) => ({
      name,
      weight,
      style: "normal" as const,
      data: await readFile(path.join(fontDir, file)),
    })),
  );
}

/** public 폴더의 이미지를 Satori에 넣을 수 있는 data URL로 읽음 */
export async function publicImage(src: string) {
  const data = await readFile(path.join(process.cwd(), "public", src));
  const ext = path.extname(src).slice(1).toLowerCase();
  const type = ext === "jpg" ? "jpeg" : ext === "svg" ? "svg+xml" : ext;
  return `data:image/${type};base64,${data.toString("base64")}`;
}

export async function renderOgImage(element: ReactElement) {
  fontsPromise ??= readFonts();
  return new ImageResponse(element, { ...ogSize, fonts: await fontsPromise });
}

// Pretendard SemiBold의 글자 폭(em, 실제 글꼴에서 측정한 평균)으로 너비를 어림
function estimateWidth(text: string, letterSpacing: number) {
  let em = 0;
  for (const char of text) {
    if (/[가-힣]/.test(char)) em += 0.864;
    else if (char === " ") em += 0.238;
    else if (/[A-Z]/.test(char)) em += 0.662;
    else if (/[0-9]/.test(char)) em += 0.606;
    else em += 0.529;
    em += letterSpacing;
  }
  return em;
}

/**
 * 제목이 width 안에 최대 두 줄로 들어가는 가장 큰 글자 크기와 줄 나눔을 찾음
 * 두 줄일 때는 단어 경계 중 두 줄 길이가 가장 비슷해지는 곳에서 나눠 마지막 줄에 한 단어만 남지 않게 함
 * (Satori의 textWrap: balance는 lineClamp와 함께 쓰면 들어가는 글자도 말줄임표로 잘라냄)
 */
export function fitTitle(
  text: string,
  width: number,
  { sizes = [52, 40], letterSpacing = -0.03 } = {},
) {
  // 어림값이 실제보다 작을 때를 대비해 여유를 둠
  const usable = width * 0.95;
  const words = text.split(" ");

  for (const size of sizes) {
    const max = usable / size;
    if (estimateWidth(text, letterSpacing) <= max) return { size, lines: [text] };

    let best: { lines: string[]; longest: number } | undefined;
    for (let i = 1; i < words.length; i++) {
      const lines = [words.slice(0, i).join(" "), words.slice(i).join(" ")];
      const longest = Math.max(...lines.map((line) => estimateWidth(line, letterSpacing)));
      if (longest <= max && (!best || longest < best.longest)) best = { lines, longest };
    }
    if (best) return { size, lines: best.lines };
  }

  // 어떻게 나눠도 두 줄에 들어가지 않으면 가장 작은 크기로 두고 Satori의 줄바꿈·말줄임에 맡김
  return { size: sizes[sizes.length - 1], lines: [text] };
}

/** 정적 경로에 없는 언어·프로젝트로 들어온 요청 */
export const notFoundImage = () => new Response("Not Found", { status: 404 });

/**
 * 사이트 헤더처럼 왼쪽에 주소, 오른쪽에 현재 위치를 두고 내용은 아래쪽에 붙여 쌓음
 * top이 있으면 헤더 아래 구분선 밑에 둠 (예전 공유 이미지의 프로필 정보 자리)
 */
export function OgFrame({
  label,
  top,
  children,
}: {
  label: string;
  top?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        padding: `${PADDING_Y}px ${PADDING_X}px`,
        backgroundColor: colors.background,
        color: colors.primary,
        fontFamily: sans,
        letterSpacing: "-0.01em",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: mono,
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 600 }}>sid12g.dev</div>
        <div style={{ fontSize: 24, fontWeight: 500, color: colors.secondary }}>
          {label}
        </div>
      </div>
      {top && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 32,
            marginTop: 28,
          }}
        >
          <OgDivider />
          {top}
        </div>
      )}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          flex: 1,
        }}
      >
        {children}
      </div>
    </div>
  );
}

/** 포트폴리오 표지의 큰 인사말과 같은 굵기·자간 */
export function OgHeadline({
  lines,
  size = 76,
}: {
  lines: readonly string[];
  size?: number;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        fontSize: size,
        fontWeight: 600,
        lineHeight: 1.25,
        letterSpacing: "-0.035em",
      }}
    >
      {lines.map((line) => (
        <div key={line}>{line}</div>
      ))}
    </div>
  );
}

/** 제목 아래 보조 문구 (기본은 사이트 Profile의 mono 문구, 한글 목록은 섹션 제목처럼 sans) */
export function OgCaption({
  children,
  font = "mono",
}: {
  children: ReactNode;
  font?: "mono" | "sans";
}) {
  return (
    <div
      style={{
        display: "flex",
        fontFamily: font === "mono" ? mono : sans,
        fontSize: 26,
        fontWeight: 500,
        color: colors.secondary,
      }}
    >
      {children}
    </div>
  );
}

/** 섹션 제목 옆 가는 선 (사이트 Section 컴포넌트) */
export function OgDivider() {
  return <div style={{ height: 1, backgroundColor: colors.line }} />;
}

/**
 * 테두리를 두른 둥근 이미지 (흰 바탕 로고·썸네일도 배경과 구분되게 함)
 * Satori는 overflow: hidden만으로는 둥근 모서리 밖을 잘라내지 못해 이미지에도 radius를 줌
 */
export function OgRoundedImage({
  src,
  width,
  height,
  radius,
}: {
  src: string;
  width: number;
  height: number;
  radius: number;
}) {
  return (
    <div
      style={{
        display: "flex",
        width,
        height,
        flexShrink: 0,
        borderRadius: radius,
        border: `1px solid ${colors.line}`,
        backgroundColor: colors.surface,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- Satori는 img 요소만 지원 */}
      <img
        src={src}
        alt=""
        width={width - 2}
        height={height - 2}
        style={{ objectFit: "cover", borderRadius: radius - 1 }}
      />
    </div>
  );
}

/** 프로젝트 로고 (사이트와 같은 비율의 둥근 모서리) */
export function OgLogo({ src, size }: { src: string; size: number }) {
  return (
    <OgRoundedImage
      src={src}
      width={size}
      height={size}
      radius={Math.round(size * 0.22)}
    />
  );
}

/** 예전 공유 이미지에 있던 프로필 정보 (학교·이메일·GitHub) */
export function OgProfileInfo({ lang }: { lang: Locale }) {
  const school = education.find((item) => !item.end) ?? education[0];
  const linkText = (label: string) =>
    profileLinks.find((link) => link.label === label)?.text ?? "";
  const rows = [
    { label: "SCHOOL", value: school.school[lang] },
    { label: "EMAIL", value: linkText("Email") },
    // github.com/SID12g → @SID12g
    { label: "GITHUB", value: `@${linkText("GitHub").split("/").pop()}` },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 16,
        fontFamily: mono,
        fontSize: 24,
        fontWeight: 500,
      }}
    >
      {rows.map(({ label, value }) => (
        <div key={label} style={{ display: "flex" }}>
          <div style={{ width: 136, color: colors.tertiary }}>{label}</div>
          <div>{value}</div>
        </div>
      ))}
    </div>
  );
}

export const ogColors = colors;
export const ogFonts = { sans, mono };
