"use client";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

// Floating bottom-right mascot on the home page. One static phrase that opens the projects page.
export function HomeMascot() {
  const t = useTranslations("home");
  const isHome = usePathname() === "/";
  if (!isHome) return null;
  const label = t("mascot");
  return (
    <Link
      href="/projects"
      className="home-mascot is-home"
      aria-label={`${label} — ${t("mascotAriaSuffix")}`}
    >
      <span className="mascot-bubble" aria-hidden="true">
        {label}
      </span>
      <span className="mascot-figure" aria-hidden="true">
        <Image src="/assets/mascot.png" alt="" width={287} height={272} sizes="110px" priority />
      </span>
    </Link>
  );
}
