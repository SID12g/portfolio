import type { NextRequest } from "next/server";
import { locales, localizePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { createPdfResponse } from "@/utils/pdf";

// 빌드 시점에는 인쇄할 서버가 없으므로 항상 요청 시점에 생성
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET(
  request: NextRequest,
  ctx: RouteContext<"/[lang]/portfolio/pdf">,
) {
  const lang = (await ctx.params).lang as Locale;
  if (!locales.includes(lang)) {
    return new Response("Not Found", { status: 404 });
  }

  // 쿼리스트링을 바꿔 CDN 캐시를 피하면 매번 Chromium이 실행되므로 쿼리 없는 주소로 보냄
  if (request.nextUrl.search) {
    return new Response(null, {
      status: 308,
      headers: { Location: localizePath(lang, "/portfolio/pdf") },
    });
  }

  return createPdfResponse({
    url: new URL(localizePath(lang, "/portfolio"), request.nextUrl.origin),
    title: getDictionary(lang).portfolio.title,
    fallbackName: "portfolio",
    compressImages: true,
  });
}
