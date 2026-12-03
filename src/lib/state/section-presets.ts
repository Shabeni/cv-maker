import type { ContentType, SectionKey } from "$lib/templates/types";

type FieldKey = "title" | "org" | "link" | "contact" | "relationship" | "description" | "bullets" | "level";

export type PresetEntry = Partial<Record<FieldKey | "date", string>> & { id: string };

interface PresetField {
  key: FieldKey;
  label: string;
  placeholder?: string;
  multiline?: boolean;
}

export interface SectionPreset {
  key: SectionKey;
  title: string;
  type: ContentType;
  fields?: readonly PresetField[];
}

export const SECTION_PRESETS: readonly SectionPreset[] = [
  { key: "languages", title: "Languages", type: "chips", fields: [
    { key: "title", label: "Language", placeholder: "English" },
    { key: "level", label: "Level (optional)", placeholder: "Fluent" },
  ] },
  { key: "certifications", title: "Certifications", type: "entry", fields: [
    { key: "title", label: "Name" },
    { key: "org", label: "Issuer" },
    { key: "link", label: "Link (optional)", placeholder: "https://…" },
  ] },
  { key: "awards", title: "Awards", type: "entry", fields: [
    { key: "title", label: "Title" },
    { key: "org", label: "Issuer (optional)" },
    { key: "description", label: "Description (optional)", multiline: true },
  ] },
  { key: "volunteering", title: "Volunteering", type: "entry", fields: [
    { key: "title", label: "Role" },
    { key: "org", label: "Organization" },
    { key: "bullets", label: "Bullet points", placeholder: "One point per line", multiline: true },
  ] },
  { key: "publications", title: "Publications", type: "entry", fields: [
    { key: "title", label: "Title" },
    { key: "org", label: "Publisher" },
    { key: "link", label: "Link (optional)", placeholder: "https://…" },
  ] },
  { key: "references", title: "References", type: "entry", fields: [
    { key: "title", label: "Name" },
    { key: "org", label: "Job title and company" },
    { key: "contact", label: "Email or phone (optional)" },
    { key: "relationship", label: "Relationship (optional)" },
  ] },
  { key: "interests", title: "Interests", type: "chips" },
];

export const sectionPreset = (key: string | null | undefined) =>
  SECTION_PRESETS.find((p) => p.key === key);

let uid = 0;
export const newPresetEntry = (): PresetEntry => ({ id: `${Date.now().toString(36)}-${uid++}` });
