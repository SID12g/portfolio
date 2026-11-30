"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { applyResumeZoom } from "@/components/resume/zoom";

export interface ResumeBlock {
  key: string;
  node: ReactNode;
  /** 같은 페이지에서 앞 블록과의 간격(pt). 페이지의 첫 블록이면 적용하지 않음 */
  gap: number;
  /** 서버 렌더링 시 사용할 예상 높이(pt) */
  estimate: number;
  /** 섹션 제목처럼 다음 블록과 같은 페이지에 있어야 하는 블록 */
  keepWithNext?: boolean;
}

// A4 297mm를 pt로 환산한 값 (화면 배율과 관계없이 측정값을 pt로 바꾸는 기준)
const PAGE_HEIGHT_PT = 841.89;
// 본문은 위에서 48pt부터 시작하고, 푸터 구분선(787pt)과 최소 48pt 떨어지도록 함
const CONTENT_MAX_HEIGHT_PT = 787 - 48 - 48;

function paginate(blocks: ResumeBlock[], heights: number[]): number[][] {
  const pages: number[][] = [];
  let page: number[] = [];
  let used = 0;

  blocks.forEach((block, i) => {
    const gap = page.length > 0 ? block.gap : 0;
    let needed = gap + heights[i];

    const next = blocks[i + 1];
    if (block.keepWithNext && next) needed += next.gap + heights[i + 1];

    if (page.length > 0 && used + needed > CONTENT_MAX_HEIGHT_PT) {
      pages.push(page);
      page = [i];
      used = heights[i];
      return;
    }

    page.push(i);
    used += gap + heights[i];
  });

  if (page.length > 0) pages.push(page);
  return pages;
}

function isSameLayout(a: number[][], b: number[][]): boolean {
  return (
    a.length === b.length &&
    a.every((page, i) => page.join() === b[i].join())
  );
}

export default function ResumeDocument({
  blocks,
  footerLabel,
  footerHref,
}: {
  blocks: ResumeBlock[];
  footerLabel: string;
  footerHref: string;
}) {
  const [pages, setPages] = useState(() =>
    paginate(
      blocks,
      blocks.map((block) => block.estimate),
    ),
  );
  const pageRef = useRef<HTMLElement>(null);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);

  // 실제 렌더링된 높이로 다시 나눔 (폰트가 늦게 로드되면 한 번 더)
  useLayoutEffect(() => {
    let active = true;

    const measure = () => {
      const page = pageRef.current;
      if (!active || !page) return;

      // 화면에 맞춰 축소(zoom)되어 있어도 같은 비율로 줄어들므로 페이지 높이를 기준으로 pt 환산
      const ptPerPx = PAGE_HEIGHT_PT / page.getBoundingClientRect().height;
      const heights = blocks.map(
        (_, i) =>
          (blockRefs.current[i]?.getBoundingClientRect().height ?? 0) *
          ptPerPx,
      );
      const next = paginate(blocks, heights);
      setPages((prev) => (isSameLayout(prev, next) ? prev : next));
    };

    measure();
    document.fonts.ready.then(measure);
    return () => {
      active = false;
    };
  }, [blocks]);

  // 첫 배율은 page.tsx의 인라인 스크립트에서 정하고, 이후 창 크기가 바뀌면 다시 계산
  useEffect(() => {
    applyResumeZoom();
    window.addEventListener("resize", applyResumeZoom);
    return () => window.removeEventListener("resize", applyResumeZoom);
  }, []);

  return (
    <div className="flex flex-col items-center gap-6 [zoom:var(--resume-zoom,1)] print:block print:[zoom:1]">
      {pages.map((indices, pageIndex) => (
        <article
          key={pageIndex}
          ref={pageIndex === 0 ? pageRef : undefined}
          className="relative h-[297mm] w-[210mm] shrink-0 overflow-hidden bg-white text-black shadow-[0_0_0_1px_rgb(0_0_0/0.04),0_8px_24px_rgb(0_0_0/0.06)] [print-color-adjust:exact] print:break-after-page print:shadow-none print:last:break-after-auto"
        >
          <div className="absolute top-[48pt] left-[48pt] flex w-[499pt] flex-col">
            {indices.map((i, position) => (
              <div
                key={blocks[i].key}
                ref={(el) => {
                  blockRefs.current[i] = el;
                }}
                style={{ marginTop: position === 0 ? 0 : `${blocks[i].gap}pt` }}
              >
                {blocks[i].node}
              </div>
            ))}
          </div>

          <footer className="absolute top-[787pt] left-[48pt] flex w-[499pt] flex-col gap-[6pt]">
            {/* 섹션 제목 옆 구분선과 같은 이유로 1px로 고정 (ResumeSectionTitle 참고) */}
            <span aria-hidden="true" className="h-px bg-[#d3d3d3]" />
            <div className="flex items-center justify-between text-[8pt] leading-none tracking-[-0.08pt] whitespace-nowrap text-[#666]">
              <a
                href={footerHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium underline-offset-2 hover:underline"
              >
                {footerLabel}
              </a>
              <p className="font-semibold">
                {pageIndex + 1}/{pages.length}
              </p>
            </div>
          </footer>
        </article>
      ))}
    </div>
  );
}
