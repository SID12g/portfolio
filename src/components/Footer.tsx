import CurrentYear from "@/components/CurrentYear";
import Divider from "@/components/Divider";
import FooterIcon, { footerIconLinkClass } from "@/components/FooterIcon";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { localizePath, type Locale } from "@/i18n/config";

export default function Footer({ lang }: { lang: Locale }) {
  const links = [
    { label: "GitHub", href: "https://github.com/SID12g", icon: "github" },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/sid12g",
      icon: "linkedin",
    },
    { label: "Resume", href: localizePath(lang, "/resume"), icon: "file" },
    {
      label: "Portfolio",
      href: localizePath(lang, "/portfolio"),
      icon: "presentation",
    },
  ];

  return (
    <footer className="flex flex-col gap-5">
      <Divider />
      <div className="flex items-center justify-between gap-3 sm:gap-4">
        <p className="text-sm leading-none text-secondary">
          © <CurrentYear buildYear={new Date().getFullYear()} /> sid12g · Sungmin Cho
        </p>
        <div className="flex items-center gap-3 sm:gap-5">
          {links.map((link) => {
            const external = link.href.startsWith("http");
            return (
              <a
                key={link.label}
                href={link.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={link.label}
                title={link.label}
                className={footerIconLinkClass}
              >
                <FooterIcon name={link.icon} />
              </a>
            );
          })}
          <LanguageSwitcher lang={lang} />
        </div>
      </div>
    </footer>
  );
}
