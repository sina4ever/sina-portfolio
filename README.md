# پورتفولیوی سینا بوربور

وب‌سایت پورتفولیوی شخصی، پروژه‌ی اول بوت‌کمپ. ساخته‌شده با **Next.js 16 (App Router)**، **React 19** و **TypeScript**، بدون هیچ کتابخانه‌ی UI و بدون کلید یا سرویس بیرونی.

ایده‌ی طراحی: «از تراز میلی‌متری کف تا کد تمیز». کاغذ میلی‌متری، خط تراز لیزری، برش لایه‌های کف و شماره‌ی برگ نقشه (A-01، P-01) زبان بصری سایت را می‌سازند و کار کفسازی را به برنامه‌نویسی وصل می‌کنند.

## امکانات

- بخش‌های **معرفی** (بیو، مسیر یادگیری، علاقه‌مندی‌ها)، **مهارت‌ها** (به شکل لایه‌های کف)، **پروژه‌ها** (با فیلتر دسته و صفحه‌ی جزئیات برای هر پروژه) و **تماس** (لینک‌ها، کپی ایمیل، فرم پیام)
- دوزبانه: فارسی راست‌چین (پیش‌فرض) و انگلیسی چپ‌چین، با آدرس جدا `/fa` و `/en`
- حالت تاریک و روشن (با احترام به تنظیم سیستم و ذخیره‌ی انتخاب کاربر)
- کاملاً واکنش‌گرا برای موبایل، تبلت و دسکتاپ؛ منوی موبایل
- صفحه‌های ایستا (Static) برای سرعت؛ متادیتا، `sitemap.xml` و `robots.txt` برای سئو
- دسترس‌پذیری: لینک «رفتن به محتوا»، `aria` روی کنترل‌ها، احترام به `prefers-reduced-motion`

## اجرا

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

برای انتشار، متغیر `NEXT_PUBLIC_SITE_URL` را برابر آدرس نهایی سایت بگذارید (برای sitemap و متادیتا).

## ساختار پروژه

```
src/
├─ app/
│  ├─ [lang]/                 همه‌ی صفحه‌ها زیر زبان (fa | en)
│  │  ├─ layout.tsx           html، فونت‌ها، هدر و فوتر، متادیتا
│  │  ├─ page.tsx             صفحه‌ی اصلی (کنار هم گذاشتن بخش‌ها)
│  │  ├─ not-found.tsx
│  │  └─ projects/[slug]/     صفحه‌ی جزئیات هر پروژه (ایستا)
│  ├─ globals.css             توکن‌های رنگ، تم تاریک، کلاس‌های مشترک
│  ├─ sitemap.ts · robots.ts · icon.svg
├─ content/                   «داده»ی سایت: پروفایل، مسیر، مهارت‌ها، پروژه‌ها
├─ i18n/                      تنظیم زبان‌ها و دیکشنری متن‌های رابط
├─ components/
│  ├─ layout/                 هدر، فوتر، تغییر زبان، تغییر تم
│  ├─ sections/               Hero، About، Skills، Projects، Contact
│  └─ ui/                     اجزای کوچک قابل استفاده‌ی دوباره
├─ lib/                       ثابت‌ها و ابزارهای کوچک
└─ proxy.ts                   هدایت `/` به زبان مناسب
```

**اصل اصلی:** محتوا از نمایش جداست. برای افزودن پروژه‌ی جدید فقط یک شیء به `src/content/projects.ts` اضافه می‌شود؛ کارت، فیلتر، صفحه‌ی جزئیات و sitemap خودکار ساخته می‌شوند. همه‌ی متن‌های محتوا نوع `Localized` دارند، پس TypeScript نمی‌گذارد ترجمه‌ای جا بیفتد.

## تکنولوژی‌ها

Next.js 16 · React 19 · TypeScript · CSS Modules · next/font (Vazirmatn، JetBrains Mono) · ESLint

---

**English:** Personal portfolio of Sina Bourbour, built with Next.js 16 App Router and TypeScript. Bilingual (Persian RTL / English), dark mode, fully responsive, statically generated. Content lives in `src/content`, UI strings in `src/i18n`, and every section is its own component.
