import { SITE_URL, siteCopy, type Locale } from "@/lib/seo";
import { profile, socials } from "@/data/profile";

const YOUTUBE = "https://www.youtube.com/@arzuuimammadova";

export function JsonLd({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale];
  const person = {
    "@type": "Person",
    "@id": SITE_URL + "/#person",
    name: "Arzu Məmmədova",
    givenName: "Arzu",
    familyName: "Məmmədova",
    alternateName: [
      "Arzu Mammadova",
      "Arzu Mamedova",
      "Arzu Memmedova",
      "Арзу Мамедова",
    ],
    url: SITE_URL,
    image: SITE_URL + "/assets/portrait.png",
    jobTitle: "Front-End Developer",
    description: copy.description,
    email: "mailto:" + profile.email,
    nationality: { "@type": "Country", name: "Azerbaijan" },
    knowsLanguage: ["az", "en", "ru"],
    knowsAbout: [
      "Front-end development",
      "React",
      "Next.js",
      "JavaScript",
      "Tailwind CSS",
      "Web development",
      "AI-assisted development",
    ],
    sameAs: [
      ...socials.map((s) => s.url),
      YOUTUBE,
    ],
  };
  const website = {
    "@type": "WebSite",
    "@id": SITE_URL + "/#website",
    url: SITE_URL,
    name: "Arzu Məmmədova (Arzu Mammadova) — portfolio",
    alternateName: ["Arzu Mammadova", "Arzu Məmmədova"],
    inLanguage: ["az", "en", "ru"],
    publisher: { "@id": SITE_URL + "/#person" },
    about: { "@id": SITE_URL + "/#person" },
  };
  const data = { "@context": "https://schema.org", "@graph": [person, website] };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
