import Image from "next/image";
import type { ReactNode } from "react";

// 이력서는 A4(595×842pt) 기준 Figma 디자인을 pt 단위 그대로 옮겨, 인쇄하면 실제 크기와 같게 나옴
// 줄바꿈될 때를 위해 줄 간격 1.4를 주고, 음수 margin으로 한 줄일 때 높이는 leading-none과 같게 유지
const lineClass = "leading-[1.4] -my-[0.2em]";

function ResumeText({
  href,
  className,
  children,
}: {
  href?: string;
  className: string;
  children: ReactNode;
}) {
  if (!href) return <p className={className}>{children}</p>;

  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`${className} underline-offset-2 hover:underline`}
    >
      {children}
    </a>
  );
}

export function ResumeHeader({ name, role }: { name: string; role: string }) {
  return (
    <header className="flex items-center justify-between gap-[16pt]">
      <div className="flex flex-col gap-[8pt] leading-[normal]">
        <h1 className="text-[20pt] font-semibold tracking-[-0.2pt] text-black">
          {name}
        </h1>
        <p className="text-[12pt] font-medium tracking-[-0.12pt] text-[#666]">
          {role}
        </p>
      </div>
      <Image
        src="/images/profile.png"
        alt=""
        width={800}
        height={800}
        // 인쇄해도 흐려지지 않도록 표시 크기(64pt)보다 크게 받아옴
        sizes="256px"
        preload
        className="size-[64pt] shrink-0 rounded-full object-cover"
      />
    </header>
  );
}

export function ResumeSectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-[16pt] text-[10pt] leading-[normal] font-semibold tracking-normal whitespace-nowrap text-[#666]">
      {children}
      {/* 1pt(1.333px)처럼 소수 px 두께는 위치에 따라 1px·2px로 반올림되어 선마다 두께가 달라지므로 1px로 고정 */}
      <span aria-hidden="true" className="h-px flex-1 bg-[#d3d3d3]" />
    </h2>
  );
}

// 학력·활동·자격증·기여·링크 공통 행 (제목과 부제 중 링크가 걸리는 쪽은 섹션마다 다름)
export function ResumeRow({
  title,
  subtitle,
  titleHref,
  subtitleHref,
  trailing,
}: {
  title: string;
  subtitle: string;
  titleHref?: string;
  subtitleHref?: string;
  trailing?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-[16pt]">
      <div className="flex min-w-0 flex-1 flex-col items-start gap-[8pt] text-[10pt] tracking-[-0.1pt] break-keep">
        <ResumeText
          href={titleHref}
          className={`${lineClass} font-semibold text-black`}
        >
          {title}
        </ResumeText>
        <ResumeText
          href={subtitleHref}
          className={`${lineClass} font-medium text-[#666]`}
        >
          {subtitle}
        </ResumeText>
      </div>
      {trailing && (
        <p className="shrink-0 text-right text-[8pt] leading-none font-medium tracking-[-0.08pt] whitespace-nowrap text-[#666]">
          {trailing}
        </p>
      )}
    </div>
  );
}

export function ResumeStackRow({
  label,
  items,
}: {
  label: string;
  items: string[];
}) {
  return (
    <div className="flex items-start gap-[20pt]">
      <p className="w-[80pt] shrink-0 text-[10pt] leading-none font-medium tracking-[-0.1pt] text-[#666]">
        {label}
      </p>
      <ul className="flex min-w-0 flex-1 flex-wrap content-center items-center gap-[6pt]">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-full bg-[#f0f0f0] px-[10pt] py-[6pt] text-[8pt] leading-[normal] font-medium tracking-[-0.08pt] whitespace-nowrap text-black"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ResumeProject({
  title,
  href,
  stacks,
  highlights,
}: {
  title: string;
  href: string;
  stacks: string;
  highlights: string[];
}) {
  return (
    <div className="flex flex-col gap-[6pt] tracking-normal">
      <div className="flex flex-col items-start gap-[4pt] leading-[normal]">
        <ResumeText
          href={href}
          className="text-[10pt] font-semibold text-black"
        >
          {title}
        </ResumeText>
        <p className="text-[8pt] font-medium text-[#666]">{stacks}</p>
      </div>
      <ul className="list-disc ps-[12pt] text-[8pt] leading-[1.6] font-medium break-keep text-black">
        {highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

// 서버 렌더링 시 페이지를 나누기 위한 예상 높이(pt)
// 브라우저에서 실제 높이를 다시 재서 페이지를 나누므로 대략적인 값이면 충분함
const CONTENT_WIDTH = 499;

function estimateTextWidth(text: string, fontSize: number): number {
  let em = 0;
  for (const char of text) em += char.charCodeAt(0) >= 0x1100 ? 0.9 : 0.5;
  return em * fontSize;
}

function estimateLines(text: string, fontSize: number, width: number) {
  return Math.max(1, Math.ceil(estimateTextWidth(text, fontSize) / width));
}

export const estimate = {
  header: 64,
  sectionTitle: 12,
  row: 28,
  stackRow(items: string[]): number {
    const width = CONTENT_WIDTH - 100;
    let lines = 1;
    let used = 0;
    for (const item of items) {
      const chip = estimateTextWidth(item, 8) + 20;
      if (used > 0 && used + 6 + chip > width) {
        lines += 1;
        used = chip;
      } else {
        used += (used > 0 ? 6 : 0) + chip;
      }
    }
    return lines * 21.5 + (lines - 1) * 6;
  },
  project(highlights: string[]): number {
    const lines = highlights.reduce(
      (sum, item) => sum + estimateLines(item, 8, CONTENT_WIDTH - 12),
      0,
    );
    return 26 + 6 + lines * 12.8;
  },
};
