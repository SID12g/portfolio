import { Suspense } from "react";
import ProjectList, {
  ProjectListFallback,
} from "@/components/section/ProjectList";
import { getProjects } from "@/utils/projects";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/utils/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = (await params).lang as Locale;

  return pageMetadata(lang, "/projects", {
    title: "Projects • sid12g",
    description: getDictionary(lang).projectsPage.metaDescription(
      getProjects(lang).length,
    ),
  });
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = (await params).lang as Locale;
  const dict = getDictionary(lang).projectsPage;
  const projects = getProjects(lang).map((project) => ({
    slug: project.slug,
    title: project.meta.title,
    description: project.meta.description,
    preview: project.meta.preview,
    stacks: project.meta.stacks.split(",").map((stack) => stack.trim()),
  }));
  const listProps = { lang, projects, allLabel: dict.all };

  return (
    <div className="flex flex-col gap-10">
      {/* 상세 페이지 제목과 같은 모양 (개수는 "전체" 태그에 나오므로 적지 않음) */}
      <div className="flex flex-col items-center gap-2 text-center break-keep">
        <h1 className="text-2xl leading-[1.4] font-semibold tracking-[-0.03em] text-primary sm:text-[1.75rem]">
          {dict.title}
        </h1>
        <p className="text-sm leading-[1.5] text-balance text-secondary">
          {dict.summary}
        </p>
      </div>
      <Suspense fallback={<ProjectListFallback {...listProps} />}>
        <ProjectList {...listProps} />
      </Suspense>
    </div>
  );
}
