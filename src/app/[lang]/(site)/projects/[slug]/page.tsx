import { ArrowLeftIcon, ArrowUpRightIcon } from "@/components/icons";
import { MediaGallery } from "@/components/MediaPreview";
import Section from "@/components/Section";
import { getMdxComponents } from "@/components/mdx-components";
import { getProjectAssets, getProjects } from "@/utils/projects";
import { MDXRemote } from "next-mdx-remote/rsc";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import remarkGfm from "remark-gfm";
import { locales, localizePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/utils/metadata";

export async function generateStaticParams() {
  return locales.flatMap((lang) =>
    getProjects(lang).map((p) => ({ lang, slug: p.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: rawLang, slug } = await params;
  const lang = rawLang as Locale;
  const project = getProjects(lang).find((p) => p.slug === slug);
  if (!project) return {};
  return pageMetadata(lang, `/projects/${slug}`, {
    title: `${project.meta.title} • sid12g`,
    description: project.meta.description,
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: rawLang, slug } = await params;
  const lang = rawLang as Locale;
  const project = getProjects(lang).find((p) => p.slug === slug);
  if (!project) notFound();

  const { meta, content } = project;
  const assets = getProjectAssets(slug, meta.assetAlts);
  const dict = getDictionary(lang).projectsPage;
  const stacks = meta.stacks
    ? meta.stacks.split(",").map((stack) => stack.trim())
    : [];

  const source = meta.source?.replace(/^https?:\/\/(www\.)?/, "");

  return (
    <div className="flex flex-col gap-15">
      <div className="flex flex-col gap-8">
        <Link
          href={localizePath(lang, "/projects")}
          className="-my-1 flex w-fit items-center gap-1.5 py-1 pr-2 text-sm leading-[1.2] font-medium text-secondary transition-colors duration-150 hover:text-primary"
        >
          <ArrowLeftIcon className="size-3.5" />
          {dict.title}
        </Link>

        {/* 블로그 글과 같은 구성: 대표 이미지 → 가운데 제목·설명 → 본문 (프로젝트 정보 표는 제목과 본문 사이) */}
        <div className="flex flex-col gap-10">
          <div className="aspect-video w-full overflow-hidden rounded-lg bg-surface">
            <Image
              src={meta.image}
              alt={`${meta.title} thumbnail`}
              width={1200}
              height={675}
              sizes="(min-width: 768px) 660px, 100vw"
              className="size-full object-cover"
              preload
            />
          </div>

          <div className="flex flex-col items-center gap-2 text-center break-keep wrap-anywhere">
            <h1 className="text-2xl leading-[1.4] font-semibold tracking-[-0.03em] text-balance text-primary sm:text-[1.75rem]">
              {/* 제목이 두 줄이 되어도 첫 글자 옆에 붙어 있도록 글자 흐름 안에 둠 (이름은 제목이 알려주므로 장식 처리) */}
              <Image
                src={meta.logo}
                alt=""
                width={96}
                height={96}
                className="mr-2.5 inline-block size-[1.2em] rounded-lg object-cover align-[-0.25em]"
              />
              {meta.title}
            </h1>
            <p className="text-sm leading-[1.5] text-balance text-secondary">
              {meta.description}
            </p>
          </div>

          {/* 제목·본문보다 튀지 않도록 바깥 테두리 없이 가로선으로만 행을 나누고, 글자를 본문 왼쪽 끝에 맞춤 */}
          <dl className="flex flex-col divide-y divide-line border-y border-line text-sm leading-[1.4]">
            <DetailRow label={dict.team}>{meta.team}</DetailRow>
            <DetailRow label={dict.year}>
              <span className="tabular-nums">{meta.date}</span>
            </DetailRow>
            {source && (
              <DetailRow label={dict.link}>
                <a
                  href={meta.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-w-0 items-center gap-1 underline decoration-line decoration-1 underline-offset-4 transition-colors duration-150 hover:decoration-current"
                >
                  <span className="truncate">{source}</span>
                  <ArrowUpRightIcon className="size-3 shrink-0 text-secondary transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </DetailRow>
            )}
            {stacks.length > 0 && (
              <DetailRow label={dict.stack}>
                <ul className="flex flex-wrap gap-1.5">
                  {stacks.map((stack) => (
                    <li key={stack} className="flex">
                      <Link
                        href={`${localizePath(lang, "/projects")}?tag=${encodeURIComponent(stack)}`}
                        className="rounded-md bg-surface-strong px-2 py-1 text-xs leading-none text-secondary transition-colors duration-150 hover:text-primary"
                      >
                        {stack}
                      </Link>
                    </li>
                  ))}
                </ul>
              </DetailRow>
            )}
          </dl>
        </div>

        <article className="prose-custom mt-2">
          <MDXRemote
            source={content}
            components={getMdxComponents(lang)}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
          />
        </article>
      </div>

      {assets.length > 0 && (
        <Section title={dict.assets}>
          <MediaGallery
            lang={lang}
            items={assets.map((a) => ({
              src: a.url,
              name: a.name,
              type: a.type,
              alt: a.alt,
            }))}
          />
        </Section>
      )}
    </div>
  );
}

function DetailRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    // 스택 칩처럼 높이가 다른 값도 첫 줄 글자 기준선에 라벨을 맞춤
    <div className="flex items-baseline gap-6 py-3">
      <dt className="w-14 shrink-0 text-tertiary sm:w-20">{label}</dt>
      <dd className="flex min-w-0 flex-1 font-medium text-primary">
        {children}
      </dd>
    </div>
  );
}
