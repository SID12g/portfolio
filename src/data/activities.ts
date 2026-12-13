import type { Locale } from "@/i18n/config";

export interface ActivityItem {
  role: Record<Locale, string>;
  organization: Record<Locale, string>;
  href: string;
  start: string;
  end?: string;
}

export const activities: ActivityItem[] = [
  {
    role: { ko: "Frontend Developer", en: "Frontend Developer" },
    organization: { ko: "시대생팀", en: "UOSLIFE" },
    href: "https://uoslife.team",
    start: "2026-12",
  },
  {
    role: { ko: "Frontend Lead", en: "Frontend Lead" },
    organization: { ko: "Fingoo", en: "Fingoo" },
    href: "https://fingoo.vercel.app",
    start: "2026-05",
    end: "2027-01",
  },
  {
    role: { ko: "Supporter", en: "Student Ambassador" },
    organization: {
      ko: "서울시립대학교 빅데이터혁신융합대학사업단",
      en: "University of Seoul BigData University",
    },
    href: "https://bigdatahub.ac.kr",
    start: "2026-04",
    end: "2027-02",
  },
];
