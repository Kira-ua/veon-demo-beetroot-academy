// All facts come from veon/client.json (company.products_services, facts B-F001…B-F019). Nothing invented.
export const WEEKS_PER_MONTH = 4.35;
export const SCALE_WEEKS = 5 * WEEKS_PER_MONTH; // shared scale: 0 to 5 months

export interface Program {
  name: string;
  /** duration in weeks on the shared scale */
  weeks: number;
  /** duration in the client's own unit */
  duration: string;
  frequency?: string;
  audience?: string;
  note?: string;
}

const m = (months: number) => months * WEEKS_PER_MONTH;

export const contacts = {
  telegram: "https://t.me/beetroot_academy_ua_bot",
  phoneHref: "tel:+380931702777",
  phone: "+380 93 170 2777",
  emailHref: "mailto:hello@beetroot.academy",
  email: "hello@beetroot.academy",
};

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/beetrootacademy/" },
  { name: "Facebook", href: "https://www.facebook.com/beetroot.academy/" },
  { name: "TikTok", href: "https://www.tiktok.com/@beetrootacademy" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UCOcrOqMsIbkmGGDJKLqMi-g" },
];

// B-F015; audience from the client's course pages (audit/facts.json, audit/screens)
export const defencePrograms: Program[] = [
  { name: "Embedded Development", weeks: m(5), duration: "5 міс.", frequency: "3 рази на тиждень", audience: "Для спеціалістів", note: "Створено разом із defence tech компаніями" },
  { name: "SolidWorks Core", weeks: 12, duration: "12 тижнів", frequency: "2 рази на тиждень", audience: "Для спеціалістів" },
  { name: "Project Management у Defence Tech", weeks: 11, duration: "11 тижнів", frequency: "2 рази на тиждень", audience: "Для спеціалістів" },
  { name: "Drones Firmware", weeks: m(2), duration: "2 міс.", frequency: "2 рази на тиждень", audience: "Для інженерів з технічною базою" },
  { name: "Computer Vision: від пікселів до детектора", weeks: m(1.5), duration: "1,5 міс.", audience: "Для технічних спеціалістів" },
  { name: "Defence Tech для нетехнічних спеціалістів", weeks: m(1.5), duration: "1,5 міс.", frequency: "2 рази на тиждень", audience: "Без технічного бекграунду" },
];

// company.products_services, from the shortest to the longest
export const careerPrograms: Program[] = [
  { name: "ШІ для продуктивності", weeks: 5, duration: "5 тижнів", frequency: "2 години на день" },
  { name: "QA manual", weeks: m(2), duration: "2 міс.", frequency: "3 рази на тиждень" },
  { name: "Business Analysis в IT", weeks: m(3), duration: "3 міс.", frequency: "2 рази на тиждень" },
  { name: "Python Backend + AI", weeks: m(4), duration: "4 міс.", frequency: "3 рази на тиждень" },
  { name: "HR generalist: HR та recruitment", weeks: m(4), duration: "4 міс.", frequency: "3 рази на тиждень" },
  { name: "Digital marketing", weeks: m(4), duration: "4 міс.", frequency: "2 рази на тиждень" },
  { name: "Project Management в IT + ШІ", weeks: m(4), duration: "4 міс.", frequency: "2 рази на тиждень" },
  { name: "UI/UX дизайн", weeks: m(5), duration: "5 міс.", frequency: "3 рази на тиждень" },
];

export interface Workshop { name: string; days: number; format: string; }
// company.products_services; Agile: only the day count is published (EN site)
export const workshops: Workshop[] = [
  { name: "ШІ для розробників", days: 2, format: "2 дні × 3,5 год" },
  { name: "ШІ для продуктивності", days: 2, format: "2 дні × 3,5 год" },
  { name: "Green Coding", days: 2, format: "2 дні × 4 год" },
  { name: "Agile, Scrum та Kanban з ШІ", days: 4, format: "4 дні" },
];

export const introCourses = ["UI/UX", "Project Management", "QA Manual", "Python", "Front-end"];

// B-F010
export const partners = [
  "Sweden Sverige", "Government of Canada", "European Union (ESF)", "Мінцифри України", "IOM", "Jooble",
  "EPAM", "SoftServe", "UNDP", "UNFPA", "Pact", "ACTED", "Help",
];

export const routes = [
  { id: "defence-tech", name: "Defence Tech і dual use", count: "6 програм", range: "від 1,5 до 5 міс.", from: m(1.5), to: m(5) },
  { id: "career-it", name: "Старт кар'єри в IT", count: "8 програм", range: "від 5 тижнів до 5 міс.", from: 5, to: m(5) },
  { id: "teams", name: "Навчання для команд", count: "4 воркшопи", range: "від 2 днів", from: 2 / 7, to: 4 / 7 },
];

export const pct = (weeks: number) => `${Math.min(100, (weeks / SCALE_WEEKS) * 100).toFixed(2)}%`;
