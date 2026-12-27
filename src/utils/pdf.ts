import puppeteer, { type Browser } from "puppeteer-core";

// 모바일 브라우저와 카카오톡 같은 인앱 브라우저는 window.print()로 PDF를 저장하지 못하는 경우가 많아
// 서버에서 문서 페이지를 Chromium으로 인쇄해 PDF 파일로 내려줌 (데스크톱 인쇄 결과와 같고 링크도 유지)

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

// Chromium은 JPEG만 그대로 PDF에 넣고 WebP·PNG는 압축이 덜 된 형태로 넣어 파일이 커지므로 JPEG로 바꿈
// 브라우저 안에서 실행되는 함수라 바깥의 값을 참조할 수 없음
async function convertImagesToJpeg() {
  await Promise.all(
    Array.from(document.images, async (img) => {
      await img.decode();
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const context = canvas.getContext("2d");
      if (!context) return;

      // JPEG에는 투명도가 없으므로 문서 배경과 같은 색을 깔아줌
      context.fillStyle = "#f7f7f7";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(img, 0, 0, canvas.width, canvas.height);

      img.removeAttribute("srcset");
      img.src = canvas.toDataURL("image/jpeg", 0.75);
      await img.decode();
    }),
  );
}

export async function createPdfResponse({
  url,
  title,
  fallbackName,
  compressImages = false,
}: {
  /** PDF로 인쇄할 페이지 주소 */
  url: URL;
  /** 저장할 때의 파일 이름 (확장자 제외) */
  title: string;
  /** UTF-8 파일 이름을 지원하지 않는 환경에서 쓸 영문 파일 이름 (확장자 제외) */
  fallbackName: string;
  /** 이미지가 많은 문서의 파일 크기를 줄임 (Vercel 함수의 응답은 최대 4.5MB) */
  compressImages?: boolean;
}): Promise<Response> {
  const browser = await launchBrowser();

  try {
    const page = await browser.newPage();

    // 배포 보호가 켜진 미리보기 배포에서도 문서 페이지에 접근할 수 있도록 함
    const bypassSecret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
    if (bypassSecret) {
      await page.setExtraHTTPHeaders({
        "x-vercel-protection-bypass": bypassSecret,
      });
    }

    // 문서 폭보다 넓게 열어 화면 축소(zoom)가 걸리지 않도록 함
    await page.setViewport({ width: 1440, height: 1400 });
    const response = await page.goto(url.toString(), {
      waitUntil: "domcontentloaded",
    });
    // 오류 페이지가 PDF로 만들어져 CDN에 오래 캐시되지 않도록 함
    // (404 페이지는 잠시 뒤 홈으로 이동하므로 다른 요청을 기다리기 전에 확인)
    if (!response?.ok()) {
      console.error(`PDF 원본 페이지 응답 오류: ${response?.status()} ${url}`);
      return new Response("Failed to generate PDF", {
        status: 502,
        headers: { "Cache-Control": "no-store" },
      });
    }
    await page.waitForNetworkIdle();
    // 폰트 로드 후 다시 나눈 페이지가 화면에 반영될 때까지 기다림
    await page.evaluate(() =>
      document.fonts.ready.then(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          ),
      ),
    );

    if (compressImages) await page.evaluate(convertImagesToJpeg);

    const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });

    return new Response(Buffer.from(pdf), {
      headers: {
        "Content-Type": "application/pdf",
        // 인앱 브라우저는 다운로드를 처리하지 못하는 경우가 있어 바로 열고, 저장 시 파일 이름만 지정
        "Content-Disposition": `inline; filename="${fallbackName}.pdf"; filename*=UTF-8''${encodeURIComponent(`${title}.pdf`)}`,
        // 두 번째 요청부터는 CDN 캐시로 바로 응답 (새로 배포하면 Vercel이 캐시를 비움)
        "Cache-Control":
          "public, max-age=0, s-maxage=31536000, stale-while-revalidate=86400",
      },
    });
  } finally {
    await browser.close();
  }
}
