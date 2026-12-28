import Chip from "@/components/Chip";
import Section from "@/components/Section";
import { stacks } from "@/data/stacks";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

// row: 화면 폭과 관계없이 분류와 항목을 한 줄에 나란히 (화면에 맞춰 축소되는 포트폴리오 슬라이드)
export default function Stacks({
  lang,
  row = false,
}: {
  lang: Locale;
  row?: boolean;
}) {
  const dict = getDictionary(lang);

  return (
    <Section id="stack" title={dict.sections.stack}>
      <div className={`flex flex-col ${row ? "gap-4" : "gap-7"}`}>
        {stacks.map((category) => (
          <div
            key={category.label}
            className={
              row ? "flex gap-10" : "flex flex-col gap-3 sm:flex-row sm:gap-10"
            }
          >
            <p
              className={`shrink-0 text-sm leading-none text-secondary ${row ? "w-[100px]" : "sm:w-[100px]"}`}
            >
              {category.label}
            </p>
            <ul className={`flex flex-1 flex-wrap items-center gap-x-2 ${row ? "gap-y-2" : "gap-y-2.5"}`}>
              {category.items.map((item) => (
                <li key={item} className="flex">
                  <Chip>{item}</Chip>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
