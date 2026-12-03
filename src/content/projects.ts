import type { Localized } from "@/i18n/config";
import type { Project, ProjectCategory, ProjectStatus } from "./types";

export const categoryLabels: Record<ProjectCategory, Localized> = {
  automation: { fa: "اتوماسیون و ربات", en: "Automation & bots" },
  web: { fa: "وب‌سایت", en: "Websites" },
};

export const statusLabels: Record<ProjectStatus, Localized> = {
  live: { fa: "در حال کار", en: "Live" },
  demo: { fa: "دموی آنلاین", en: "Live demo" },
  "in-progress": { fa: "در حال توسعه", en: "In progress" },
};

export const projects: Project[] = [
  {
    slug: "postyaar",
    title: { fa: "پست‌یار", en: "PostYaar" },
    summary: {
      fa: "سرویس اشتراکی که پست کانال عمده‌فروش را می‌گیرد، کپشن را تمیز می‌کند و خودکار در تلگرام، بله، روبیکا، ایتا و سایت فروشنده منتشر می‌کند.",
      en: "A subscription service that takes a wholesaler's channel post, cleans the caption and publishes it to the seller's Telegram, Bale, Rubika, Eitaa and website automatically.",
    },
    problem: {
      fa: "فروشنده‌های آنلاین هر روز ده‌ها پست را دستی از کانال عمده‌فروش کپی، اسم و شماره‌ی منبع را پاک و در چند کانال منتشر می‌کنند.",
      en: "Online resellers copy dozens of posts a day by hand from wholesaler channels, strip the source's name and number, and republish them across channels.",
    },
    result: {
      fa: "یک پنل کامل با ورود از طریق ربات، مدیریت کانال‌ها، زمان‌بندی انتشار، پنل ادمین، ویترین آنلاین، حسابداری و تیکت پشتیبانی. نسخه‌ی نمایشی دوزبانه روی Vercel بالا است. پست‌یار از دل «پل انتشار خودکار» درآمد؛ ابزاری که اول برای کسب‌وکارهای خودم ساختم.",
      en: "A full panel with bot-based login, channel management, scheduled publishing, an admin panel, an online storefront, accounting and support tickets. A bilingual demo runs on Vercel. PostYaar grew out of the auto-publisher bridge I first built for my own businesses.",
    },
    role: {
      fa: "ایده، طراحی محصول، معماری و پیاده‌سازی (با کمک ایجنت‌های هوش مصنوعی)",
      en: "Idea, product design, architecture and implementation (with AI agents)",
    },
    highlights: {
      fa: [
        "انتشار هم‌زمان در چهار پیام‌رسان: تلگرام، بله، روبیکا و ایتا، با امکان زمان‌بندی",
        "بک‌اند روی Cloudflare Workers و دیتابیس D1 بدون سرور اختصاصی",
        "پنل PWA تک‌صفحه‌ای بدون فریم‌ورک، با CSP سخت‌گیرانه و بدون innerHTML برای متن کاربر",
        "ورود با کد یک‌بارمصرف ۸ رقمی از ربات، محدودیت نرخ درخواست و هشدار به ادمین",
        "ماژول حسابداری: فاکتور، چک، گزارش و تاریخ شمسی",
        "تیکت پشتیبانی که از داخل تلگرام و بله هم جواب داده می‌شود",
        "تست خودکار برای ورود، ویترین، حسابداری و پشتیبانی",
      ],
      en: [
        "Publishes to four messengers at once (Telegram, Bale, Rubika and Eitaa), with scheduling",
        "Back end on Cloudflare Workers and D1, with no dedicated server",
        "Framework-free single-page PWA panel with a strict CSP and no innerHTML for user text",
        "Login with one-time 8-digit codes from the bot, rate limiting and admin alerts",
        "Accounting module: invoices, cheques, reports and Persian (Jalali) dates",
        "Support tickets that can also be answered from inside Telegram and Bale",
        "Automated tests for login, storefront, accounting and support",
      ],
    },
    category: "automation",
    status: "demo",
    year: 2026,
    stack: ["JavaScript", "Cloudflare Workers", "Cloudflare D1", "SQL", "PWA", "Telegram Bot API", "Bale Bot API", "Rubika Bot API", "Eitaa API", "sql.js", "Vercel"],
    liveUrl: "https://postyaar-demo.vercel.app",
    accent: "#e5482d",
    featured: true,
  },
  {
    slug: "caption-cleaner-bot",
    title: { fa: "ربات تمیزکننده‌ی کپشن", en: "Caption cleaner bot" },
    summary: {
      fa: "رباتی که پست‌های عمده‌فروش را می‌خواند، نام برند و راه تماس منبع را حذف و قیمت و تعداد را یک‌دست می‌کند.",
      en: "A bot that reads wholesaler posts, removes the source brand and contact details, and normalises price and pack size.",
    },
    problem: {
      fa: "هر عمده‌فروش کپشن را به شکل خودش می‌نویسد؛ پاک‌سازی دستی هر پست چند دقیقه وقت می‌گرفت و خطا داشت.",
      en: "Every wholesaler writes captions differently; cleaning each post by hand took minutes and caused mistakes.",
    },
    result: {
      fa: "پست‌ها در چند ثانیه تمیز و با هدر و فوتر مخصوص هر کانال آماده‌ی انتشار می‌شوند.",
      en: "Posts are cleaned in seconds and get the right header and footer for each channel.",
    },
    role: { fa: "تعریف قوانین، پیاده‌سازی و استقرار", en: "Rules design, implementation and deployment" },
    highlights: {
      fa: [
        "ده‌ها قانون پاک‌سازی متن فارسی با Regex (نام‌های ممنوع، لینک، شماره، ایموجی)",
        "تبدیل عدد نوشتاری و انگلیسی به رقم فارسی",
        "یک‌دست کردن خط تعداد («جین X عددی») و خط قیمت",
        "هدر و فوتر جدا برای هر کانال و هر پیام‌رسان",
      ],
      en: [
        "Dozens of Persian text-cleaning rules in regex (banned names, links, numbers, emoji)",
        "Converts written and Latin numbers to Persian digits",
        "Normalises the pack-size line and the price line",
        "Separate header and footer per channel and per messenger",
      ],
    },
    category: "automation",
    status: "live",
    year: 2026,
    stack: ["JavaScript", "Cloudflare Workers", "Telegram Bot API", "Regex"],
    accent: "#2f6fbd",
  },
  {
    slug: "telegram-bale-bridge",
    title: { fa: "پل انتشار خودکار تلگرام به بله، روبیکا و ایتا", en: "Telegram to Bale, Rubika & Eitaa auto-publisher" },
    summary: {
      fa: "هر پستی که در کانال تلگرام منتشر شود، همان لحظه و با ترتیب درست در کانال‌های بله، روبیکا و ایتا هم منتشر می‌شود؛ آلبوم عکس هم.",
      en: "Every post in a Telegram channel is published instantly and in order to the matching Bale, Rubika and Eitaa channels, albums included.",
    },
    problem: {
      fa: "کسب‌وکار باید هم‌زمان در چهار پیام‌رسان (تلگرام، بله، روبیکا و ایتا) حضور داشته باشد و انتشار دوباره‌ی دستی هر پست وقت‌گیر بود. سرور مجازی هم هزینه داشت.",
      en: "The business had to be present on four messengers at once (Telegram, Bale, Rubika and Eitaa), and republishing every post by hand was slow. A VPS was also too expensive.",
    },
    result: {
      fa: "برای دو کسب‌وکار (شمال اسکرید و چارقد) راه‌اندازی شده و با هزینه‌ی صفر روی Cloudflare کار می‌کند. همین ابزار داخلی بعدها هسته‌ی پست‌یار شد؛ پست‌یار همین کار را به‌صورت سرویس برای فروشنده‌های دیگر انجام می‌دهد.",
      en: "Running for two businesses (Shomal Screed and Charghaad) at zero hosting cost on Cloudflare. This in-house tool later became the core of PostYaar, which offers the same job as a service to other sellers.",
    },
    role: { fa: "طراحی و پیاده‌سازی", en: "Design and implementation" },
    highlights: {
      fa: [
        "یک پست در تلگرام، انتشار هم‌زمان در سه پیام‌رسان داخلی: بله، روبیکا و ایتا",
        "نگه داشتن آلبوم عکس در KV و ارسال یکجا بعد از ۶ ثانیه",
        "وب‌هوک با یک اتصال هم‌زمان تا ترتیب پست‌ها حفظ شود",
        "فوتر جدا برای نسخه‌ی بله",
      ],
      en: [
        "One Telegram post, published at once to three local messengers: Bale, Rubika and Eitaa",
        "Buffers photo albums in KV and sends them together after 6 seconds",
        "Webhook limited to one connection to keep post order",
        "A separate footer for the Bale copy",
      ],
    },
    category: "automation",
    status: "live",
    year: 2026,
    stack: ["JavaScript", "Cloudflare Workers", "Cloudflare KV", "Telegram Bot API", "Bale Bot API", "Rubika Bot API", "Eitaa API"],
    accent: "#1f8a70",
  },
  {
    slug: "charghaad-shop",
    title: { fa: "فروشگاه عمده‌ی چارقد", en: "Charghaad wholesale shop" },
    summary: {
      fa: "فروشگاه اینترنتی شال و روسری بدون وردپرس که محصولاتش خودکار از کانال‌های تلگرام همگام می‌شود.",
      en: "A WordPress-free scarf shop whose products sync automatically from Telegram channels.",
    },
    problem: {
      fa: "محصولات هر روز در کانال تلگرام می‌آمدند و بردن دستی‌شان به سایت عملاً ممکن نبود.",
      en: "New products appeared in the Telegram channel every day, and copying them to a website by hand was not realistic.",
    },
    result: {
      fa: "سایت زنده با سبد خرید بر اساس جین (بسته)، دکمه‌های سفارش سریع و داده‌ی ساختاریافته برای گوگل.",
      en: "A live site with a pack-based cart, quick-order buttons and structured data for Google.",
    },
    role: { fa: "طراحی، پیاده‌سازی و سئو", en: "Design, implementation and SEO" },
    highlights: {
      fa: [
        "همگام‌سازی خودکار پست‌های تلگرام با محصولات سایت",
        "سبد خرید عمده: قیمت = تعداد جین × قیمت هر عدد",
        "دکمه‌ی سفارش سریع با پیام آماده در تلگرام، واتساپ و بله",
        "رفع هشدارهای داده‌ی ساختاریافته در Search Console و نقشه‌ی سایت",
      ],
      en: [
        "Automatic sync of Telegram posts into shop products",
        "Wholesale cart: price = packs × per-piece price",
        "Quick-order buttons with a prefilled message on Telegram, WhatsApp and Bale",
        "Fixed Search Console structured-data warnings and built the sitemap",
      ],
    },
    category: "web",
    status: "live",
    year: 2026,
    stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "Schema.org"],
    liveUrl: "https://charghaad.ir",
    accent: "#b0457a",
  },
  {
    slug: "screedyar",
    title: { fa: "اسکریدیار", en: "ScreedYar" },
    summary: {
      fa: "بازار آنلاین ابزار و مصالح اسکرید‌کارها؛ از پره‌ی ماله پروانه تا الیاف بتن، با مدل استعلام قیمت.",
      en: "An online marketplace for screed contractors' tools and materials, from power-trowel blades to concrete fibres, with a price-inquiry model.",
    },
    problem: {
      fa: "پیمانکار اسکرید برای هر قطعه باید چند تأمین‌کننده‌ی پراکنده را پیدا کند و سایت جامعی در این حوزه نبود.",
      en: "Screed contractors had to chase several scattered suppliers for each part, and no complete site existed in this niche.",
    },
    result: {
      fa: "کاتالوگ سریع و ایستا که از یک شیت اکسل ساخته می‌شود و با یک دستور به‌روز می‌شود.",
      en: "A fast static catalogue generated from a spreadsheet and updated with one command.",
    },
    role: { fa: "ایده، طراحی و پیاده‌سازی", en: "Idea, design and implementation" },
    highlights: {
      fa: [
        "ابزار تبدیل شیت محصولات به داده‌ی سایت (sheet-to-data)",
        "رندر صفحه‌ها با جاوااسکریپت ساده و بدون فریم‌ورک",
        "سئوی فنی: canonical، نقشه‌ی سایت و ریدایرکت‌ها",
        "واترمارک ملایم روی عکس‌ها",
      ],
      en: [
        "A tool that turns the product sheet into site data (sheet-to-data)",
        "Pages rendered with plain JavaScript, no framework",
        "Technical SEO: canonical URLs, sitemap and redirects",
        "Soft watermarking on product photos",
      ],
    },
    category: "web",
    status: "in-progress",
    year: 2026,
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "SEO"],
    liveUrl: "https://screedyar.ir",
    accent: "#d38b12",
  },
  {
    slug: "shomal-screed",
    title: { fa: "سایت شمال اسکرید", en: "Shomal Screed website" },
    summary: {
      fa: "سایت معرفی یک مجری کفسازی با پوکه اسکرید، با تمرکز بر سئوی محلی.",
      en: "Website for a pumice-screed flooring contractor, focused on local SEO.",
    },
    problem: {
      fa: "مشتری‌ها کفساز را در گوگل جست‌وجو می‌کنند و کسب‌وکار حضور درستی در نتایج نداشت.",
      en: "Clients search Google for flooring contractors, and the business had no proper presence in the results.",
    },
    result: {
      fa: "سایت سبک با صفحه‌ی خدمات و مناطق، ثبت در گوگل و محتوای منظم برای ریلز و کانال.",
      en: "A light site with service and area pages, Google listing and a steady content plan for reels and channels.",
    },
    role: { fa: "بازطراحی، محتوا و سئو", en: "Redesign, content and SEO" },
    highlights: {
      fa: ["صفحه‌های خدمات و شهرهای تحت پوشش", "سئوی محلی و ثبت کسب‌وکار در گوگل", "ربات انتشار خودکار کانال‌ها"],
      en: ["Service pages and covered cities", "Local SEO and Google business listing", "Automatic channel publishing bot"],
    },
    category: "web",
    status: "live",
    year: 2026,
    stack: ["HTML", "CSS", "JavaScript", "SEO"],
    liveUrl: "https://www.shomalscreed.ir",
    accent: "#27467a",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
