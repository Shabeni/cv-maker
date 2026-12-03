// Turns the app's existing data (details, work, education, skills, section items) into plain
// content the type components can draw. Reads the same stores the editor writes to.
import { cardId, data } from "$lib/state/index.svelte";
import { visibleContact } from "$lib/state/contact.svelte";
import { formatUrl, textAreaFormat } from "$lib/utils";
import { isStructuredLanguages, photo, type SectionState } from "$lib/state/layout.svelte";
import type { ContentType } from "./types";

export interface ListItem {
  blockId: string;
  text: string;
  href?: string;
}

interface EntryRow {
  id: string;
  title: string;
  org: string;
  meta: string;
  bullets: string[];
  text: string;
  href?: string;
  link?: { text: string; href: string };
}

const url = (u: string) => (/^https?:\/\//i.test(u) ? u : `https://${u}`);

/** Contact lines in the saved order; hidden, deleted and empty items never appear. */
export function contactItems(): ListItem[] {
  return visibleContact().map((c): ListItem => {
    const v = c.value;
    const blockId = `contact:${c.id}`;
    switch (c.kind) {
      case "website": return { blockId, text: formatUrl(v), href: url(v) };
      case "email": return { blockId, text: v, href: `mailto:${v}` };
      case "phone": return { blockId, text: v, href: `tel:${v.replace(/\s+/g, "")}` };
      case "github": return { blockId, text: `@${v}`, href: `https://github.com/${v}` };
      case "linkedin": return { blockId, text: formatUrl(v), href: url(v) };
      case "custom": {
        const text = c.label ? `${c.label}: ${v}` : v;
        return /^https?:\/\//i.test(v) ? { blockId, text, href: v } : { blockId, text };
      }
      default: return { blockId, text: v };
    }
  });
}

/** Item rows for chips / bullets / numbered / table, whatever the section's source is. */
export function itemsOf(sec: SectionState): ListItem[] {
  if (sec.type === "contact") return contactItems();
  if (sec.type === "skills") {
    return data.skills.map((s, i) => ({ blockId: `skill:${cardId(s, i)}`, text: s.name ?? "" }))
      .filter((item) => item.text.trim());
  }
  if (sec.preset === "languages" && sec.entries) {
    return sec.entries
      .map((entry) => ({ blockId: `item:${sec.id}:${entry.id}`, text: [entry.title?.trim(), entry.level?.trim()].filter(Boolean).join(" — ") }))
      .filter((item) => item.text);
  }
  return sec.items.map((text, i) => ({ blockId: `item:${sec.id}:${sec.itemIds?.[i] ?? i}`, text }))
    .filter((item) => item.text?.trim());
}

export const textBlockId = (sectionId: string) => sectionId === "summary" ? "summary-text" : `text:${sectionId}`;
export const entryTitleId = (sectionId: string, entryId: string) =>
  sectionId === "projects" ? `project:${entryId}` : `entry:${sectionId}:${entryId}:title`;
export const listItemLabel = (sectionId: string, fallback: string) =>
  sectionId === "skills" ? "Skill" : sectionId === "contact" ? "Contact item" : fallback;

/** Paragraph text for the "text" type (About, a custom text block, or a comma list). */
export function textOf(sec: SectionState, comma: boolean): string {
  if (sec.type === "summary") return data.details.about ?? "";
  if (comma) return itemsOf(sec).map((i) => i.text).join(", ");
  return sec.items[0] ?? "";
}

export const bulletLines = (desc?: string | null) =>
  (textAreaFormat(desc ?? "") ?? []).filter((l) => l?.trim());

function entryLink(value?: string): EntryRow["link"] {
  const text = value?.trim();
  if (!text) return;
  try {
    const parsed = new URL(url(text));
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return { text: text.replace(/^https?:\/\//i, ""), href: parsed.href };
    }
  } catch {
    // An unfinished or unsupported link does not leave an empty line in the entry.
  }
}

/** Normalise structured preset fields before any template draws them. */
export function presetEntriesOf(sec: SectionState): EntryRow[] {
  return (sec.entries ?? []).map((entry): EntryRow => ({
    id: entry.id,
    title: entry.title?.trim() ?? "",
    org: entry.org?.trim() ?? "",
    meta: sec.showDate === false ? "" : entry.date?.trim() ?? "",
    text: [entry.description, entry.contact, entry.relationship].map((field) => field?.trim()).filter(Boolean).join("\n"),
    bullets: (entry.bullets ?? "").split(/\r?\n/).map((line) => line.trim().replace(/^[-–—•*]\s+/, "")).filter(Boolean),
    link: entryLink(entry.link),
  })).filter((row) => row.title || row.org || row.meta || row.text || row.bullets.length || row.link);
}

export function entriesOf(sec: SectionState): EntryRow[] {
  switch (sec.type) {
    case "experience": return data.workExp.map((w, i) => ({
      id: cardId(w, i), title: w.title ?? "", org: w.company ?? "", meta: w.date ?? "", bullets: bulletLines(w.desc), text: "",
    }));
    case "education": return data.education.map((e, i) => ({
      id: cardId(e, i), title: e.qualification ?? "", org: e.institution ?? "", meta: e.date ?? "", bullets: [], text: "",
    }));
    case "projects": return data.projects.map((p, i) => ({
      id: cardId(p, i), title: p.name ?? "", org: p.link ? formatUrl(p.link) : "", meta: "", bullets: [],
      text: p.desc ?? "", href: p.link ? url(p.link) : undefined,
    }));
    default: return presetEntriesOf(sec);
  }
}

/** Whether a section has anything to draw (empty sections don't leave a stray heading). */
export function hasContent(sec: SectionState, type: ContentType, comma: boolean): boolean {
  if (type === "divider") return true;
  if (type === "photo") return !!photo.src;
  switch (sec.type) {
    case "summary": return !!textOf(sec, false).trim();
    case "experience": return data.workExp.length > 0;
    case "education": return data.education.length > 0;
    case "projects": return data.projects.length > 0;
    case "contact":
    case "skills": return itemsOf(sec).length > 0;
    default:
      if (type === "entry") return presetEntriesOf(sec).length > 0;
      return type === "text" ? !!textOf(sec, comma).trim() : itemsOf(sec).length > 0;
  }
}

/** Keep the original templates' list filtering, with support for structured entries. */
export const hasLegacyListContent = (sec: SectionState) =>
  sec.contentType === "entry" ? presetEntriesOf(sec).length > 0 : itemsOf(sec).length > 0;

export const usesLegacyChips = (sec: SectionState) =>
  sec.contentType === "chips" && (sec.preset === "interests" || (isStructuredLanguages(sec) && sec.display !== "bullets"));
