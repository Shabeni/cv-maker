// Presentation + structure state for the resume: typography, spacing, page breaks,
// section order / visibility / names, and per-block overrides from the preview editor.
// Resume *content* still lives in `data` (index.svelte.ts); nothing here changes it.

import type { ContentType, DisplayChoice, SectionKey, Template } from "$lib/templates/types";
import { sectionKey, defaultRegionFor } from "$lib/templates/registry";
import { newPresetEntry, sectionPreset, type PresetEntry } from "./section-presets";
import { alignBlock, clampPoints, colorCSS, fontVariant, normalizeColor, ptToPx, pxToPt, type BlockColor } from "$lib/ui/preview-format";

/* ── Typography ─────────────────────────────────────────── */
/** "template" = use whatever font the active template declares (Instrument Sans for the originals). */
export type FontKey = "instrument-sans" | "dm-sans" | "instrument-serif" | "geist-mono" | "mulish";
export type FontChoice = FontKey | "template";

export const FONT_FAMILIES: Record<FontKey, { label: string; css: string }> = {
  "instrument-sans": { label: "Instrument Sans", css: '"Instrument Sans", ui-sans-serif, system-ui, sans-serif' },
  "dm-sans": { label: "DM Sans", css: '"DM Sans", ui-sans-serif, system-ui, sans-serif' },
  "instrument-serif": { label: "Instrument Serif", css: '"Instrument Serif", Georgia, serif' },
  "geist-mono": { label: "Geist Mono", css: '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace' },
  mulish: { label: "Mulish", css: '"Mulish", ui-sans-serif, system-ui, sans-serif' },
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
export type SectionType = "summary" | "contact" | "experience" | "education" | "skills" | "projects" | "list";

export interface SectionState {
  id: string;
  type: SectionType;
  /** User-chosen name; null = use the default. List sections always carry a title. */
  title: string | null;
  defaultTitle: string;
  hidden: boolean;
  pageBreak: boolean;
  /**
   * Content (list sections only): one string per bullet / chip / row. A "text" block keeps its
   * paragraph in items[0], so the original templates can still show it.
   */
  items: string[];
  /** Stable identity for plain rows after a row is inserted or removed. */
  itemIds?: string[];
  /** New structured presets only. Old presets retain their original contentType and items. */
  entries?: PresetEntry[];
  /** Omitted means on. Hiding dates never discards their values. */
  showDate?: boolean;
  /** Explicit content type. The renderer picks the component from this, never from the content. */
  contentType: ContentType;
  /** User's "Display as" choice. null = template default, then the preset default. */
  display: DisplayChoice | null;
  /** Saved region id. null = let each template place it by its own default. Never rewritten by switching templates. */
  region: string | null;
  /** Which preset created a list section (languages, awards, ...); null for custom ones. */
  preset: string | null;
}

/** Types a user can pick for a custom section. "photo" is only offered when a template supports it. */
export const CUSTOM_TYPES: Array<{ type: ContentType; label: string; hint: string }> = [
  { type: "text", label: "Text", hint: "A paragraph" },
  { type: "bullets", label: "Bullets", hint: "A bulleted list" },
  { type: "numbered", label: "Numbered", hint: "A numbered list" },
  { type: "chips", label: "Chips", hint: "Short tags" },
  { type: "table", label: "Table", hint: "Label and value rows" },
  { type: "divider", label: "Divider", hint: "A horizontal rule" },
  { type: "photo", label: "Photo", hint: "Needs a template with a photo slot" },
];

export const DISPLAY_OPTIONS: Array<{ value: DisplayChoice; label: string }> = [
  { value: "chips", label: "Chips" },
  { value: "bullets", label: "Bullets" },
  { value: "numbered", label: "Numbered" },
  { value: "comma", label: "Comma list" },
  { value: "table", label: "Table" },
];

const BUILTIN: Array<[string, SectionType, string, ContentType]> = [
  ["summary", "summary", "About", "text"],
  // Contact sits after About so a sidebar template lists it before Skills. The original
  // templates keep contact in the header and ignore this section.
  ["contact", "contact", "Contact", "bullets"],
  ["experience", "experience", "Work Experience", "entry"],
  ["education", "education", "Education", "entry"],
  ["skills", "skills", "Skills", "chips"],
  ["projects", "projects", "Projects", "entry"],
];

const defaultSections = (): SectionState[] =>
  BUILTIN.map(([id, type, defaultTitle, contentType]) => ({
    id, type, title: null, defaultTitle, hidden: false, pageBreak: false, items: [],
    contentType, display: null, region: null, preset: null,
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
  color?: BlockColor;
}

/* ── State ──────────────────────────────────────────────── */
export const layout = $state({
  fontFamily: "template" as FontChoice,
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

/** Photo for templates that declare features.photo (object URL / data URL; never uploaded anywhere). */
export const photo = $state({ src: null as string | null });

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
  const userFont = layout.fontFamily !== "template" ? FONT_FAMILIES[layout.fontFamily].css : null;
  return [
    // The original templates read --doc-font; config templates prefer --doc-font-user and fall
    // back to the font the template itself declares.
    `--doc-font:${(userFont ?? FONT_FAMILIES["instrument-sans"].css)}`,
    ...(userFont ? [`--doc-font-user:${userFont}`] : []),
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
  layout.fontFamily = "template";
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
let itemUid = 0;

export function spliceSectionItems(section: SectionState, index: number, remove: number, ...items: string[]) {
  section.itemIds ??= section.items.map((_, i) => String(i));
  const ids = items.map((_, i) => i < remove && section.itemIds?.[index + i] !== undefined
    ? section.itemIds[index + i]
    : `${Date.now().toString(36)}-${itemUid++}`);
  section.itemIds.splice(index, remove, ...ids);
  section.items.splice(index, remove, ...items);
}

export interface NewSection {
  title: string;
  preset?: string | null;
  contentType: ContentType;
  /** Region chosen in "Where should it go?". null = each template uses its own default. */
  region?: string | null;
}

export const addSection = (opts: NewSection) => {
  const id = `list-${Date.now().toString(36)}-${uid++}`;
  const preset = sectionPreset(opts.preset);
  const structured = preset?.fields && preset.type === opts.contentType;
  layout.sections.push({
    id, type: "list", title: opts.title, defaultTitle: opts.title, hidden: false, pageBreak: false,
    items: structured || opts.contentType === "divider" || opts.contentType === "photo" ? [] : [""],
    ...(structured ? { entries: [newPresetEntry()] } : {}),
    contentType: opts.contentType, display: null, region: opts.region ?? null, preset: opts.preset ?? null,
  });
  return id;
};
export const deleteSection = (id: string) => {
  const i = layout.sections.findIndex((s) => s.id === id && s.type === "list");
  if (i >= 0) layout.sections.splice(i, 1);
};

/* ── Regions & content types (template-aware) ───────────── */
export const setSectionRegion = (id: string, region: string | null) => {
  const s = sectionById(id);
  if (s) s.region = region;
};
export const setSectionDisplay = (id: string, display: DisplayChoice | null) => {
  const s = sectionById(id);
  if (s) s.display = display;
};

/** Sections the given template actually renders (Contact only exists where the template supports it). */
export const sectionsFor = (t: Template) =>
  layout.sections.filter((s) => s.type !== "contact" || t.features.contact);

export const keyOf = (s: SectionState): SectionKey => sectionKey(s);
export const defaultRegionOf = (s: SectionState, t: Template) => defaultRegionFor(keyOf(s), t);

/** Types whose "Display as" can be changed (item-based sections). */
const DISPLAYABLE: ContentType[] = ["chips", "bullets", "numbered", "table"];
export const isStructuredLanguages = (s: SectionState) => s.preset === "languages" && !!s.entries;
export const isDisplayable = (s: SectionState, t: Template) =>
  isStructuredLanguages(s) ||
  (t.kind === "config" && !!t.features.display && s.type !== "contact" &&
    (s.type === "skills" || (s.type === "list" && DISPLAYABLE.includes(s.contentType))));

/**
 * The content type to render, plus whether it is a "comma list" (items joined into text).
 * Order: the user's choice, then the template's default for this kind, then the section's own type.
 */
export const renderTypeOf = (s: SectionState, t: Template): { type: ContentType; comma: boolean } => {
  if (isStructuredLanguages(s)) return { type: s.display === "bullets" ? "bullets" : "chips", comma: false };
  if (isDisplayable(s, t)) {
    const choice = s.display ?? (t.kind === "config" ? t.defaultDisplay?.[keyOf(s)] : undefined) ?? null;
    if (choice === "comma") return { type: "text", comma: true };
    if (choice) return { type: choice, comma: false };
  }
  return { type: s.contentType, comma: false };
};

/* ── Attachments used by the templates ──────────────────── */
/**
 * Marks an element as an editable preview block and applies its overrides.
 * Re-runs automatically when the block's overrides change.
 */
export const blk = (id: string, label = "Block") => (node: HTMLElement) => {
  node.dataset.block = id;
  node.dataset.blockLabel = label;
  // Group edits are defaults for their text blocks. The nearest field edit wins.
  $effect(() => {
    const own = layout.blocks[id];
    node.toggleAttribute("data-block-edited", !!own && Object.keys(own).length > 0);
    const parents: BlockStyle[] = [];
    for (let p = node.parentElement; p && p.id !== "resume"; p = p.parentElement) {
      if (p.dataset.block && layout.blocks[p.dataset.block]) parents.unshift(layout.blocks[p.dataset.block]);
    }
    if (!own && !parents.length) return;
    const s = Object.assign({}, ...parents, own) as BlockStyle;
    const previous = new Map<string, [string, string]>();
    const set = (name: string, value: string) => {
      if (!previous.has(name)) previous.set(name, [node.style.getPropertyValue(name), node.style.getPropertyPriority(name)]);
      node.style.setProperty(name, value);
    };
    const cs = getComputedStyle(node);
    const family = (s.font && FONT_FAMILIES[s.font]?.css) || cs.fontFamily;
    const baseWeight = Number(cs.fontWeight);
    const baseItalic = cs.fontStyle === "italic";
    let weight = s.bold === undefined ? baseWeight : s.bold ? 700 : 400;
    let italic = s.italic ?? baseItalic;
    let variant: string | undefined;
    if (s.bold !== undefined || s.italic !== undefined) {
      variant = fontVariant(family, weight, italic);
      if (!variant) {
        // Keep unrenderable edits in the store for when that face is available again.
        const weightOnly = fontVariant(family, weight, baseItalic);
        const styleOnly = fontVariant(family, baseWeight, italic);
        if (weightOnly) { italic = baseItalic; variant = weightOnly; }
        else if (styleOnly) { weight = baseWeight; variant = styleOnly; }
      }
    }
    if (s.font || variant) set("font-family", variant ?? family);
    if (variant && s.bold !== undefined) set("font-weight", String(weight));
    if (variant && s.italic !== undefined) set("font-style", italic ? "italic" : "normal");
    if (typeof s.size === "number" && Number.isFinite(s.size)) {
      set("font-size", `${clampPoints(pxToPt(s.size))}pt`);
      if (parseFloat(cs.lineHeight) < ptToPx(clampPoints(pxToPt(s.size)))) set("line-height", "1.2");
    }
    if (s.align) alignBlock(node, s.align, set, cs);
    const color = normalizeColor(s.color);
    if (color) {
      set("color", colorCSS(color));
      if (Number(cs.opacity) < 1) set("opacity", "1");
    }
    return () => {
      for (const [name, [value, priority]] of previous) {
        if (value) node.style.setProperty(name, value, priority);
        else node.style.removeProperty(name);
      }
    };
  });
  return () => {
    delete node.dataset.block;
    delete node.dataset.blockLabel;
    delete node.dataset.blockEdited;
  };
};

export function updateBlock(id: string, patch: Partial<BlockStyle>) {
  const next = { ...layout.blocks[id], ...patch };
  for (const key of Object.keys(next) as (keyof BlockStyle)[]) {
    if (next[key] === undefined) delete next[key];
  }
  if (Object.keys(next).length) layout.blocks[id] = next;
  else delete layout.blocks[id];
}

export const resetBlock = (id: string) => { delete layout.blocks[id]; };
export const resetBlocks = () => { layout.blocks = {}; };

const BLOCK_STORAGE = "cv-maker:block-edits:v1";
export const loadBlockEdits = () => {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(BLOCK_STORAGE) ?? "{}");
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return;
    const edits = Object.create(null) as Record<string, BlockStyle>;
    for (const [id, raw] of Object.entries(saved)) {
      if (!id || !raw || typeof raw !== "object" || Array.isArray(raw)) continue;
      const { font, size, bold, italic, align, color } = raw as BlockStyle;
      const next: BlockStyle = {};
      if (font && Object.hasOwn(FONT_FAMILIES, font)) next.font = font;
      if (typeof size === "number" && Number.isFinite(size)) next.size = ptToPx(clampPoints(pxToPt(size)));
      if (typeof bold === "boolean") next.bold = bold;
      if (typeof italic === "boolean") next.italic = italic;
      if (align === "left" || align === "center" || align === "right") next.align = align;
      const valid = normalizeColor(color);
      if (valid) next.color = valid;
      if (Object.keys(next).length) edits[id] = next;
    }
    layout.blocks = { ...edits };
  } catch { /* Storage may be unavailable, or contain an older invalid value. */ }
};
export const saveBlockEdits = () => {
  const serialized = JSON.stringify(layout.blocks);
  try { localStorage.setItem(BLOCK_STORAGE, serialized); } catch { /* Keep session edits usable. */ }
};

/** Marks an element as a spacing-handle anchor and applies its gap override. */
export const gapAnchor = (id: string, kind: "section" | "entry", offsetPx = 0) => (node: HTMLElement) => {
  node.dataset.gap = id;
  node.dataset.gapKind = kind;
  const override = layout.gaps[id];
  // offsetPx: how far the template's own gap sits above the Customize value (0 for the originals).
  const base = (kind === "section" ? layout.spacing.section : layout.spacing.entry) + offsetPx;
  node.style.marginTop = override === undefined ? "" : `${override - base}px`;
  return () => {
    delete node.dataset.gap;
    delete node.dataset.gapKind;
    node.style.marginTop = "";
  };
};
