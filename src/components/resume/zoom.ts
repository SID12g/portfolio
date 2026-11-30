// 화면 폭이 A4(210mm = 793.7px)보다 좁으면 이력서 페이지 전체를 축소해서 보여줌 (좌우 여백 16px)
// 인쇄할 때는 축소하지 않음 (ResumeDocument의 print:[zoom:1])
export function applyResumeZoom() {
  const root = document.documentElement;
  const zoom = Math.min(1, (root.clientWidth - 32) / 793.7);
  root.style.setProperty("--resume-zoom", String(zoom));
}

// 하이드레이션 전에 배율을 정해 모바일에서 첫 화면이 넘쳤다가 줄어드는 일이 없도록 인라인으로 실행
export const resumeZoomScript = `(${applyResumeZoom.toString()})()`;
