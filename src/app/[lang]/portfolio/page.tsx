import "./portfolio.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import DocumentToolbar from "@/components/document/DocumentToolbar";
import DocumentZoom from "@/components/document/DocumentZoom";
import { SLIDE_WIDTH, documentZoomScript } from "@/components/document/zoom";
import Slide from "@/components/portfolio/Slide";
import {
  BackgroundSlide,
  ClosingSlide,
  ContentsSlide,
  CoverSlide,
  OtherProjectsSlide,
  ProfileSlide,
  ProjectOverviewSlide,
  ProjectProblemSlide,
  ProjectResultSlide,
  formatIndex,
} from "@/components/portfolio/slides";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/utils/metadata";
import { getProjects } from "@/utils/projects";

const OTHERS_PER_SLIDE = 3;

interface SlideItem {
  key: string;
  node: ReactNode;
  /** 프로젝트 모음에서 이 슬라이드로 이동할 때 쓰는 앵커 */
  anchor?: string;
  /** 아래쪽 문서 이름 옆에 표시할 현재 위치 */
  section?: string;
  /** 아래쪽 문서 정보 없이 슬라이드 전체를 씀 (표지) */
  bare?: boolean;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  return pageMetadata(lang, "/portfolio", getDictionary(lang).portfolio);
}

function buildSlides(lang: Locale): SlideItem[] {
  const labels = getDictionary(lang).portfolio;
  const projects = getProjects(lang);
  // frontmatter에 portfolio가 있으면 세 쪽씩 크게, 없으면 뒤에 세 개씩 모아서 표시
  const featured = projects.flatMap((project) =>
    project.meta.portfolio
      ? [
          {
            project,
            portfolio: project.meta.portfolio,
            anchor: `project-${project.slug}`,
          },
        ]
      : [],
  );
  const others = projects.filter(({ meta }) => !meta.portfolio);

  const intro: SlideItem[] = [
    { key: "cover", bare: true, node: <CoverSlide lang={lang} /> },
    {
      key: "profile",
      section: labels.about,
      node: <ProfileSlide lang={lang} />,
    },
    {
      key: "background",
      section: labels.background,
      node: <BackgroundSlide lang={lang} />,
    },
  ];

  const body: SlideItem[] = featured.flatMap(
    ({ project, portfolio, anchor }, i) => [
      {
        key: anchor,
        anchor,
        section: `${labels.project} ${formatIndex(i + 1)}`,
        node: (
          <ProjectOverviewSlide
            lang={lang}
            project={project}
            portfolio={portfolio}
          />
        ),
      },
      {
        key: `${anchor}-problem`,
        section: `${labels.project} ${formatIndex(i + 1)}`,
        node: (
          <ProjectProblemSlide
            lang={lang}
            project={project}
            portfolio={portfolio}
          />
        ),
      },
      {
        key: `${anchor}-result`,
        section: `${labels.project} ${formatIndex(i + 1)}`,
        node: (
          <ProjectResultSlide
            lang={lang}
            project={project}
            portfolio={portfolio}
          />
        ),
      },
    ],
  );
  for (let i = 0; i < others.length; i += OTHERS_PER_SLIDE) {
    body.push({
      key: `others-${i}`,
      anchor: i === 0 ? "other-projects" : undefined,
      section: labels.otherProjects,
      node: (
        <OtherProjectsSlide
          lang={lang}
          title={labels.otherProjects}
          projects={others.slice(i, i + OTHERS_PER_SLIDE)}
        />
      ),
    });
  }

  // 소개 슬라이드와 프로젝트 모음 슬라이드 다음부터 body가 시작됨
  const pageOf = (anchor: string) =>
    intro.length + 2 + body.findIndex((slide) => slide.anchor === anchor);

  return [
    ...intro,
    {
      key: "contents",
      section: labels.contents,
      node: (
        <ContentsSlide
          title={labels.projects}
          items={featured.map(({ project, anchor }) => ({
            anchor,
            project,
            page: pageOf(anchor),
          }))}
          other={
            others.length > 0
              ? {
                  title: labels.otherProjects,
                  anchor: "other-projects",
                  page: pageOf("other-projects"),
                  projects: others,
                }
              : undefined
          }
        />
      ),
    },
    ...body,
    {
      key: "closing",
      section: labels.contact,
      node: <ClosingSlide lang={lang} />,
    },
  ];
}

export default async function Portfolio({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = (await params).lang as Locale;
  const labels = getDictionary(lang).portfolio;
  const slides = buildSlides(lang);

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: documentZoomScript(SLIDE_WIDTH) }}
      />
      <DocumentZoom width={SLIDE_WIDTH} />
      <DocumentToolbar
        lang={lang}
        pdfPath="/portfolio/pdf"
        width={SLIDE_WIDTH}
      />
      <main className="px-4 pt-4 pb-16 print:p-0">
        <div className="theme-light flex flex-col items-center gap-6 slide:[zoom:var(--document-zoom,1)] print:block print:[zoom:1]">
          {slides.map(({ key, anchor, section, bare, node }, i) => (
            <Slide
              key={key}
              id={anchor}
              label={labels.title}
              section={section}
              page={i + 1}
              total={slides.length}
              bare={bare}
            >
              {node}
            </Slide>
          ))}
        </div>
      </main>
    </>
  );
}
