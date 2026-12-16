export type Status = 'live' | 'deploying' | 'demo' | 'in-progress';

export interface Link { label: string; href: string }

/** One box in an architecture flow. */
export interface Hop { name: string; sub: string; note: string }

/** A path through a system. A step with several hops runs them side by side. */
export interface Flow { name: string; steps: (Hop | Hop[])[] }

export interface Project {
  slug: string;
  name: string;
  tag: string;
  status: Status;
  statusLabel: string;
  summary: string;
  facts: { label: string; value: string }[];
  sections: { title: string; body: string }[];
  links: Link[];
  /** owner/name on GitHub, used to show the latest commit. */
  repo?: string;
  /** Used when GitHub can't be reached at build time. */
  snapshot?: { date: string; message: string; url: string };
  flows?: Flow[];
}

export interface Job { role: string; org: string; when: string; note: string }

export interface Certification {
  name: string;
  issuer: string;
  status: 'earned' | 'in-progress';
  when: string;
  href?: string;
}

export interface SkillGroup { group: string; items: string[] }
