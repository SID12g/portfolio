import type { ReactNode } from "react";

// 넓은 화면과 PDF에서는 1280×720 슬라이드, 좁은 화면에서는 세로로 이어지는 글로 보여줌
// 위쪽 머리글 없이 아래쪽에만 문서 이름·현재 위치와 쪽 번호를 두고, 그 위 선의 진한 부분으로 진행 정도를 보여줌
export default function Slide({
  id,
  label,
  section,
  page,
  total,
  bare = false,
  children,
}: {
  id?: string;
  /** 아래쪽에 표시할 문서 이름 */
  label: string;
  /** 문서 이름 옆에 표시할 현재 위치 (예: 프로젝트 01) */
  section?: string;
  page: number;
  total: number;
  /** 표지처럼 아래쪽 정보 없이 슬라이드 전체를 쓰는 경우 */
  bare?: boolean;
  children: ReactNode;
}) {
  return (
    <article
      id={id}
      className="flex w-full flex-col rounded-xl bg-background px-5 py-8 text-primary shadow-[0_0_0_1px_var(--color-line)] [print-color-adjust:exact] slide:h-[720px] slide:w-[1280px] slide:shrink-0 slide:overflow-hidden slide:px-[72px] slide:py-0 print:break-after-page print:rounded-none print:shadow-none print:last:break-after-auto"
    >
      <div
        className={`flex min-h-0 flex-1 flex-col slide:pt-14 ${bare ? "slide:pb-14" : "slide:pb-7"}`}
      >
        {children}
      </div>
      {!bare && (
        <footer className="hidden h-16 shrink-0 flex-col slide:flex">
          <div aria-hidden="true" className="relative h-px bg-line">
            <span
              className="absolute top-[-0.5px] left-0 h-[2px] bg-primary"
              style={{ width: `${(page / total) * 100}%` }}
            />
          </div>
          <div className="flex flex-1 items-center justify-between pb-1 text-[13px] leading-none text-secondary">
            <p className="flex items-center gap-2.5">
              {label}
              {section && (
                <>
                  <span aria-hidden="true" className="h-2.5 w-px bg-tertiary/60" />
                  <span className="font-medium text-primary">{section}</span>
                </>
              )}
            </p>
            <p className="tabular-nums">
              <span className="font-medium text-primary">{page}</span> / {total}
            </p>
          </div>
        </footer>
      )}
    </article>
  );
}

// 왼쪽에 정보, 오른쪽에 내용을 두는 기본 배치
// 좁은 화면에서는 aside를 풀어(contents) 안의 항목을 내용 뒤로 보낼 수 있게 함 (order-1)
export function SplitLayout({
  aside,
  className = "flex-1",
  children,
}: {
  aside: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`flex min-h-0 flex-col gap-10 slide:flex-row slide:gap-12 ${className}`}
    >
      <aside className="contents slide:flex slide:w-[304px] slide:shrink-0 slide:flex-col slide:gap-6">
        {aside}
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
    </div>
  );
}

export interface DetailItem {
  label: string;
  value: ReactNode;
  /** stacked에서 두 칸 중 한 칸만 차지 (팀·연도처럼 짧은 값) */
  half?: boolean;
}

// 기본: 이름과 내용을 한 줄에 나란히 (정보 목록)
// stacked: 이름 아래에 내용을 두고, 짧은 값은 두 개씩 나란히 (프로젝트 개요)
export function DetailList({
  items,
  stacked = false,
  className = stacked
    ? "grid grid-cols-2 gap-x-6 gap-y-6"
    : "flex flex-col gap-3.5",
}: {
  items: DetailItem[];
  stacked?: boolean;
  className?: string;
}) {
  return (
    <dl className={`text-sm leading-[1.4] break-keep ${className}`}>
      {items.map(({ label, value, half }) =>
        stacked ? (
          <div
            key={label}
            className={`flex min-w-0 flex-col gap-2 ${half ? "" : "col-span-2"}`}
          >
            <dt className="text-[13px] leading-none text-secondary">{label}</dt>
            <dd className="text-[15px] leading-[1.45] font-medium text-primary">
              {value}
            </dd>
          </div>
        ) : (
          <div key={label} className="flex items-baseline gap-3">
            <dt className="w-[60px] shrink-0 whitespace-nowrap text-secondary">
              {label}
            </dt>
            <dd className="min-w-0 flex-1 font-medium text-primary">{value}</dd>
          </div>
        ),
      )}
    </dl>
  );
}

export function DetailLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  const external = href.startsWith("http");

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="whitespace-nowrap underline decoration-line decoration-1 underline-offset-4 transition-colors duration-150 hover:decoration-current"
    >
      {children}
    </a>
  );
}
