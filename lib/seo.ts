import type { Metadata } from "next";

export const SITE_URL = "https://arzu.vribbe.com";
export const LOCALES = ["az", "en", "ru"] as const;
export type Locale = (typeof LOCALES)[number];

export const isLocale = (l: string): l is Locale => (LOCALES as readonly string[]).includes(l);

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Arzu Məmmədova (Arzu Mammadova) — Front-End Developer",
};

export const siteCopy: Record<
  Locale,
  {
    title: string;
    template: string;
    description: string;
    byLine: string;
    keywords: string[];
    ogLocale: string;
  }
> = {
  az: {
    title: "Arzu Məmmədova (Arzu Mammadova) — Front-End Developer",
    template: "%s | Arzu Məmmədova (Mammadova)",
    description:
      "Arzu Məmmədova (Arzu Mammadova) — Azərbaycandan front-end developer və proqramçı. React və Next.js ilə veb tətbiqlər, AI dəstəkli layihələr (Vribbe, Ingri, GLABBE), CV və əlaqə.",
    byLine: "Arzu Məmmədova (Arzu Mammadova) — ",
    keywords: [
      "Arzu Məmmədova",
      "Arzu Mammadova",
      "Arzu Mammadova developer",
      "Arzu Mammadova front-end",
      "Arzu Mammadova frontend",
      "Arzu Məmmədova proqramçı",
      "Arzu Məmmədova front-end developer",
      "front-end developer Azərbaycan",
      "frontend developer Baku",
      "React developer",
      "Next.js developer",
      "portfolio",
    ],
    ogLocale: "az_AZ",
  },
  en: {
    title: "Arzu Mammadova (Arzu Məmmədova) — Front-End Developer",
    template: "%s | Arzu Mammadova (Məmmədova)",
    description:
      "Arzu Mammadova (Arzu Məmmədova) — front-end developer from Azerbaijan. React and Next.js web apps, AI-assisted projects (Vribbe, Ingri, GLABBE), CV and contact.",
    byLine: "Arzu Mammadova (Arzu Məmmədova) — ",
    keywords: [
      "Arzu Mammadova",
      "Arzu Məmmədova",
      "Arzu Mammadova developer",
      "Arzu Mammadova front-end developer",
      "Arzu Mammadova frontend developer",
      "Arzu Mammadova front end developer",
      "Arzu Mammadova portfolio",
      "front-end developer Azerbaijan",
      "React developer",
      "Next.js developer",
    ],
    ogLocale: "en_US",
  },
  ru: {
    title: "Арзу Мамедова (Arzu Mammadova / Arzu Məmmədova) — фронтенд-разработчик",
    template: "%s | Арзу Мамедова (Arzu Mammadova)",
    description:
      "Арзу Мамедова (Arzu Mammadova, Arzu Məmmədova) — фронтенд-разработчик из Азербайджана. Веб-приложения на React и Next.js, проекты с ИИ (Vribbe, Ingri, GLABBE), резюме и контакты.",
    byLine: "Арзу Мамедова (Arzu Mammadova) — ",
    keywords: [
      "Арзу Мамедова",
      "Arzu Mammadova",
      "Arzu Məmmədova",
      "Арзу Мамедова разработчик",
      "фронтенд-разработчик Азербайджан",
      "React разработчик",
      "Next.js разработчик",
    ],
    ogLocale: "ru_RU",
  },
};

export const localeUrl = (locale: Locale, path = "") => SITE_URL + "/" + locale + path;

export function pageAlternates(locale: Locale, path = "") {
  return {
    canonical: localeUrl(locale, path),
    languages: {
      az: localeUrl("az", path),
      en: localeUrl("en", path),
      ru: localeUrl("ru", path),
      "x-default": localeUrl("az", path),
    },
  };
}

/** Per-page metadata with canonical + hreflang + Open Graph + Twitter. Pass no title for the home page. */
export function pageMetadata(
  locale: string,
  path: string,
  opts: { title?: string; description?: string } = {},
): Metadata {
  const l: Locale = isLocale(locale) ? locale : "az";
  const copy = siteCopy[l];
  const description = opts.description ?? copy.description;
  const fullTitle = opts.title ? copy.template.replace("%s", opts.title) : copy.title;
  return {
    ...(opts.title ? { title: opts.title } : {}),
    description,
    alternates: pageAlternates(l, path),
    openGraph: {
      type: path ? "article" : "website",
      siteName: "Arzu Məmmədova (Arzu Mammadova)",
      title: fullTitle,
      description,
      url: localeUrl(l, path),
      locale: copy.ogLocale,
      alternateLocale: LOCALES.filter((x) => x !== l).map((x) => siteCopy[x].ogLocale),
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

/** Prefix a page description with her name so name searches match inner pages too. */
export const withName = (locale: string, text: string) =>
  (isLocale(locale) ? siteCopy[locale].byLine : siteCopy.az.byLine) + text;

const descs: Record<string, Record<Locale, string>> = {
  cv: {
    az: "Arzu Məmmədovanın (Arzu Mammadova) CV-si: front-end developer təcrübəsi, təhsil, bacarıqlar (React, Next.js, JavaScript) və layihələr. PDF yüklə.",
    en: "Arzu Mammadova's (Arzu Məmmədova) CV: front-end developer experience, education, skills (React, Next.js, JavaScript) and projects. Download the PDF.",
    ru: "Резюме Арзу Мамедовой (Arzu Mammadova): опыт фронтенд-разработчика, образование, навыки (React, Next.js, JavaScript) и проекты. Скачать PDF.",
  },
  contact: {
    az: "Arzu Məmmədova (Arzu Mammadova) ilə əlaqə: front-end developer kimi layihə, əməkdaşlıq və iş təklifləri üçün yaz.",
    en: "Contact Arzu Mammadova (Arzu Məmmədova): write about front-end developer projects, collaboration and job offers.",
    ru: "Связаться с Арзу Мамедовой (Arzu Mammadova): проекты, сотрудничество и предложения работы для фронтенд-разработчика.",
  },
  "why-me": {
    az: "Niyə Arzu Məmmədova (Arzu Mammadova)? Front-end developer kimi yanaşmam, bacarıqlarım və işləmə tərzim.",
    en: "Why work with Arzu Mammadova (Arzu Məmmədova)? My approach, skills and way of working as a front-end developer.",
    ru: "Почему Арзу Мамедова (Arzu Mammadova)? Мой подход, навыки и стиль работы как фронтенд-разработчика.",
  },
  blog: {
    az: "Arzu Məmmədovanın (Arzu Mammadova) bloqu: front-end, veb inkişaf, AI və CV hazırlanması haqqında yazılar.",
    en: "Arzu Mammadova's (Arzu Məmmədova) blog: articles on front-end, web development, AI and CV preparation.",
    ru: "Блог Арзу Мамедовой (Arzu Mammadova): статьи о фронтенде, веб-разработке, ИИ и подготовке резюме.",
  },
};
export const pageDescriptions = (locale: string, key: string) =>
  descs[key]?.[isLocale(locale) ? locale : "az"];
