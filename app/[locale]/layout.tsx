import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { HomeMascot } from "@/components/home-mascot";
import { FloatingDock } from "@/components/floating-dock";
import { JsonLd } from "@/components/json-ld";
import { SITE_URL, siteCopy, pageMetadata, isLocale, type Locale } from "@/lib/seo";
import "../globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["500", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const l: Locale = isLocale(locale) ? locale : "az";
  const copy = siteCopy[l];
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: copy.title, template: copy.template },
    description: copy.description,
    keywords: copy.keywords,
    applicationName: "Arzu Məmmədova",
    authors: [{ name: "Arzu Məmmədova", url: SITE_URL }],
    creator: "Arzu Məmmədova",
    publisher: "Arzu Məmmədova",
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    ...pageMetadata(l, ""),
    verification: { google: "DNKvnyvOaRholLlrMHna2bkDMj91vFxTsh8zG1cp_t0" },
  };
}
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  return (
    <html lang={locale} className={inter.variable}>
      <body>
        <JsonLd locale={isLocale(locale) ? locale : "az"} />
        <NextIntlClientProvider messages={messages}>
          <Header />
          {children}
          <Footer />
          <HomeMascot />
          <FloatingDock />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}