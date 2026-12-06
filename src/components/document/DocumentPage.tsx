import type { ReactNode } from "react";

// 문서 한 쪽(슬라이드·A4)을 화면 폭에 맞춰 축소해서 보여주는 자리
// CSS zoom은 Safari(WebKit)에서 rem 단위 gap을 축소하지 않아 iOS에서는 간격만 원래 크기로 남아 내용이 넘침
// 그래서 레이아웃은 원래 크기 그대로 두고 transform으로 그림만 줄인 뒤, 바깥 상자를 줄어든 크기로 잡아 자리를 맞춤
// 인쇄할 때는 --document-zoom이 1이 되어(globals.css) 원래 크기로 한 쪽씩 나뉨
export default function DocumentPage({
  width,
  height,
  children,
}: {
  /** 한 쪽의 원래 폭 (CSS 길이, 예: 1280px, 210mm) */
  width: string;
  /** 한 쪽의 원래 높이 */
  height: string;
  children: ReactNode;
}) {
  return (
    <div
      className="shrink-0 print:break-after-page print:last:break-after-auto"
      style={{
        width: `calc(${width} * var(--document-zoom, 1))`,
        height: `calc(${height} * var(--document-zoom, 1))`,
      }}
    >
      <div className="w-max origin-top-left [scale:var(--document-zoom,1)] print:[scale:none]">
        {children}
      </div>
    </div>
  );
}
