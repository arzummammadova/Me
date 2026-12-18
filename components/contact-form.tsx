"use client";
import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

const interests = ["website", "design", "video", "seo", "other"] as const;
const siteTypes = ["landing", "corporate", "ecommerce", "webapp", "portfolio", "other"] as const;

export function ContactForm({
  initialMessage = "",
  initialInterest = "",
}: {
  initialMessage?: string;
  initialInterest?: string;
}) {
  const t = useTranslations("contact");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ready, setReady] = useState(false);
  const [interest, setInterest] = useState(initialInterest);
  const [siteType, setSiteType] = useState("");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const message = String(data.get("message") || "").trim();
    const next: Record<string, string> = {};
    if (name.length < 2) next.name = t("nameError");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = t("emailError");
    if (!interest) next.interest = t("interestError");
    if (interest === "website" && !siteType) next.siteType = t("siteTypeError");
    const phoneDigits = phone.replace(/\D/g, "");
    if (phone && (phoneDigits.length < 7 || !/^[+\d\s().-]+$/.test(phone))) next.phone = t("phoneError");
    if (message.length < 20) next.message = t("messageError");
    setErrors(next);
    setReady(false);
    if (Object.keys(next).length) return;
    const lines = [
      `${t("name")}: ${name}`,
      `${t("email")}: ${email}`,
      `${t("phone")}: ${phone || t("notProvided")}`,
      `${t("interest")}: ${t(`interests.${interest}`)}`,
    ];
    if (interest === "website") lines.push(`${t("siteType")}: ${t(`siteTypes.${siteType}`)}`);
    const body = `${lines.join("\n")}\n\n${message}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(t("subject", { name }))}&body=${encodeURIComponent(body)}`;
    setReady(true);
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="form-row">
        {["name", "email"].map((key) => (
          <div className="field" key={key}>
            <label htmlFor={key}>
              {t(key)} <span>*</span>
            </label>
            <input
              id={key}
              name={key}
              type={key === "email" ? "email" : "text"}
              autoComplete={key}
              maxLength={key === "email" ? 254 : 100}
              required
              aria-invalid={!!errors[key]}
              aria-describedby={errors[key] ? `${key}-error` : undefined}
              placeholder={t(`${key}Placeholder`)}
            />
            {errors[key] && (
              <p role="alert" id={`${key}-error`} className="field-error">
                {errors[key]}
              </p>
            )}
          </div>
        ))}
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="interest">
            {t("interest")} <span>*</span>
          </label>
          <select
            id="interest"
            name="interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            required
            aria-invalid={!!errors.interest}
            aria-describedby={errors.interest ? "interest-error" : undefined}
          >
            <option value="">{t("choose")}</option>
            {interests.map((key) => (
              <option key={key} value={key}>
                {t(`interests.${key}`)}
              </option>
            ))}
          </select>
          {errors.interest && (
            <p role="alert" id="interest-error" className="field-error">
              {errors.interest}
            </p>
          )}
        </div>
        <div className="field">
          <label htmlFor="phone">{t("phone")}</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            maxLength={30}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            placeholder={t("phonePlaceholder")}
          />
          {errors.phone && (
            <p role="alert" id="phone-error" className="field-error">
              {errors.phone}
            </p>
          )}
        </div>
      </div>
      {interest === "website" && (
        <div className="field">
          <label htmlFor="siteType">
            {t("siteType")} <span>*</span>
          </label>
          <select
            id="siteType"
            name="siteType"
            value={siteType}
            onChange={(e) => setSiteType(e.target.value)}
            required
            aria-invalid={!!errors.siteType}
            aria-describedby={errors.siteType ? "siteType-error" : undefined}
          >
            <option value="">{t("choose")}</option>
            {siteTypes.map((key) => (
              <option key={key} value={key}>
                {t(`siteTypes.${key}`)}
              </option>
            ))}
          </select>
          {errors.siteType && (
            <p role="alert" id="siteType-error" className="field-error">
              {errors.siteType}
            </p>
          )}
        </div>
      )}
      <div className="field">
        <label htmlFor="message">
          {t("message")} <span>*</span>
        </label>
        <textarea
          defaultValue={initialMessage}
          id="message"
          name="message"
          rows={6}
          maxLength={5000}
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          placeholder={t("messagePlaceholder")}
        />
        {errors.message && (
          <p role="alert" id="message-error" className="field-error">
            {errors.message}
          </p>
        )}
      </div>
      <p className="form-note">{t("formNote")}</p>
      <button type="submit" className="pill-button dark">
        {t("send")}
        <ArrowUpRight size={18} />
      </button>
      {ready && (
        <p role="status" className="form-status">
          {t("ready")}
        </p>
      )}
    </form>
  );
}
