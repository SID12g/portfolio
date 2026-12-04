"use client";

import { useEffect } from "react";
import { applyDocumentZoom } from "@/components/document/zoom";

// 첫 배율은 페이지의 인라인 스크립트에서 정하고, 이후 창 크기가 바뀌면 다시 계산
export default function DocumentZoom({ width }: { width: number }) {
  useEffect(() => {
    const update = () => applyDocumentZoom(width);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [width]);

  return null;
}
