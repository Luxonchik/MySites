import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_KR } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { CursorGlow } from "@/components/ui/cursorGlow";
import { ScrollProgress } from "@/components/ui/scrollProgress";
import { ScrollReveal } from "@/components/ui/scrollReveal";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "cyrillic"],
});

// Хангыль: Geist его не покрывает. Грузим только на корейской локали, без preload (файл тяжёлый).
const notoKR = Noto_Sans_KR({
  variable: "--font-kr",
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  preload: false,
});

const SITE_URL = "https://nikita-portfolio.vercel.app";
const OG_LOCALES: Record<string, string> = {
  en: "en_US",
  ru: "ru_RU",
  ko: "ko_KR",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(
  props: Omit<LayoutProps<"/[locale]">, "children">,
): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const path = locale === routing.defaultLocale ? "/" : `/${locale}`;

  return {
    metadataBase: new URL(SITE_URL),
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: path,
      // hreflang: связываем локали между собой для поисковиков
      languages: {
        en: "/",
        ru: "/ru",
        ko: "/ko",
        "x-default": "/",
      },
    },
    openGraph: {
      type: "website",
      url: path,
      title: t("title"),
      description: t("description"),
      locale: OG_LOCALES[locale] ?? "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} ${
        locale === "ko" ? notoKR.variable : ""
      } h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        {/* если JS выключен, [data-reveal]-секции остаются видимыми */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <CursorGlow />
        <ScrollProgress />
        <ScrollReveal />
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
