import type { SkillLayer } from "./types";

/** Ordered from the surface (what users see) down to the base. */
export const skillLayers: SkillLayer[] = [
  {
    id: "frontend",
    name: { fa: "رابط کاربری", en: "Front-end" },
    description: {
      fa: "صفحه‌هایی که کاربر می‌بیند: واکنش‌گرا، فارسی و راست‌چین، سریع.",
      en: "What users see: responsive, right-to-left ready, fast.",
    },
    skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "PWA", "RTL UI"],
  },
  {
    id: "backend",
    name: { fa: "سرور و داده", en: "Back-end & data" },
    description: {
      fa: "API، دیتابیس و منطق کسب‌وکار؛ از حسابداری و فاکتور تا همگام‌سازی محصولات.",
      en: "APIs, databases and business logic, from invoices and accounting to product sync.",
    },
    skills: ["Cloudflare Workers", "Cloudflare D1", "SQL", "PHP", "MySQL", "Python", "REST APIs", "Webhooks"],
  },
  {
    id: "automation",
    name: { fa: "اتوماسیون و ربات", en: "Automation & bots" },
    description: {
      fa: "ربات‌هایی که کار تکراری را برمی‌دارند: انتشار، تمیز کردن کپشن، اعلان.",
      en: "Bots that take repetitive work away: publishing, caption cleaning, notifications.",
    },
    skills: ["Telegram Bot API", "Bale Bot API", "Cloudflare KV", "Cron jobs", "Regex text cleaning"],
  },
  {
    id: "growth",
    name: { fa: "سئو و رشد", en: "SEO & growth" },
    description: {
      fa: "دیده شدن در گوگل و تبدیل بازدید به سفارش.",
      en: "Getting found on Google and turning visits into orders.",
    },
    skills: ["Technical SEO", "Structured data", "Google Search Console", "Sitemaps", "Content strategy"],
  },
  {
    id: "tools",
    name: { fa: "ابزار و روش کار", en: "Tools & workflow" },
    description: {
      fa: "ابزارهایی که هر روز با آن‌ها کار می‌کنم.",
      en: "The tools I work with every day.",
    },
    skills: ["Git & GitHub", "VS Code / Cursor", "Claude Code", "AI agents", "Vercel", "Wrangler CLI", "Node test runner"],
  },
  {
    id: "engineering",
    name: { fa: "پایه‌ی مهندسی", en: "Engineering base" },
    description: {
      fa: "تحلیل مسئله، امکان‌سنجی، برآورد هزینه و مستندسازی فنی.",
      en: "Problem analysis, feasibility, cost estimation and technical documentation.",
    },
    skills: ["Systems design", "Data analysis", "GIS", "Feasibility studies", "Technical writing", "Project management"],
  },
];
