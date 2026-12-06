// 화면 폭이 문서 폭(px)보다 좁으면 문서 전체를 축소해서 보여줌 (좌우 여백 16px, 실제 축소는 DocumentPage)
// 인쇄할 때는 축소하지 않음 (globals.css에서 --document-zoom을 1로 고정)
export function applyDocumentZoom(width: number) {
  const root = document.documentElement;
  const zoom = Math.min(1, (root.clientWidth - 32) / width);
  root.style.setProperty("--document-zoom", String(zoom));
}

// 하이드레이션 전에 배율을 정해 첫 화면이 넘쳤다가 줄어드는 일이 없도록 인라인으로 실행
export function documentZoomScript(width: number): string {
  return `(${applyDocumentZoom.toString()})(${width})`;
}

// A4 폭 210mm
export const A4_WIDTH = 793.7;
export const SLIDE_WIDTH = 1280;
