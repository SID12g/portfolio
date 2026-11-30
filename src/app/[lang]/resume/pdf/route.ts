import type { NextRequest } from "next/server";
import puppeteer, { type Browser } from "puppeteer-core";
import { locales, localizePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

// 모바일 브라우저와 카카오톡 같은 인앱 브라우저는 window.print()로 PDF를 저장하지 못하는 경우가 많아
// 서버에서 이력서 페이지를 Chromium으로 인쇄해 PDF 파일로 내려줌 (데스크톱 인쇄 결과와 같고 링크도 유지)
// 빌드 시점에는 인쇄할 서버가 없으므로 항상 요청 시점에 생성하고, 결과는 CDN에 캐시
export const dynamic = "force-dynamic";
export const maxDuration = 60;

async function launchBrowser(): Promise<Browser> {
  // Vercel: 함수에 포함된 서버리스용 Chromium 사용
  if (process.env.VERCEL) {
    const chromium = (await import("@sparticuz/chromium")).default;
    return puppeteer.launch({
      args: await puppeteer.defaultArgs({
        args: chromium.args,
        headless: "shell",
      }),
      executablePath: await chromium.executablePath(),
      headless: "shell",
    });
  }

  // 로컬: 설치된 Chrome 사용
  return puppeteer.launch({ channel: "chrome", headless: true });
}

export async function GET(
  request: NextRequest,
  ctx: RouteContext<"/[lang]/resume/pdf">,
) {
  const lang = (await ctx.params).lang as Locale;
  if (!locales.includes(lang)) {
    return new Response("Not Found", { status: 404 });
  }

  const url = new URL(localizePath(lang, "/resume"), request.nextUrl.origin);
  const browser = await launchBrowser();

  try {
    const page = await browser.newPage();

    // 배포 보호가 켜진 미리보기 배포에서도 이력서 페이지에 접근할 수 있도록 함
    const bypassSecret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
    if (bypassSecret) {
      await page.setExtraHTTPHeaders({
        "x-vercel-protection-bypass": bypassSecret,
      });
    }

    // A4 폭보다 넓게 열어 화면 축소(zoom)가 걸리지 않도록 함
    await page.setViewport({ width: 1024, height: 1400 });
    await page.goto(url.toString(), { waitUntil: "networkidle0" });
    // 폰트 로드 후 다시 나눈 페이지가 화면에 반영될 때까지 기다림
    await page.evaluate(() =>
      document.fonts.ready.then(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          ),
      ),
    );

    const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
    const filename = `${getDictionary(lang).resume.title}.pdf`;

    return new Response(Buffer.from(pdf), {
      headers: {
        "Content-Type": "application/pdf",
        // 인앱 브라우저는 다운로드를 처리하지 못하는 경우가 있어 바로 열고, 저장 시 파일 이름만 지정
        "Content-Disposition": `inline; filename="resume.pdf"; filename*=UTF-8''${encodeURIComponent(filename)}`,
        // 두 번째 요청부터는 CDN 캐시로 바로 응답 (새로 배포하면 Vercel이 캐시를 비움)
        "Cache-Control":
          "public, max-age=0, s-maxage=31536000, stale-while-revalidate=86400",
      },
    });
  } finally {
    await browser.close();
  }
}
