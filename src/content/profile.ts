import type { JourneyStep, Profile } from "./types";

/**
 * Personal details. Edit this file to change what the site says about you.
 * LINKEDIN_URL: replace with your real profile address.
 */
const LINKEDIN_URL = "https://www.linkedin.com/in/sinabourbour";

export const profile: Profile = {
  name: { fa: "سینا بوربور", en: "Sina Bourbour" },
  role: {
    fa: "مشاور مدیریت آب و فناوری آبیاری از راه دور؛ سازنده‌ی ابزارهای وب و اتوماسیون برای کسب‌وکارها",
    en: "Water management & remote irrigation technology consultant, building web tools and automation for businesses",
  },
  tagline: {
    fa: "از تراز میلی‌متری کف تا کد تمیز",
    en: "From millimetre-level floors to clean code",
  },
  bio: {
    fa: [
      "سلام، من سینا هستم. مهندس آبیاری و زهکشی‌ام و بیش از ده سال در پروژه‌های عمرانی و تأسیساتی مشاوره داده‌ام و در کنار آن، سال‌ها فروش آنلاین عمده داشته‌ام.",
      "هر جا در کارهایم کاری تکراری و وقت‌گیر دیدم، برایش ابزار ساختم: ربات‌هایی که پست تلگرام را تمیز و در چند کانال منتشر می‌کنند، سایت‌های فروشگاهی که خودکار با کانال‌ها هماهنگ می‌شوند و سرویسی به اسم «پست‌یار» که همین کار را برای فروشنده‌های دیگر انجام می‌دهد.",
      "الان در بوت‌کمپ «ساخت محصول با هوش مصنوعی» (AI Product Builder) هستم و کل مسیر ساخت یک محصول را با کمک ایجنت‌های هوش مصنوعی یاد می‌گیرم: از پیدا کردن مسئله و اعتبارسنجی ایده تا طراحی، ساخت، تست و رشد. همین سایت، پروژه‌ی اول این دوره است.",
    ],
    en: [
      "Hi, I'm Sina. I'm an irrigation & drainage engineer with more than ten years of consulting on civil and water projects, and alongside that I ran a wholesale online business for years.",
      "Wherever I found slow, repetitive work along the way, I built a tool for it: bots that clean Telegram posts and publish them to several channels, shop websites that sync themselves with those channels, and a service called PostYaar that does the same for other sellers.",
      "Right now I'm in the AI Product Builder bootcamp, learning the whole path of building a product with AI agents: finding the problem, validating the idea, design, building, testing and growth. This site is the course's first project.",
    ],
  },
  interests: {
    fa: [
      "اتوماسیون کارهای تکراری کسب‌وکار",
      "ربات‌های تلگرام و بله",
      "کار با ایجنت‌های هوش مصنوعی",
      "سئو و فروش آنلاین",
      "طراحی رابط کاربری فارسی و راست‌چین",
      "فناوری در صنعت ساختمان",
      "تحول دیجیتال در کشاورزی و مدیریت آب",
    ],
    en: [
      "Automating repetitive business work",
      "Telegram & Bale bots",
      "Working with AI agents",
      "SEO and online sales",
      "Persian, right-to-left UI design",
      "Technology in construction",
      "Digital transformation in agriculture & water",
    ],
  },
  availability: {
    roles: {
      fa: ["تحول دیجیتال", "مشاوره‌ی هوش مصنوعی", "مشاوره‌ی فناوری اطلاعات", "مهندسی آب", "مشاوره‌ی کشاورزی"],
      en: [
        "Digital transformation",
        "AI consulting",
        "IT consulting",
        "Water engineering",
        "Agriculture consulting",
      ],
    },
    note: {
      fa: "آماده‌ی همکاری دورکاری یا ترکیبی؛ تمام‌وقت، پاره‌وقت، قراردادی یا کارآموزی.",
      en: "Open to remote or hybrid work: full-time, part-time, contract or internship.",
    },
  },
  stats: [
    { value: "6", label: { fa: "پروژه‌ی واقعی", en: "real projects" } },
    { value: "4", label: { fa: "سرویس در حال کار", en: "services running" } },
    { value: "3", label: { fa: "کسب‌وکار پشتیبانی‌شده", en: "businesses served" } },
  ],
  email: "sinabourbour@gmail.com",
  socials: [
    {
      kind: "email",
      label: "Email",
      href: "mailto:sinabourbour@gmail.com",
      value: "sinabourbour@gmail.com",
    },
    {
      kind: "linkedin",
      label: "LinkedIn",
      href: LINKEDIN_URL,
      value: LINKEDIN_URL.replace("https://www.", ""),
    },
    {
      kind: "github",
      label: "GitHub",
      href: "https://github.com/sina4ever",
      value: "github.com/sina4ever",
    },
    {
      kind: "telegram",
      label: "Telegram",
      href: "https://t.me/PostYaar",
      value: "t.me/PostYaar",
    },
  ],
};

export const journey: JourneyStep[] = [
  {
    period: { fa: "۲۰۰۶ – ۲۰۱۶", en: "2006 – 2016" },
    title: {
      fa: "کارشناسی مهندسی آب و کارشناسی ارشد آبیاری و زهکشی",
      en: "B.Sc. Water Engineering & M.Sc. Irrigation and Drainage",
    },
    place: { fa: "دانشگاه آزاد اسلامی", en: "Islamic Azad University" },
    body: {
      fa: "پایه‌ی مهندسی: طراحی سیستم، تحلیل داده‌ی خاک و آب و نوشتن گزارش فنی. همین‌جا یاد گرفتم مسئله را دقیق تعریف کنم.",
      en: "The engineering base: system design, soil and water data analysis and technical reporting. This is where I learned to define a problem precisely.",
    },
  },
  {
    period: { fa: "۲۰۱۱ – اکنون", en: "2011 – now" },
    title: {
      fa: "مشاور مدیریت آب و فناوری آبیاری از راه دور",
      en: "Water management & remote irrigation technology consultant",
    },
    place: { fa: "شرکت‌های مهندسین مشاور و پروژه‌های مستقل", en: "Consulting engineering firms & independent projects" },
    body: {
      fa: "طراحی و بهینه‌سازی سیستم‌های آب، تحول دیجیتال کشاورزی، امکان‌سنجی و برآورد هزینه برای پروژه‌های عمرانی و آب؛ بیشتر به‌صورت دورکاری.",
      en: "Designing and optimising water systems, digital transformation in agriculture, feasibility studies and cost estimates for civil and water projects, mostly remote.",
    },
  },
  {
    period: { fa: "۲۰۱۴ – اکنون", en: "2014 – now" },
    title: { fa: "فروش آنلاین عمده (برند چارقد)", en: "Wholesale online sales (Charghaad brand)" },
    body: {
      fa: "فروش شال و روسری از طریق کانال‌های تلگرام، بله و اینستاگرام. دیدم چقدر از وقت فروشنده صرف کپی و تمیز کردن پست می‌شود.",
      en: "Selling scarves through Telegram, Bale and Instagram channels. I saw how much of a seller's time goes into copying and cleaning posts.",
    },
  },
  {
    period: { fa: "۲۰۱۶ – اکنون", en: "2016 – now" },
    title: { fa: "دانشجوی دکتری آبیاری و زهکشی", en: "Ph.D. candidate, Irrigation and Drainage" },
    place: { fa: "دانشگاه آزاد اسلامی", en: "Islamic Azad University" },
    body: {
      fa: "آزمون جامع را در ۲۰۱۸ پشت سر گذاشتم؛ علاقه‌ام به داده و مدل‌سازی از اینجا جدی شد.",
      en: "Passed the comprehensive exam in 2018; my interest in data and modelling became serious here.",
    },
  },
  {
    period: { fa: "۲۰۲۶", en: "2026" },
    title: { fa: "ساختن با هوش مصنوعی", en: "Building with AI" },
    body: {
      fa: "با کمک ایجنت‌های هوش مصنوعی اولین ربات‌ها، سایت‌ها و سرویس پست‌یار را ساختم و روی Cloudflare منتشر کردم.",
      en: "With AI agents as pair programmers I built my first bots, websites and the PostYaar service, and shipped them on Cloudflare.",
    },
  },
  {
    period: { fa: "اکنون", en: "Now" },
    title: { fa: "بوت‌کمپ ساخت محصول با هوش مصنوعی", en: "AI Product Builder bootcamp" },
    body: {
      fa: "ایجنتیک کدینگ، توسعه‌ی مبتنی بر مشخصات (SDD)، اعتبارسنجی ایده، نوشتن PRD، اصول UI/UX، دیپلوی، تست و رشد محصول. همین سایت، پروژه‌ی اول بوت‌کمپ است.",
      en: "Agentic coding, spec-driven development (SDD), idea validation, PRDs, UI/UX, deployment, testing and product growth. This site is the bootcamp's first project.",
    },
    current: true,
  },
];
