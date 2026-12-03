export interface CardIdentity {
  id?: string;
}

export interface WorkExp extends CardIdentity {
  company?: string | null;
  title?: string | null;
  date?: string | null;
  desc?: string | null;
}

export interface Details {
  name?: string | null;
  about?: string | null;
  email?: string | null;
  phone?: string | null;
  location?: string | null;
  website?: string | null;
  github?: string | null;
  linkedin?: string | null;
  role?: string | null;
}

export interface Education extends CardIdentity {
  institution?: string | null;
  date?: string | null;
  qualification?: string | null;
  gpa?: string | null;
}

export interface Project extends CardIdentity {
  name?: string | null;
  desc?: string | null;
  link?: string | null;
}

export interface Skill extends CardIdentity {
  name?: string | null;
  icon?: string | null;
}

/** The six built-in contact fields, plus user-defined "custom" items. */
export type ContactKind = "email" | "phone" | "location" | "website" | "github" | "linkedin" | "custom";

/**
 * One row of the Contact section. Built-in kinds keep their value in `details[kind]`
 * (so existing data and CVs keep working); custom items carry their own label + value.
 * Array order is the display order; a kind that is absent from the array was deleted.
 */
export interface ContactEntry {
  id: string;
  kind: ContactKind;
  hidden: boolean;
  label?: string;
  value?: string;
}

export interface State {
  details: Details;
  /** Order / hidden / deleted state of the contact items. Missing in old CVs: use defaults. */
  contact: ContactEntry[];
  workExp: WorkExp[];
  education: Education[];
  projects: Project[];
  skills: Skill[];
}

export type ListsData = "workExp" | "education" | "projects" | "skills";
