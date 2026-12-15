import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata, withName } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { articleIds } from "@/data/profile";
import { promptPosts } from "@/data/prompts";
import { ArrowUpRight } from "lucide-react";
import { PortfolioStory } from "@/components/portfolio-story";
import { SkyClouds } from "@/components/sky-clouds";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!articleIds.some((id) => id === slug)) return {};
  const t = await getTranslations({ locale, namespace: "blog" });
  const k = promptPosts[slug]?.key ?? slug;
  return pageMetadata(locale, "/blog/" + slug, { title: t(k + ".title"), description: withName(locale, t(k + ".excerpt")) });
}

export default async function Article({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  if (!articleIds.some((id) => id === slug)) notFound();
  const t = await getTranslations("blog");
  const pp = promptPosts[slug];
  const k = pp?.key ?? slug;
  const sections = pp ? (t.raw(`${k}.sections`) as { h: string; p: string; list?: string[] }[]) : [];
  const reel = pp ? (await import("@/data/prompts")).promptItems.find((i) => i.id === pp.prompt)?.reel : undefined;
  return (
    <main id="main" className="content-page article-page">
      <section className="page-hero">
        <SkyClouds />
        <div className="page-heading">
          <Link className="text-link" href="/blog">
            ← {t("back")}
          </Link>
          <p className="eyebrow">
          {t(`${k}.category`)} · {t(slug === "portfolio" ? "portfolio.readTime" : "readTime")}
        </p>
          <h1>{t(`${k}.title`)}</h1>
          <p className="article-lead">{t(`${k}.excerpt`)}</p>
        </div>
      </section>
      <div className="page-body">
      <article>
        {pp ? (
          <>
            {sections.map((sec, i) => (
              <section key={i}>
                <h2>{sec.h}</h2>
                <p>{sec.p}</p>
                {sec.list ? <ul className="post-list">{sec.list.map((li) => <li key={li}>{li}</li>)}</ul> : null}
              </section>
            ))}
            <section className="post-prompt-cta">
              <h2>{t("promptCtaTitle")}</h2>
              <p>{t(`${k}.promptCta`)}</p>
              <div className="pc-links">
                <Link className="pill-button dark" href="/prompts">{t("openPrompt")}</Link>
                {reel ? <a className="text-link" href={reel} target="_blank" rel="noopener noreferrer">{t("watchReel")} <ArrowUpRight size={16} /></a> : null}
              </div>
            </section>
          </>
        ) : slug === "portfolio" ? <PortfolioStory /> : [1, 2, 3].map((n) => (
          <section key={n}>
            <h2>{t(`${slug}.heading${n}`)}</h2>
            <p>{t(`${slug}.body${n}`)}</p>
          </section>
        ))}
      </article>
      <Link className="pill-button dark" href="/contact">
        {t("discuss")} ↗
      </Link>
      </div>
    </main>
  );
}
