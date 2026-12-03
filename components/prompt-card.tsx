"use client";

import { useState } from "react";
import { Check, Copy, ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

type Props = {
  keyword: string;
  title: string;
  description: string;
  texts: { en: string; az: string };
  initial: "en" | "az";
  reel: string;
  post: string;
  labels: {
    comment: string;
    copy: string;
    copied: string;
    copyError: string;
    reel: string;
    post: string;
    promptLabel: string;
  };
};

export function PromptCard({ keyword, title, description, texts, initial, reel, post, labels }: Props) {
  const [lang, setLang] = useState<"en" | "az">(initial);
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(texts[lang]);
      setStatus("copied");
      setTimeout(() => setStatus("idle"), 2200);
    } catch {
      setStatus("error");
    }
  }
  return (
    <article className="pc-card">
      <header className="pc-head">
        <span className="pc-keyword">
          {labels.comment} <strong>{keyword}</strong>
        </span>
        <h2>{title}</h2>
        <p>{description}</p>
      </header>
      <div className="pc-box">
        <div className="pc-toolbar">
          <div className="pc-lang" role="group" aria-label={labels.promptLabel}>
            {(["en", "az"] as const).map((l) => (
              <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button type="button" className="pc-copy" onClick={copy}>
            {status === "copied" ? <Check size={16} /> : <Copy size={16} />}
            {status === "copied" ? labels.copied : labels.copy}
          </button>
        </div>
        <pre tabIndex={0} lang={lang} aria-label={labels.promptLabel}>{texts[lang]}</pre>
        <span className={status === "error" ? "pc-error" : "sr-only"} role="status">
          {status === "error" ? labels.copyError : status === "copied" ? labels.copied : ""}
        </span>
      </div>
      <footer className="pc-links">
        <a className="pill-button dark" href={reel} target="_blank" rel="noopener noreferrer">
          {labels.reel} <ArrowUpRight size={16} />
        </a>
        <Link className="text-link" href={`/blog/${post}`}>
          {labels.post} →
        </Link>
      </footer>
    </article>
  );
}
