import "./resume.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { chipClass } from "@/components/Chip";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ResumeDocument, {
  type ResumeBlock,
} from "@/components/resume/ResumeDocument";
import {
  ResumeHeader,
  ResumeProject,
  ResumeRow,
  ResumeSectionTitle,
  ResumeStackRow,
  estimate,
} from "@/components/resume/ResumeBlocks";
import { resumeZoomScript } from "@/components/resume/zoom";
import { activities } from "@/data/activities";
import { certifications } from "@/data/certifications";
import { contributions } from "@/data/contributions";
import { education } from "@/data/education";
import { profileLinks, siteUrl } from "@/data/links";
import { stacks } from "@/data/stacks";
import { localizePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { formatDate, formatPeriod } from "@/utils/date";
import { getProjects } from "@/utils/projects";

// Figma 디자인 기준 간격(pt)
const SECTION_GAP = 28;
const ITEM_GAP = 16;
const PROJECT_GAP = 20;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  return { title: getDictionary(lang).resume.title };
}

function section(
  key: string,
  title: string,
  items: { key: string; node: ReactNode; estimate: number }[],
  itemGap = ITEM_GAP,
): ResumeBlock[] {
  return [
    {
      key: `${key}-title`,
      node: <ResumeSectionTitle>{title}</ResumeSectionTitle>,
      gap: SECTION_GAP,
      estimate: estimate.sectionTitle,
      keepWithNext: true,
    },
    // 제목 바로 아래 첫 항목은 ITEM_GAP, 그다음부터는 섹션별 간격
    ...items.map((item, i) => ({
      ...item,
      key: `${key}-${item.key}`,
      gap: i === 0 ? ITEM_GAP : itemGap,
    })),
  ];
}

// PDF에서도 링크가 동작하도록 사이트 내부 링크도 절대 경로로 만듦
function absoluteUrl(lang: Locale, path: string): string {
  return `${siteUrl}${localizePath(lang, path)}`;
}

function buildBlocks(lang: Locale): ResumeBlock[] {
  const dict = getDictionary(lang);

  return [
    {
      key: "header",
      node: <ResumeHeader name={dict.resume.name} role={dict.resume.role} />,
      gap: 0,
      estimate: estimate.header,
    },
    ...section(
      "education",
      dict.sections.education,
      education.map((item) => ({
        key: item.school.en,
        estimate: estimate.row,
        node: (
          <ResumeRow
            title={item.school[lang]}
            titleHref={item.href}
            subtitle={item.major[lang]}
            trailing={formatPeriod(
              item.start,
              item.end,
              dict.education.current,
              lang,
            )}
          />
        ),
      })),
    ),
    ...section(
      "activities",
      dict.sections.activities,
      activities.map((item) => ({
        key: item.organization.en,
        estimate: estimate.row,
        node: (
          <ResumeRow
            title={item.organization[lang]}
            titleHref={item.href}
            subtitle={item.role[lang]}
            trailing={formatPeriod(
              item.start,
              item.end,
              dict.activities.current,
              lang,
            )}
          />
        ),
      })),
    ),
    ...section(
      "certifications",
      dict.sections.certifications,
      certifications.map((item) => ({
        key: item.name.en,
        estimate: estimate.row,
        node: (
          <ResumeRow
            title={item.name[lang]}
            subtitle={item.issuer[lang]}
            subtitleHref={item.href}
            trailing={formatDate(item.date, lang)}
          />
        ),
      })),
    ),
    ...section(
      "stack",
      dict.sections.stack,
      stacks.map((category) => ({
        key: category.label,
        estimate: estimate.stackRow(category.items),
        node: <ResumeStackRow label={category.label} items={category.items} />,
      })),
    ),
    ...section(
      "contributions",
      dict.sections.contributions,
      [...contributions]
        .sort((a, b) => b.date.localeCompare(a.date))
        .map((item) => ({
          key: item.href,
          estimate: estimate.row,
          node: (
            <ResumeRow
              title={item.repository}
              subtitle={item.title}
              subtitleHref={item.href}
              trailing={formatDate(item.date, lang)}
            />
          ),
        })),
    ),
    ...section(
      "links",
      dict.sections.links,
      profileLinks.map((link) => ({
        key: link.label,
        estimate: estimate.row,
        node: (
          <ResumeRow
            title={link.label}
            subtitle={link.text}
            subtitleHref={
              link.href === siteUrl ? absoluteUrl(lang, "/") : link.href
            }
          />
        ),
      })),
    ),
    // projects/{lang}/*.mdx를 order 내림차순으로 모두 표시 (frontmatter의 highlights, 없으면 description)
    ...section(
      "projects",
      dict.sections.projects,
      getProjects(lang).map(({ slug, meta }) => {
        const highlights = meta.highlights ?? [meta.description];
        return {
          key: slug,
          estimate: estimate.project(highlights),
          node: (
            <ResumeProject
              title={meta.title}
              href={absoluteUrl(lang, `/projects/${slug}`)}
              stacks={meta.stacks}
              highlights={highlights}
            />
          ),
        };
      }),
      PROJECT_GAP,
    ),
  ];
}

export default async function Resume({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = (await params).lang as Locale;
  const dict = getDictionary(lang);

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: resumeZoomScript }} />
      <nav className="sticky top-0 z-10 bg-background/85 backdrop-blur-md print:hidden">
        <div className="mx-auto flex max-w-[calc(793.7px+32px)] items-center justify-between gap-4 px-4 py-3">
          {/* 전체 새로고침으로 이동해 이력서 전용 인쇄 설정(@page)이 다른 페이지에 남지 않도록 함 */}
          <a
            href={localizePath(lang, "/")}
            className="font-mono text-sm leading-[1.2] font-medium text-secondary transition-colors duration-150 hover:text-primary"
          >
            ← {dict.resume.home}
          </a>
          <div className="flex items-center gap-5">
            <LanguageSwitcher lang={lang} />
            {/* 모바일·인앱 브라우저에서도 저장할 수 있도록 인쇄 대화상자 대신 서버에서 만든 PDF를 엶 */}
            <a
              href={localizePath(lang, "/resume/pdf")}
              target="_blank"
              rel="noopener noreferrer"
              className={`${chipClass} bg-invert-bg text-invert-fg transition-colors duration-150 hover:bg-invert-hover`}
            >
              {dict.resume.print}
            </a>
          </div>
        </div>
      </nav>
      <main className="px-4 pt-4 pb-16 print:p-0">
        <ResumeDocument
          blocks={buildBlocks(lang)}
          footerLabel="Sungmin Cho - sid12g.dev"
          footerHref={absoluteUrl(lang, "/")}
        />
      </main>
    </>
  );
}

