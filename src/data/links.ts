import { localizePath, type Locale } from "@/i18n/config";

// PDF로 저장해도 링크가 동작하도록 이력서·포트폴리오의 링크는 모두 절대 경로로 만듭니다.
export const siteUrl = "https://sid12g.dev";

export function absoluteUrl(lang: Locale, path: string): string {
  return `${siteUrl}${localizePath(lang, path)}`;
}

export interface ProfileLink {
  label: string;
  text: string;
  href: string;
}

export const profileLinks: ProfileLink[] = [
  {
    label: "LinkedIn",
    text: "linkedin.com/in/sid12g",
    href: "https://linkedin.com/in/sid12g",
  },
  {
    label: "GitHub",
    text: "github.com/SID12g",
    href: "https://github.com/SID12g",
  },
  { label: "Portfolio", text: "sid12g.dev", href: siteUrl },
  { label: "Email", text: "i@sid12g.dev", href: "mailto:i@sid12g.dev" },
];
