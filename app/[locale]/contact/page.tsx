import { Suspense } from "react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata, withName, pageDescriptions } from "@/lib/seo";

import { PageShell } from "@/components/page-shell";
import { ContactForm } from "@/components/contact-form";
import { ContactFormWithTopic } from "@/components/contact-form-topic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "nav" });
  return pageMetadata(locale, "/contact", { title: t("contact"), description: pageDescriptions(locale, "contact") });
}

export default async function Contact({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  return (
    <PageShell section="contact">
      <div className="contact-grid">
        <aside className="contact-details">
          <p>{t("aside")}</p>
        </aside>
        <Suspense fallback={<ContactForm />}>
          <ContactFormWithTopic />
        </Suspense>
      </div>
    </PageShell>
  );
}
