import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/data/links";
import { defaultLocale, locales } from "@/i18n/config";
import { getProjects } from "@/utils/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/projects",
    "/resume",
    "/portfolio",
    ...getProjects(defaultLocale).map(({ slug }) => `/projects/${slug}`),
  ];

  return paths.flatMap((path) => {
    const languages = {
      ...Object.fromEntries(
        locales.map((lang) => [lang, absoluteUrl(lang, path)]),
      ),
      "x-default": absoluteUrl(defaultLocale, path),
    };
    return locales.map((lang) => ({
      url: absoluteUrl(lang, path),
      alternates: { languages },
    }));
  });
}
