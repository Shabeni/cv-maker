// Presentation + structure state for the resume: typography, spacing, page breaks,
// section order / visibility / names, and per-block overrides from the preview editor.
// Resume *content* still lives in `data` (index.svelte.ts); nothing here changes it.

/* ── Typography ─────────────────────────────────────────── */
export type FontKey = "instrument-sans" | "dm-sans" | "instrument-serif" | "geist-mono";

export const FONT_FAMILIES: Record<FontKey, { label: string; css: string }> = {
  "instrument-sans": { label: "Instrument Sans", css: '"Instrument Sans", ui-sans-serif, system-ui, sans-serif' },
  "dm-sans": { label: "DM Sans", css: '"DM Sans", ui-sans-serif, system-ui, sans-serif' },
  "instrument-serif": { label: "Instrument Serif", css: '"Instrument Serif", Georgia, serif' },
  "geist-mono": { label: "Geist Mono", css: '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace' },
};

export type SizeKey = "small" | "medium" | "large";
export const SIZE_SCALE: Record<SizeKey, number> = { small: 0.92, medium: 1, large: 1.08 };

/* ── Spacing ────────────────────────────────────────────── */
export interface Spacing {
  mt: number; mb: number; ml: number; mr: number; // page margins, mm
  section: number; // px between sections
  entry: number; // px between entries
  bullet: number; // px between bullet points
  title: number; // px from section title to content
  lineHeight: number; // 1.0 – 2.0
}
export type SpacingKey = keyof Spacing;
export type PresetKey = "compact" | "normal" | "relaxed";

export const PRESETS: Record<PresetKey, Spacing> = {
  compact: { mt: 8, mb: 8, ml: 8, mr: 8, section: 16, entry: 8, bullet: 2, title: 8, lineHeight: 1.35 },
  normal: { mt: 12, mb: 12, ml: 12, mr: 12, section: 24, entry: 12, bullet: 4, title: 12, lineHeight: 1.5 },
  relaxed: { mt: 16, mb: 16, ml: 16, mr: 16, section: 32, entry: 16, bullet: 6, title: 14, lineHeight: 1.65 },
};

export const SPACING_LIMITS: Record<SpacingKey, [number, number, number]> = {
  // [min, max, step]
  mt: [0, 40, 1], mb: [0, 40, 1], ml: [0, 40, 1], mr: [0, 40, 1],
  section: [0, 64, 1], entry: [0, 40, 1], bullet: [0, 20, 1], title: [0, 32, 1],
  lineHeight: [1, 2, 0.05],
};

/* ── Sections ───────────────────────────────────────────── */
export type SectionType = "summary" | "experience" | "education" | "skills" | "projects" | "list";

export interface SectionState {
  id: string;
  type: SectionType;
  /** User-chosen name; null = use the default. List sections always carry a title. */
  title: string | null;
  defaultTitle: string;
  hidden: boolean;
  pageBreak: boolean;
  /** Bullet points (list sections only). */
  items: string[];
}

export const SECTION_PRESETS = [
  "Languages", "Certifications", "Awards", "Volunteering", "Publications", "References", "Interests",
] as const;

const BUILTIN: Array<[string, SectionType, string]> = [
  ["summary", "summary", "About"],
  ["experience", "experience", "Work Experience"],
  ["education", "education", "Education"],
  ["skills", "skills", "Skills"],
  ["projects", "projects", "Projects"],
];

const defaultSections = (): SectionState[] =>
  BUILTIN.map(([id, type, defaultTitle]) => ({
    id, type, title: null, defaultTitle, hidden: false, pageBreak: false, items: [],
  }));

/** Heading each template used before sections became renameable. */
export const TEMPLATE_TITLES: Record<string, Partial<Record<SectionType, string>>> = {
  default: { summary: "Summary", experience: "Work Experience", education: "Education", skills: "Technical Expertise", projects: "Featured Projects" },
  minimal: { summary: "Summary", experience: "Work Experience", education: "Education", skills: "Skills", projects: "Projects" },
  tile: { summary: "Summary", experience: "Work Experience", education: "Education", skills: "Skills", projects: "Projects" },
};

/* ── Per-block overrides (preview editor) ───────────────── */
export interface BlockStyle {
  font?: FontKey;
  size?: number; // px
  bold?: boolean;
  italic?: boolean;
  align?: "left" | "center" | "right";
}

/* ── State ──────────────────────────────────────────────── */
export const layout = $state({
  fontFamily: "instrument-sans" as FontKey,
  fontSize: "medium" as SizeKey,
  spacing: { ...PRESETS.normal } as Spacing,
  basePreset: "normal" as PresetKey,
  linkMargins: true,
  avoidSplit: true,
  sections: defaultSections(),
  blocks: {} as Record<string, BlockStyle>,
  gaps: {} as Record<string, number>,
});

/** Transient UI state (never exported or printed). */
export const session = $state({
  drawer: false,
  selected: null as string | null,
  renaming: null as string | null,
});

/* ── Derived helpers ────────────────────────────────────── */
export const sectionById = (id: string) => layout.sections.find((s) => s.id === id);
export const visibleSections = () => layout.sections.filter((s) => !s.hidden);
export const editorTitle = (s: SectionState) => s.title ?? s.defaultTitle;
export const resumeTitle = (s: SectionState, template = "default") =>
  s.title ?? TEMPLATE_TITLES[template]?.[s.type] ?? s.defaultTitle;

export const activePreset = (): PresetKey | null => {
  for (const key of Object.keys(PRESETS) as PresetKey[]) {
    const p = PRESETS[key];
    if ((Object.keys(p) as SpacingKey[]).every((k) => layout.spacing[k] === p[k])) return key;
  }
  return null;
};

/** CSS custom properties consumed by `.doc` and the templates. */
export const docStyle = () => {
  const s = layout.spacing;
  return [
    `--doc-font:${FONT_FAMILIES[layout.fontFamily].css}`,
    `--fs:${SIZE_SCALE[layout.fontSize]}`,
    `--pad-t:${s.mt}mm`, `--pad-b:${s.mb}mm`, `--pad-l:${s.ml}mm`, `--pad-r:${s.mr}mm`,
    `--gap-section:${s.section}px`, `--gap-entry:${s.entry}px`,
    `--gap-bullet:${s.bullet}px`, `--gap-title:${s.title}px`,
    `--lh:${s.lineHeight}`,
  ].join(";");
};

/* ── Actions: typography & spacing ──────────────────────── */
export const setPreset = (key: PresetKey) => {
  Object.assign(layout.spacing, PRESETS[key]);
  layout.basePreset = key;
  layout.gaps = {};
};

export const setSpacing = (key: SpacingKey, value: number) => {
  const [min, max] = SPACING_LIMITS[key];
  const v = Math.min(max, Math.max(min, Number.isFinite(value) ? value : min));
  if (layout.linkMargins && (key === "mt" || key === "mb" || key === "ml" || key === "mr")) {
    layout.spacing.mt = layout.spacing.mb = layout.spacing.ml = layout.spacing.mr = v;
  } else {
    layout.spacing[key] = v;
  }
};

export const resetSpacing = (key: SpacingKey) => {
  const base = PRESETS[layout.basePreset][key];
  if (layout.linkMargins && (key === "mt" || key === "mb" || key === "ml" || key === "mr")) {
    layout.spacing.mt = layout.spacing.mb = layout.spacing.ml = layout.spacing.mr = base;
  } else {
    layout.spacing[key] = base;
  }
};

export const resetAll = () => {
  layout.fontFamily = "instrument-sans";
  layout.fontSize = "medium";
  Object.assign(layout.spacing, PRESETS.normal);
  layout.basePreset = "normal";
  layout.linkMargins = true;
  layout.avoidSplit = true;
  layout.blocks = {};
  layout.gaps = {};
  for (const s of layout.sections) s.pageBreak = false;
  session.selected = null;
};

/* ── Actions: sections ──────────────────────────────────── */
export const moveSection = (id: string, to: number) => {
  const from = layout.sections.findIndex((s) => s.id === id);
  if (from < 0) return;
  const target = Math.min(layout.sections.length - 1, Math.max(0, to));
  if (target === from) return;
  const [item] = layout.sections.splice(from, 1);
  layout.sections.splice(target, 0, item);
};

/** Move by one *visible* position, skipping hidden sections. */
export const nudgeSection = (id: string, dir: -1 | 1) => {
  const i = layout.sections.findIndex((s) => s.id === id);
  let j = i + dir;
  while (j >= 0 && j < layout.sections.length && layout.sections[j].hidden) j += dir;
  if (j >= 0 && j < layout.sections.length) moveSection(id, j);
};

export const canNudge = (id: string, dir: -1 | 1) => {
  const i = layout.sections.findIndex((s) => s.id === id);
  for (let j = i + dir; j >= 0 && j < layout.sections.length; j += dir) {
    if (!layout.sections[j].hidden) return true;
  }
  return false;
};

export const toggleHidden = (id: string) => {
  const s = sectionById(id);
  if (s) s.hidden = !s.hidden;
};
export const showAllSections = () => layout.sections.forEach((s) => (s.hidden = false));

export const renameSection = (id: string, title: string) => {
  const s = sectionById(id);
  if (!s) return;
  const t = title.trim();
  if (!t) return resetSectionTitle(id);
  s.title = s.type !== "list" && t === s.defaultTitle ? null : t;
};
export const resetSectionTitle = (id: string) => {
  const s = sectionById(id);
  if (!s) return;
  s.title = s.type === "list" ? s.defaultTitle : null;
};

let uid = 0;
export const addSection = (title: string, custom = false) => {
  const id = `list-${Date.now().toString(36)}-${uid++}`;
  layout.sections.push({
    id, type: "list", title, defaultTitle: title, hidden: false, pageBreak: false, items: [""],
  });
  if (custom) session.renaming = id;
  return id;
};
export const deleteSection = (id: string) => {
  const i = layout.sections.findIndex((s) => s.id === id && s.type === "list");
  if (i >= 0) layout.sections.splice(i, 1);
};

/* ── Attachments used by the templates ──────────────────── */
/**
 * Marks an element as an editable preview block and applies its overrides.
 * Re-runs automatically when the block's overrides change.
 */
export const blk = (id: string, label = "Block") => (node: HTMLElement) => {
  node.dataset.block = id;
  node.dataset.blockLabel = label;
  const s = layout.blocks[id];
  if (s?.font) node.style.fontFamily = FONT_FAMILIES[s.font].css;
  if (s?.size) node.style.fontSize = `${s.size}px`;
  if (s?.bold !== undefined) node.style.fontWeight = s.bold ? "700" : "400";
  if (s?.italic !== undefined) node.style.fontStyle = s.italic ? "italic" : "normal";
  if (s?.align) node.style.textAlign = s.align;
  return () => {
    delete node.dataset.block;
    delete node.dataset.blockLabel;
    node.style.fontFamily = node.style.fontSize = node.style.fontWeight = "";
    node.style.fontStyle = node.style.textAlign = "";
  };
};

export const resetBlock = (id: string) => {
  delete layout.blocks[id];
};

/** Marks an element as a spacing-handle anchor and applies its gap override. */
export const gapAnchor = (id: string, kind: "section" | "entry") => (node: HTMLElement) => {
  node.dataset.gap = id;
  node.dataset.gapKind = kind;
  const override = layout.gaps[id];
  const base = kind === "section" ? layout.spacing.section : layout.spacing.entry;
  node.style.marginTop = override === undefined ? "" : `${override - base}px`;
  return () => {
    delete node.dataset.gap;
    delete node.dataset.gapKind;
    node.style.marginTop = "";
  };
};
