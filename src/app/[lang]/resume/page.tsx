import "./resume.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import DocumentToolbar from "@/components/document/DocumentToolbar";
import DocumentZoom from "@/components/document/DocumentZoom";
import { A4_WIDTH, documentZoomScript } from "@/components/document/zoom";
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
import { activities } from "@/data/activities";
import { certifications } from "@/data/certifications";
import { contributions } from "@/data/contributions";
import { education } from "@/data/education";
import { absoluteUrl, profileLinks, siteUrl } from "@/data/links";
import { stacks } from "@/data/stacks";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { formatDate, formatPeriod } from "@/utils/date";
import { pageMetadata } from "@/utils/metadata";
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
  return pageMetadata(lang, "/resume", getDictionary(lang).resume);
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

function buildBlocks(lang: Locale): ResumeBlock[] {
  const dict = getDictionary(lang);

  return [
    {
      key: "header",
      node: <ResumeHeader name={dict.document.name} role={dict.document.role} />,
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

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: documentZoomScript(A4_WIDTH) }} />
      <DocumentZoom width={A4_WIDTH} />
      <DocumentToolbar lang={lang} pdfPath="/resume/pdf" width={A4_WIDTH} />
      <main className="px-4 pt-4 pb-16 print:p-0">
        <ResumeDocument
          blocks={buildBlocks(lang)}
          footerLabel="Sungmin Cho · sid12g.dev"
          footerHref={absoluteUrl(lang, "/")}
        />
      </main>
    </>
  );
}
