import type { ConfigTemplate, LegacyTemplate, RegionConfig, SectionKey, Template } from "./types";
import { validateTemplate } from "./validate";
import { azure } from "./configs/azure";
import { aurora } from "./configs/aurora";

export * from "./types";
export { validateTemplate } from "./validate";

/** The original templates keep their hand-written layouts; they declare one "main" region. */
const singleRegion: RegionConfig = {
  id: "main",
  label: "Main",
  position: "left",
  width: 100,
  background: "transparent",
  text: "#14141a",
  body: "#404040",
  muted: "#737373",
  accent: "#000000",
  padding: [0, 0, 0, 0],
};

const legacy = (id: string, name: string, description: string): LegacyTemplate => ({
  kind: "legacy",
  id,
  name,
  description,
  thumbnail: `/templates/${id}.png`,
  features: { contact: false, display: false },
  regions: [singleRegion],
  fallbackRegion: "main",
  defaultRegions: {},
});

/** The default template. Always valid by construction; the safe fallback for everything else. */
export const DEFAULT_TEMPLATE_ID = "default";

const CANDIDATES: Template[] = [
  legacy("default", "Default", "Serif header, mono section rules and hairline skill chips"),
  legacy("minimal", "Minimal", "Clean typographic layout with hairline rules"),
  legacy("tile", "Tile", "Structured two-column editorial grid"),
  azure,
  aurora,
];

/** Validate every template once, on load. Invalid ones are dropped and logged, never thrown. */
function loadTemplates(candidates: Template[]): Template[] {
  const valid: Template[] = [];
  for (const t of candidates) {
    const problems = validateTemplate(t);
    if (problems.length) {
      console.error(`Template "${t?.id}" is invalid and was not loaded:\n - ${problems.join("\n - ")}`);
    } else {
      valid.push(t);
    }
  }
  if (!valid.some((t) => t.id === DEFAULT_TEMPLATE_ID)) {
    // Should be impossible, but never leave the app without a template.
    console.error("The default template failed validation; using a built-in single-region fallback.");
    valid.unshift(legacy("default", "Default", "Fallback"));
  }
  return valid;
}

export const TEMPLATES: Template[] = loadTemplates(CANDIDATES);

export const getTemplate = (id: string | null | undefined): Template | undefined =>
  TEMPLATES.find((t) => t.id === id);

/** Unknown, missing or invalid ids resolve to the default template instead of crashing. */
export const resolveTemplate = (id: string | null | undefined): Template =>
  getTemplate(id) ?? getTemplate(DEFAULT_TEMPLATE_ID)!;

/* ── Region helpers (pure) ──────────────────────────────── */

/** Regions a section may be placed in. Only regions the template defines, ever. */
export const acceptingRegions = (t: Template): RegionConfig[] => t.regions.filter((r) => r.accepts !== false);

interface RegionSubject {
  type: string;
  preset: string | null;
  region: string | null;
}

/** Stable key used for default regions and per-kind styles. */
export const sectionKey = (s: { type: string; preset: string | null }): SectionKey =>
  (s.type === "list" ? (s.preset ?? "custom") : s.type) as SectionKey;

/**
 * Where a section renders in this template. The saved region is never modified here:
 * if it names a region this template doesn't have, the fallback region is used, so
 * switching back to the original template restores the original placement.
 */
export function resolveRegion(s: RegionSubject, t: Template): string {
  const usable = (id: string | null | undefined) =>
    !!id && acceptingRegions(t).some((r) => r.id === id);
  if (s.region) return usable(s.region) ? s.region : t.fallbackRegion;
  const preferred = t.defaultRegions[sectionKey(s)];
  return usable(preferred) ? (preferred as string) : t.fallbackRegion;
}

/** The region a section is *offered* by default (used to preselect "Where should it go?"). */
export const defaultRegionFor = (key: SectionKey, t: Template): string => {
  const preferred = t.defaultRegions[key];
  return acceptingRegions(t).some((r) => r.id === preferred) ? (preferred as string) : t.fallbackRegion;
};

export type { ConfigTemplate };
