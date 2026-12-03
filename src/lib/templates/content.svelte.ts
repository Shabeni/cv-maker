// Turns the app's existing data (details, work, education, skills, section items) into plain
// content the type components can draw. Reads the same stores the editor writes to.
import { data } from "$lib/state/index.svelte";
import { formatUrl, textAreaFormat } from "$lib/utils";
import { photo, type SectionState } from "$lib/state/layout.svelte";
import type { ContentType } from "./types";

export interface ListItem {
  text: string;
  href?: string;
}

const url = (u: string) => (/^https?:\/\//i.test(u) ? u : `https://${u}`);

/** Contact lines, in the order the Figma design shows them. */
export function contactItems(): ListItem[] {
  const d = data.details;
  const out: ListItem[] = [];
  if (d.website) out.push({ text: formatUrl(d.website), href: url(d.website) });
  if (d.email) out.push({ text: d.email, href: `mailto:${d.email}` });
  if (d.phone) out.push({ text: d.phone, href: `tel:${d.phone.replace(/\s+/g, "")}` });
  if (d.location) out.push({ text: d.location });
  if (d.github) out.push({ text: `@${d.github}`, href: `https://github.com/${d.github}` });
  if (d.linkedin) out.push({ text: formatUrl(d.linkedin), href: url(d.linkedin) });
  return out;
}

/** Item rows for chips / bullets / numbered / table, whatever the section's source is. */
export function itemsOf(sec: SectionState): ListItem[] {
  if (sec.type === "contact") return contactItems();
  if (sec.type === "skills") {
    return data.skills.filter((s) => s.name?.trim()).map((s) => ({ text: s.name as string }));
  }
  return sec.items.filter((i) => i?.trim()).map((text) => ({ text }));
}

/** Paragraph text for the "text" type (About, a custom text block, or a comma list). */
export function textOf(sec: SectionState, comma: boolean): string {
  if (sec.type === "summary") return data.details.about ?? "";
  if (comma) return itemsOf(sec).map((i) => i.text).join(", ");
  return sec.items[0] ?? "";
}

export const bulletLines = (desc?: string | null) =>
  (textAreaFormat(desc ?? "") ?? []).filter((l) => l?.trim());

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
    default: return type === "text" ? !!textOf(sec, comma).trim() : itemsOf(sec).length > 0;
  }
}
