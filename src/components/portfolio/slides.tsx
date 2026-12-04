import Image from "next/image";
import type { ReactNode } from "react";
import Chip from "@/components/Chip";
import Section from "@/components/Section";
import {
  DetailLink,
  DetailList,
  SplitLayout,
} from "@/components/portfolio/Slide";
import Activities from "@/components/section/Activities";
import Certifications from "@/components/section/Certifications";
import Contributions from "@/components/section/Contributions";
import Education from "@/components/section/Education";
import { Segment } from "@/components/section/Intro";
import Stacks from "@/components/section/Stacks";
import { absoluteUrl } from "@/data/links";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import type { Project, ProjectPortfolio } from "@/utils/projects";

// 색·글꼴·칩·목록은 사이트(sid12g.dev)의 컴포넌트를 그대로 사용
// 화면 밖 이미지도 PDF에 나오도록 모든 이미지에 지연 로딩을 쓰지 않음 (loading="eager")

const imageClass = "bg-surface object-cover";
const titleClass =
  "text-[24px] leading-[1.3] font-semibold tracking-[-0.02em] text-primary slide:text-[28px]";
// 흰 바탕 로고도 종이 배경과 구분되도록 테두리를 안쪽에 그림
const logoClass = "shrink-0 object-cover shadow-[0_0_0_1px_var(--color-line)]";

function InfoSection({
  lang,
  className,
}: {
  lang: Locale;
  className?: string;
}) {
  return (
    <Section title={getDictionary(lang).portfolio.info}>
      <DetailList
        className={className}
        items={[
          { label: "Site", href: absoluteUrl(lang, "/") },
          { label: "Blog", href: "https://blog.sid12g.dev" },
          { label: "Email", href: "mailto:i@sid12g.dev" },
          { label: "GitHub", href: "https://github.com/SID12g" },
          { label: "LinkedIn", href: "https://linkedin.com/in/sid12g" },
          { label: "Resume", href: absoluteUrl(lang, "/resume") },
        ].map(({ label, href }) => ({
          label,
          value: <DetailLink href={href}>{shortUrl(href)}</DetailLink>,
        }))}
      />
    </Section>
  );
}

function shortUrl(href: string): string {
  return href.replace(/^(https?:\/\/(www\.)?|mailto:)/, "").replace(/\/$/, "");
}

function splitStacks(value: string): string[] {
  return value.split(",").map((stack) => stack.trim());
}

// 목차·프로젝트·단계 번호를 두 자리로 맞춰 표시 (01, 02, …)
export function formatIndex(index: number): string {
  return String(index).padStart(2, "0");
}

// 번호는 사이트의 고정폭 글꼴로 써서 글자와 구분되게 함
const indexClass =
  "font-mono text-xs leading-none font-medium tracking-[0.04em] text-tertiary tabular-nums";

// 표지: 문서 이름과 연도, 인사말만 크게
export function CoverSlide({ lang }: { lang: Locale }) {
  const labels = getDictionary(lang).portfolio;

  return (
    <div className="flex flex-1 flex-col gap-14 slide:gap-0">
      <p className="flex items-baseline justify-between gap-6 text-[13px] leading-none font-medium text-secondary">
        {labels.title}
        <span className="tabular-nums">{new Date().getFullYear()}</span>
      </p>
      <h1 className="text-[32px] leading-[1.35] font-semibold tracking-[-0.03em] break-keep slide:mt-auto slide:text-[64px] slide:leading-[1.28] slide:tracking-[-0.035em]">
        {labels.greeting.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h1>
    </div>
  );
}

export function ProfileSlide({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);

  return (
    <SplitLayout
      aside={
        <>
          <div className="flex flex-col gap-6">
            <Image
              src="/images/profile.png"
              alt=""
              width={800}
              height={800}
              sizes="384px"
              loading="eager"
              className="size-[120px] rounded-full object-cover"
            />
            <div className="flex flex-col gap-2.5">
              <h2 className={titleClass}>{dict.document.name}</h2>
              <p className="text-[15px] leading-[1.3] font-medium text-secondary">
                {dict.document.role}
              </p>
            </div>
          </div>
          <div className="order-1 slide:mt-auto">
            <InfoSection lang={lang} />
          </div>
        </>
      }
    >
      <Section title={dict.sections.intro}>
        <div className="flex flex-col gap-[14px] text-[15px] leading-[1.7] break-keep text-secondary slide:gap-4 slide:text-[16px] slide:leading-[1.75]">
          {dict.intro.paragraphs.map((segments, i) => (
            <p key={i}>
              {segments.map((segment, j) => (
                <Segment key={j} segment={segment} />
              ))}
            </p>
          ))}
        </div>
      </Section>
    </SplitLayout>
  );
}

export function BackgroundSlide({ lang }: { lang: Locale }) {
  return (
    <div className="grid flex-1 content-start gap-x-16 gap-y-10 slide:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-10 slide:gap-7">
        <Education lang={lang} />
        <Activities lang={lang} />
        <Certifications lang={lang} />
      </div>
      <div className="flex min-w-0 flex-col gap-10 slide:gap-7">
        <Stacks lang={lang} />
        <Contributions lang={lang} />
      </div>
    </div>
  );
}

export interface ContentsItem {
  anchor: string;
  page: number;
  project: Project;
}

// 목차 칸: 썸네일(또는 대신 넣은 내용) 아래에 번호, 제목, 쪽 번호
function ContentsTile({
  href,
  index,
  title,
  page,
  children,
}: {
  href: string;
  index: number;
  title: string;
  page: number;
  children: ReactNode;
}) {
  return (
    <li>
      <a
        href={href}
        data-cursor="lift"
        // 떠오를 때 카드 배경이 생기도록 여백을 주고, 음수 margin으로 그리드 위치는 유지
        className="-m-2 flex flex-col gap-3 rounded-xl p-2 [--lift-scale:1.02] hover:bg-elevated"
      >
        {children}
        <p className="flex items-baseline gap-2.5 text-sm leading-[1.4] font-semibold break-keep">
          <span className={`${indexClass} shrink-0`}>{formatIndex(index)}</span>
          <span className="min-w-0 flex-1">{title}</span>
          <span className="hidden shrink-0 text-[13px] font-medium text-tertiary tabular-nums slide:inline">
            {page}
          </span>
        </p>
      </a>
    </li>
  );
}

export function ContentsSlide({
  title,
  items,
  other,
}: {
  title: string;
  items: ContentsItem[];
  other?: { title: string; anchor: string; page: number; projects: Project[] };
}) {
  return (
    <div className="flex flex-1 flex-col gap-8 slide:gap-11">
      <h2 className={titleClass}>{title}</h2>
      <ul className="grid gap-x-6 gap-y-7 sm:grid-cols-2 slide:grid-cols-4 slide:gap-y-11">
        {items.map(({ anchor, page, project: { meta } }, i) => (
          <ContentsTile
            key={anchor}
            href={`#${anchor}`}
            index={i + 1}
            title={meta.title}
            page={page}
          >
            <Image
              src={meta.image}
              alt=""
              width={640}
              height={360}
              sizes="640px"
              loading="eager"
              className={`${imageClass} aspect-video w-full rounded-lg`}
            />
          </ContentsTile>
        ))}
        {/* 그 외 프로젝트는 썸네일 대신 아이콘을 모아 한 칸으로 */}
        {other && (
          <ContentsTile
            href={`#${other.anchor}`}
            index={items.length + 1}
            title={other.title}
            page={other.page}
          >
            <div className="grid aspect-video w-full place-content-center rounded-lg bg-surface">
              <ul className="grid grid-cols-4 gap-2.5">
                {other.projects.map(({ slug, meta }) => (
                  <li key={slug}>
                    <Image
                      src={meta.logo}
                      alt=""
                      width={256}
                      height={256}
                      sizes="80px"
                      loading="eager"
                      className={`${logoClass} size-10 rounded-[22%]`}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </ContentsTile>
        )}
      </ul>
    </div>
  );
}

export function ProjectOverviewSlide({
  lang,
  project: { slug, meta },
  portfolio,
}: {
  lang: Locale;
  project: Project;
  portfolio: ProjectPortfolio;
}) {
  const dict = getDictionary(lang).projectsPage;
  const labels = getDictionary(lang).portfolio;
  const links = [
    ...portfolio.links,
    { label: labels.details, href: absoluteUrl(lang, `/projects/${slug}`) },
  ];

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-8">
      <div className="flex items-center gap-5">
        <Image
          src={meta.logo}
          alt=""
          width={256}
          height={256}
          sizes="128px"
          loading="eager"
          className={`${logoClass} size-14 rounded-[22%]`}
        />
        <div className="flex min-w-0 flex-col gap-1.5 break-keep">
          <h2 className="text-[26px] leading-[1.2] font-semibold tracking-[-0.025em] slide:text-[32px]">
            {meta.title}
          </h2>
          <p className="text-[15px] leading-[1.4] text-secondary">
            {meta.description}
          </p>
        </div>
      </div>
      {/* 정보는 이미지 위쪽 끝에 맞추고, 남는 아래쪽은 여백으로 둠 */}
      <SplitLayout
        className=""
        aside={
          <div className="order-1">
            <DetailList
              stacked
              items={[
                { label: labels.role, value: portfolio.role },
                { label: dict.team, value: meta.team, half: true },
                { label: dict.year, value: meta.date, half: true },
                {
                  label: dict.link,
                  value: (
                    <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
                      {links.map(({ label, href }) => (
                        <li key={label}>
                          <DetailLink href={href}>{label}</DetailLink>
                        </li>
                      ))}
                    </ul>
                  ),
                },
                {
                  label: dict.stack,
                  value: (
                    <ul className="flex flex-wrap gap-1.5">
                      {splitStacks(meta.stacks).map((stack) => (
                        <li key={stack} className="flex">
                          <Chip>{stack}</Chip>
                        </li>
                      ))}
                    </ul>
                  ),
                },
              ]}
            />
          </div>
        }
      >
        <div className="flex flex-wrap gap-3 slide:flex-nowrap">
          {portfolio.images ? (
            portfolio.images.map(({ src, ratio }) => (
              // 실제 비율대로 너비를 나눠 가져 높이가 모두 같아짐
              <div
                key={src}
                className="min-w-[40%] slide:min-w-0"
                style={{ flex: `${ratio} 1 0` }}
              >
                <Image
                  src={src}
                  alt={meta.title}
                  width={750}
                  height={Math.round(750 / ratio)}
                  sizes="750px"
                  loading="eager"
                  className={`${imageClass} h-auto w-full rounded-lg border border-line`}
                  style={{ aspectRatio: ratio }}
                />
              </div>
            ))
          ) : (
            <Image
              src={meta.image}
              alt={meta.title}
              width={1920}
              height={1080}
              sizes="1200px"
              loading="eager"
              className={`${imageClass} aspect-video w-full rounded-lg`}
            />
          )}
        </div>
      </SplitLayout>
    </div>
  );
}

// 단계마다 점을 찍고 선으로 이어 순서를 보여줌
function Flow({ steps }: { steps: ProjectPortfolio["flow"] }) {
  return (
    <ol className="flex flex-col">
      {steps.map((step, i) => (
        <li
          key={step.title}
          className="relative flex flex-col gap-1.5 pb-6 pl-7 last:pb-0 slide:pb-7"
        >
          {i < steps.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute top-2.5 left-[3px] h-full w-px bg-line"
            />
          )}
          <span
            aria-hidden="true"
            className="absolute top-[7px] left-0 size-[7px] rounded-full bg-primary"
          />
          <p className="flex items-baseline gap-2.5 text-[16px] leading-[1.4] font-semibold">
            <span className={indexClass}>{formatIndex(i + 1)}</span>
            {step.title}
          </p>
          <p className="text-[14px] leading-[1.55] text-pretty break-keep text-secondary slide:text-[15px]">
            {step.text}
          </p>
        </li>
      ))}
    </ol>
  );
}

function StoryText({
  children,
  className = "text-[15px] leading-[1.7] text-secondary",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <p className={`break-keep ${className}`}>{children}</p>;
}

function StoryList({
  items,
  className = "gap-2.5 text-[15px] leading-[1.6] text-secondary",
}: {
  items: string[];
  className?: string;
}) {
  return (
    <ul
      className={`flex list-disc flex-col pl-5 break-keep marker:text-tertiary ${className}`}
    >
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

// 문제·결과처럼 먼저 읽혀야 하는 내용은 왼쪽에 크고 진하게
const leadClass =
  "text-[17px] leading-[1.65] font-medium tracking-[-0.015em] text-primary slide:text-[18px]";

// 프로젝트 둘째·셋째 쪽의 머리글: 작은 로고와 이름
function ProjectLabel({ meta }: { meta: Project["meta"] }) {
  return (
    <p className="flex items-center gap-3 text-[15px] leading-[1.4] font-semibold break-keep">
      <Image
        src={meta.logo}
        alt=""
        width={256}
        height={256}
        sizes="128px"
        loading="eager"
        className={`${logoClass} size-7 rounded-[22%]`}
      />
      {meta.title}
    </p>
  );
}

// 둘째 쪽: 왜 만들었는지(문제)와 어떻게 동작하는지(구성)
export function ProjectProblemSlide({
  lang,
  project: { meta },
  portfolio,
}: {
  lang: Locale;
  project: Project;
  portfolio: ProjectPortfolio;
}) {
  const labels = getDictionary(lang).portfolio;

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-8">
      <ProjectLabel meta={meta} />
      <SplitLayout
        aside={
          <Section title={labels.problem}>
            <StoryText className={leadClass}>{portfolio.problem}</StoryText>
          </Section>
        }
      >
        <Section title={labels.flow}>
          <Flow steps={portfolio.flow} />
        </Section>
      </SplitLayout>
    </div>
  );
}

// 셋째 쪽: 결과를 먼저 보여주고, 한 일과 배운 점을 이어서
export function ProjectResultSlide({
  lang,
  project: { meta },
  portfolio,
}: {
  lang: Locale;
  project: Project;
  portfolio: ProjectPortfolio;
}) {
  const labels = getDictionary(lang).portfolio;

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-8">
      <ProjectLabel meta={meta} />
      <SplitLayout
        aside={
          <Section title={labels.result}>
            <StoryList
              items={portfolio.result}
              className={`gap-4 ${leadClass}`}
            />
          </Section>
        }
      >
        <div className="flex flex-col gap-10 slide:gap-12">
          <Section title={labels.work}>
            <StoryList items={portfolio.work} />
          </Section>
          <Section title={labels.learned}>
            <StoryText>{portfolio.learned}</StoryText>
          </Section>
        </div>
      </SplitLayout>
    </div>
  );
}

// 그 외 프로젝트: 썸네일, 소개, 주요 내용을 한 줄씩 나열
export function OtherProjectsSlide({
  lang,
  title,
  projects,
}: {
  lang: Locale;
  title: string;
  projects: Project[];
}) {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <h2 className={titleClass}>{title}</h2>
      <ul className="flex flex-col divide-y divide-line">
        {projects.map(({ slug, meta }) => (
          <li
            key={slug}
            className="grid gap-4 py-7 first:pt-0 last:pb-0 slide:grid-cols-[200px_272px_1fr] slide:gap-8 slide:py-6"
          >
            <Image
              src={meta.image}
              alt=""
              width={480}
              height={270}
              sizes="480px"
              loading="eager"
              className={`${imageClass} aspect-video w-full rounded-md`}
            />
            <div className="flex min-w-0 flex-col gap-1 break-keep">
              <h3 className="flex items-baseline justify-between gap-4 text-[16px] leading-[1.4] font-semibold">
                <a
                  href={absoluteUrl(lang, `/projects/${slug}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-line decoration-1 underline-offset-4 transition-colors duration-150 hover:decoration-current"
                >
                  {meta.title}
                </a>
                <span className="shrink-0 text-xs font-medium text-tertiary tabular-nums">
                  {meta.date}
                </span>
              </h3>
              <p className="text-[13.5px] leading-[1.5] text-secondary">
                {meta.description}
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5 slide:mt-auto">
                {splitStacks(meta.stacks).map((stack) => (
                  <li
                    key={stack}
                    className="rounded-md bg-surface-strong px-2 py-1 text-xs leading-none font-medium text-secondary"
                  >
                    {stack}
                  </li>
                ))}
              </ul>
            </div>
            <StoryList
              items={meta.highlights ?? [meta.description]}
              className="gap-2 text-[13.5px] leading-[1.55] text-secondary"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ClosingSlide({ lang }: { lang: Locale }) {
  return (
    <div className="flex flex-1 flex-col gap-16 slide:gap-0">
      <p className="text-[24px] leading-[1.45] font-semibold tracking-[-0.025em] break-keep slide:my-auto slide:pb-8 slide:text-[44px] slide:leading-[1.35] slide:tracking-[-0.03em]">
        {getDictionary(lang).portfolio.closing.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </p>
      <InfoSection
        lang={lang}
        className="grid gap-3.5 slide:grid-flow-col slide:grid-cols-3 slide:grid-rows-2 slide:gap-x-12"
      />
    </div>
  );
}
