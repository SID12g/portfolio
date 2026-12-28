import Cursor from "@/components/Cursor";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import type { Locale } from "@/i18n/config";

export default async function SiteLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const lang = (await params).lang as Locale;

  return (
    <>
      <Cursor />
      {/* 헤더 위 여백만큼 스크롤하면 헤더가 상단에 붙음 (헤더 자체 여백 16px 포함해 처음 위치는 기존과 같음) */}
      <div className="site-page flex min-h-screen flex-col pt-6 sm:pt-10">
        <Header lang={lang} />
        <div className="mx-auto flex w-full max-w-[40.5rem] flex-1 flex-col gap-15 px-6 pt-11 pb-14">
          <main className="flex-1">{children}</main>
          <Footer lang={lang} />
        </div>
      </div>
    </>
  );
}
