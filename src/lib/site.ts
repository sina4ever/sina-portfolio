/** Public address of the deployed site; set NEXT_PUBLIC_SITE_URL when deploying. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sinabourbour-portfolio.vercel.app";

export const sectionIds = {
  about: "about",
  skills: "skills",
  projects: "projects",
  contact: "contact",
} as const;
