// SEO of the homepage: design/concept.md «SEO главной», SEO-R002/SEO-R003 (veon/client.json).
import { contacts, socials, defencePrograms, careerPrograms } from "./academy";

export const title = "Онлайн-курси Defence Tech та IT | Beetroot Academy";
export const description =
  "Онлайн-навчання Beetroot Academy: 6 програм Defence Tech і dual use, 8 програм для старту кар'єри в IT, воркшопи для команд. 80% навчання — практика.";

const isoWeeks = (w: number) => `P${Math.round(w)}W`;
const org = { "@type": "EducationalOrganization", name: "Beetroot Academy" };

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...org,
      "@id": "#organization",
      legalName: "ТОВ «БІТРУТ АКАДЕМІЯ»",
      taxID: "40468496",
      foundingDate: "2014",
      description: "Шведсько-українська онлайн-академія: Defence Tech, старт кар'єри в IT, навчання для команд.",
      email: contacts.email,
      telephone: "+380931702777",
      sameAs: socials.map((s) => s.href),
      contactPoint: [{ "@type": "ContactPoint", contactType: "customer support", telephone: "+380931702777", email: contacts.email, availableLanguage: ["uk"] }],
    },
    {
      "@type": "ItemList",
      name: "Освітні програми Beetroot Academy",
      itemListElement: [...defencePrograms, ...careerPrograms].map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Course",
          name: p.name,
          description: `${p.name}: онлайн, ${p.duration}${p.frequency ? `, ${p.frequency}` : ""}.`,
          provider: { "@id": "#organization" },
          inLanguage: "uk",
          timeRequired: isoWeeks(p.weeks),
          hasCourseInstance: { "@type": "CourseInstance", courseMode: "online" },
        },
      })),
    },
  ],
};
