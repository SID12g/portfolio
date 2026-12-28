import { chipClass } from "@/components/Chip";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { localizePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

// 이력서·포트폴리오 상단 메뉴 (인쇄할 때는 숨김)
export default function DocumentToolbar({
  lang,
  pdfPath,
  width,
}: {
  lang: Locale;
  pdfPath: string;
  /** 아래 문서와 좌우를 맞추기 위한 문서 폭(px) */
  width: number;
}) {
  const dict = getDictionary(lang).document;

  return (
    <nav className="document-toolbar sticky top-0 z-10 bg-background/85 backdrop-blur-md print:hidden">
      <div
        className="mx-auto flex items-center justify-between gap-4 px-4 py-3"
        // 좌우 여백(px-4 두 개)만큼 더함
        style={{ maxWidth: `calc(${width}px + var(--spacing) * 8)` }}
      >
        {/* 전체 새로고침으로 이동해 문서 전용 인쇄 설정(@page)이 다른 페이지에 남지 않도록 함 */}
        <a
          href={localizePath(lang, "/")}
          className="font-mono text-sm leading-[1.2] font-medium text-secondary transition-colors duration-150 hover:text-primary"
        >
          ← {dict.home}
        </a>
        <div className="flex items-center gap-5">
          <LanguageSwitcher lang={lang} />
          {/* 모바일·인앱 브라우저에서도 저장할 수 있도록 인쇄 대화상자 대신 서버에서 만든 PDF를 엶 */}
          <a
            href={localizePath(lang, pdfPath)}
            target="_blank"
            rel="noopener noreferrer"
            className={`${chipClass} bg-invert-bg text-invert-fg transition-colors duration-150 hover:bg-invert-hover`}
          >
            {dict.print}
          </a>
        </div>
      </div>
    </nav>
  );
}
