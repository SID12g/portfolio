"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();

// 정적 페이지에는 빌드한 해가 남으므로, 해가 바뀌면 브라우저에서 올해로 고쳐 표시
// (빌드한 해를 서버에서 받아 하이드레이션 결과가 어긋나지 않게 함)
export default function CurrentYear({ buildYear }: { buildYear: number }) {
  return useSyncExternalStore(subscribe, getYear, () => buildYear);
}
