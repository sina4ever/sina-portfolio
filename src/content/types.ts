import type { Localized } from "@/i18n/config";

export type SocialKind = "email" | "github" | "linkedin" | "telegram" | "website";

export interface SocialLink {
  kind: SocialKind;
  label: string;
  href: string;
  /** Text shown and copied, e.g. the email address or handle. */
  value: string;
}

export interface Profile {
  name: Localized;
  role: Localized;
  tagline: Localized;
  bio: Localized<string[]>;
  interests: Localized<string[]>;
  /** Roles and work types the person is open to (from LinkedIn "Open to work"). */
  availability: { roles: Localized<string[]>; note: Localized };
  stats: { value: string; label: Localized }[];
  socials: SocialLink[];
  email: string;
}

export interface JourneyStep {
  period: Localized;
  title: Localized;
  place?: Localized;
  body: Localized;
  current?: boolean;
}

export interface SkillLayer {
  id: string;
  name: Localized;
  description: Localized;
  skills: string[];
}

export type ProjectCategory = "automation" | "web";

export type ProjectStatus = "live" | "demo" | "in-progress";

export interface Project {
  slug: string;
  title: Localized;
  summary: Localized;
  problem: Localized;
  result: Localized;
  role: Localized;
  highlights: Localized<string[]>;
  category: ProjectCategory;
  status: ProjectStatus;
  year: number;
  stack: string[];
  liveUrl?: string;
  sourceUrl?: string;
  /** Accent used for the card's drawing; any CSS color. */
  accent: string;
  featured?: boolean;
}
