"use client";
import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Asset } from "@/components/asset";
import { Showcase } from "./showcase";
import {
  useHomeAnimation,
  type ShowcaseScrollApi,
} from "@/hooks/use-home-animation";
import { Link } from "@/i18n/navigation";
import { projects } from "@/data/profile";
export function HomeExperience() {
  const root = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const scrollApi = useRef<ShowcaseScrollApi | null>(null);
  const t = useTranslations("home");
  useHomeAnimation(root, setIndex, scrollApi);
  function revealProjects() {
    if (scrollApi.current) scrollApi.current.goTo(0);
    else document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
  }
  function showNextProject() {
    setIndex((current) => (current === projects.length - 1 ? 0 : current + 1));
  }
  return (
    <div ref={root} className="home-experience">
      <div className="scroll-stage">
        <section className="hero-scene" aria-label={t("intro")}>
          <div className="hero-name" aria-hidden="true">
            ARZU MAMMADOVA
          </div>
          <h1 className="sr-only">{t("title")}</h1>
          <Asset
            name="folder-pink.svg"
            className="hero-pink floating"
            priority
            sizes="12vw"
          />
          <Asset
            name="folder-blue.svg"
            className="hero-blue floating"
            priority
            sizes="16vw"
          />
          <Asset
            name="folder-blue.svg"
            className="hero-blue-right floating"
            priority
            sizes="16vw"
          />
          <Link href="/why-me" className="card-link" aria-label={t("cardLink")}>
            {/* Original ID card (with personal photo):
            <Asset
              name="developer-card.svg"
              className="developer-card"
              alt={t("cardAlt")}
              priority
              sizes="25vw"
            />
            */}
            <Asset
              name="developer-card-generic.png"
              className="developer-card"
              alt={t("cardAlt")}
              priority
              sizes="25vw"
            />
          </Link>
          {/* Original home photo:
          <Asset
            name="portrait.svg"
            className="hero-portrait"
            alt={t("portraitAlt")}
            priority
            sizes="(max-width: 640px) 95vw, 60vw"
          />
          */}
          {/* 3D avatar removed:
          <Asset
            name="avatar.png"
            className="hero-portrait"
            alt="Arzu Məmmədova avatar"
            priority
            sizes="(max-width: 640px) 95vw, 60vw"
          />
          */}
          <Asset
            name="mascot.png"
            className="hero-portrait hero-mascot"
            alt="Mascot"
            priority
            sizes="(max-width: 640px) 95vw, 60vw"
          />
          <a
            href="#work"
            className="scroll-cue"
            onClick={(e) => {
              e.preventDefault();
              revealProjects();
            }}
          >
            {t("scroll")} <span>↓</span>
          </a>
        </section>
        <Showcase
          index={index}
          onNext={showNextProject}
        />
      </div>
    </div>
  );
}
