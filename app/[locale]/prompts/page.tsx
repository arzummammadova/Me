import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata, withName } from "@/lib/seo";
import { PageShell } from "@/components/page-shell";
import { PromptCard } from "@/components/prompt-card";
import { promptItems, promptTexts } from "@/data/prompts";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "promptsPage" });
  return pageMetadata(locale, "/prompts", { title: t("metaTitle"), description: withName(locale, t("intro")) });
}

export default async function Prompts({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("promptsPage");
  return (
    <PageShell section="promptsPage">
      <div className="pc-list">
        {promptItems.map((p) => (
          <PromptCard
            key={p.id}
            keyword={p.keyword}
            title={t(`items.${p.id}.title`)}
            description={t(`items.${p.id}.description`)}
            texts={promptTexts[p.id]}
            initial={locale === "az" ? "az" : "en"}
            reel={p.reel}
            post={p.post}
            labels={{
              comment: t("comment"),
              copy: t("copy"),
              copied: t("copied"),
              copyError: t("copyError"),
              reel: t("reel"),
              post: t("post"),
              promptLabel: t(`items.${p.id}.title`),
            }}
          />
        ))}
      </div>
      <p className="pc-note">{t("note")}</p>
    </PageShell>
  );
}
