import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Locale } from "@/i18n/config";
import { getAssetType, type AssetType } from "@/utils/media";

export interface ProjectAsset {
  name: string;
  url: string;
  type: AssetType;
  /** 이미지·영상의 대체 텍스트 */
  alt?: string;
}

export function getProjectAssets(
  slug: string,
  alts: Record<string, string> = {},
): ProjectAsset[] {
  const assetsDir = path.join(process.cwd(), "public", "projects", slug, "assets");
  if (!fs.existsSync(assetsDir)) return [];

  return fs
    .readdirSync(assetsDir)
    .filter((f) => !f.startsWith("."))
    .flatMap((file) => {
      const ext = path.extname(file).toLowerCase();

      if (ext === ".json") {
        const raw = fs.readFileSync(path.join(assetsDir, file), "utf-8");
        const json = JSON.parse(raw) as { type?: string; name?: string; href?: string };
        if ((json.type === "pdf" || json.type === "link") && json.href && json.name) {
          return [{ name: json.name, url: json.href, type: json.type as AssetType }];
        }
        return [];
      }

      return [
        {
          name: file,
          url: `/projects/${slug}/assets/${file}`,
          type: getAssetType(file),
          alt: alts[file],
        },
      ];
    });
}

// 포트폴리오에서 세 쪽(개요, 문제·구성, 결과)에 걸쳐 크게 소개할 내용
export interface ProjectPortfolio {
  role: string;
  problem: string;
  // 동작 과정이나 구성 (5개까지)
  flow: { title: string; text: string }[];
  work: string[];
  result: string[];
  learned: string;
  links: { label: string; href: string }[];
  // 있으면 썸네일 대신 나란히 보여줄 이미지 (ratio: 가로 ÷ 세로, 실제 비율과 다르면 잘라서 표시)
  images?: { src: string; ratio: number }[];
}

interface ProjectMeta {
  title: string;
  description: string;
  image: string;
  logo: string;
  preview: string;
  team: string;
  date: string;
  source: string;
  stacks: string;
  order: number;
  // 이력서에 표시할 주요 내용 (없으면 description을 대신 표시)
  highlights?: string[];
  // 있으면 포트폴리오의 대표 프로젝트로, 없으면 "그 외 프로젝트" 목록에 표시
  portfolio?: ProjectPortfolio;
  // 자료(assets 폴더) 이미지·영상의 대체 텍스트 (파일 이름: 설명)
  assetAlts?: Record<string, string>;
}

export interface Project {
  meta: ProjectMeta;
  slug: string;
  content: string;
}

const projectDir = "projects";

export function getProjects(lang: Locale): Project[] {
  const dir = path.join(process.cwd(), projectDir, lang);
  const projectFiles = fs.readdirSync(dir);

  const allProjects: Project[] = projectFiles
    .filter((f) => f.endsWith(".mdx"))
    .map((filename) => {
      const fileContent = fs.readFileSync(
        path.join(dir, filename),
        "utf-8",
      );
      const { data: frontMatter, content } = matter(fileContent);

      return {
        meta: frontMatter as Project["meta"],
        slug: filename.replace(".mdx", ""),
        content,
      };
    });

  return allProjects.sort((a, b) => {
    return b.meta.order - a.meta.order;
  });
}
