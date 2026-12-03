// Template data structure. Pure TypeScript (no framework imports) so it can be validated,
// tested and reused anywhere. A template is DATA: regions + fonts + colours + spacing + the
// style of every content type. The renderer (renderer.svelte) draws any config the same way.

/** Explicit content type of a section/block. The renderer never guesses it from the content. */
export type ContentType =
  | "text" | "bullets" | "numbered" | "entry" | "chips" | "table" | "photo" | "divider";

export const CONTENT_TYPES: readonly ContentType[] = [
  "text", "bullets", "numbered", "entry", "chips", "table", "photo", "divider",
];

/** "Display as" choices for list-like sections. The stored data never changes. */
export type DisplayChoice = "chips" | "bullets" | "numbered" | "comma" | "table";

/** Stable key a template uses to pick a default region / style for a section. */
export type SectionKey =
  | "summary" | "contact" | "experience" | "education" | "skills" | "projects"
  | "languages" | "certifications" | "awards" | "volunteering" | "publications"
  | "references" | "interests" | "custom";

/** Colours a style can ask for. A region resolves each token to its own colour. */
export type ColorToken = "text" | "body" | "muted" | "accent";
export type FontRole = "body" | "italic" | "semibold" | "bold";

export type RegionPosition = "top" | "left" | "right";

export interface RegionConfig {
  id: string;
  label: string;
  position: RegionPosition;
  /** Column width in % of the page content width. Required for left/right regions. */
  width?: number;
  /** Region colours. Sections inherit these; nothing inside a section hardcodes a colour. */
  background: string;
  text: string;
  body: string;
  muted: string;
  accent: string;
  /** [top, right, bottom, left] in pt. */
  padding: [number, number, number, number];
  /** Fixed rule drawn by the template itself; it never moves with a section. */
  divider?: { side: "left" | "right" | "top" | "bottom"; color: string; width: number };
  /** false = the region exists but can't hold sections (e.g. a header that only shows the name). */
  accepts?: boolean;
  /**
   * Top regions only. Id of a column region that sits to the LEFT of this region: this region
   * and every column after that one form a block to its right (name above two columns, with a
   * narrow column running the full height beside it).
   */
  besideColumn?: string;
  /** The region that shows the person's name, role (and photo when supported). Exactly one. */
  identity?: boolean;
}

export interface TextStyle {
  size: number; lh: number; color: ColorToken; font: FontRole;
}
export interface ListStyle extends TextStyle {
  marker: "disc" | "dash" | "none" | "decimal";
  /** Left indent (pt). */
  indent: number;
  /** Gap between items (pt). */
  gap: number;
  underlineLinks?: boolean;
  /** Upper-case the items (default false). */
  uppercase?: boolean;
  /** Lay the items out in this many equal columns, row by row (default 1). */
  columns?: number;
}
export interface ChipStyle {
  size: number; lh: number; color: ColorToken; border: ColorToken;
  radius: number; padX: number; padY: number; gap: number; font: FontRole;
}
export interface TableStyle {
  size: number; lh: number; color: ColorToken; labelColor: ColorToken;
  rowGap: number; rule: ColorToken;
  /** Align the value column (default left). */
  valueAlign?: "left" | "right";
  /** Draw a hairline between rows (default true). */
  rules?: boolean;
  /** Bold labels (default true). */
  labelBold?: boolean;
}
export interface EntryStyle {
  titleSize: number; titleColor: ColorToken; titleFont: FontRole;
  separator: string; separatorColor: ColorToken; separatorFont: FontRole;
  orgSize: number; orgColor: ColorToken; orgFont: FontRole;
  metaSize: number; metaColor: ColorToken; metaFont: FontRole;
  metaOpacity: number; metaUppercase: boolean; metaTracking: number;
  headerGap: number; innerGap: number;
  /** Put the date line above the title (default: below). */
  metaFirst?: boolean;
  /** Stack title and organisation on two lines, with no separator (default: one line). */
  stack?: boolean;
  textSize: number; textLh: number; textColor: ColorToken;
}
export interface TitleStyle {
  size: number; color: ColorToken; font: FontRole; uppercase?: boolean; tracking?: number;
  /** Optional hairline under the title. */
  rule?: { color: ColorToken; width: number; gap: number };
  /** Show "01", "02"... on the right of each title, in reading order of the visible sections. */
  numbered?: boolean;
}

export interface TemplateStyles {
  /** inlineRole: draw "Name, Role" as one heading (role in the name's style). */
  name: { size: number; color: ColorToken; lh: number; inlineRole?: boolean };
  role: { size: number; color: ColorToken; lh: number; font: FontRole };
  sectionTitle: TitleStyle;
  text: TextStyle;
  bullets: ListStyle;
  numbered: ListStyle;
  /** Omit to derive an entry style from this template's title, text and bullet styles. */
  entry?: EntryStyle;
  chips: ChipStyle;
  table: TableStyle;
  divider: { color: ColorToken; width: number };
  photo: { size: number; radius: number };
  /** Per-section-kind tweaks on top of the type style (e.g. italic summary, plain contact lines). */
  kinds?: Partial<Record<SectionKey, Partial<ListStyle>>>;
}

export interface TemplateFeatures {
  /** Template has a photo slot (shows "Upload photo", allows the photo content type). */
  photo?: boolean;
  /** Template renders a Contact section (otherwise contact stays in the header, as today). */
  contact?: boolean;
  /** Template honours the "Display as" control. */
  display?: boolean;
}

/** Shape shared by every template, including the original hand-written ones. */
export interface TemplateBase {
  id: string;
  name: string;
  description: string;
  /** Static preview image shown in the Gallery. */
  thumbnail: string;
  features: TemplateFeatures;
  regions: RegionConfig[];
  /** Region used for any section whose saved region this template doesn't define. */
  fallbackRegion: string;
  /** Default region per section kind. Unlisted kinds use the fallback region. */
  defaultRegions: Partial<Record<SectionKey, string>>;
}

/** The original templates: still real Svelte components; they declare a single "main" region. */
export interface LegacyTemplate extends TemplateBase {
  kind: "legacy";
}

export interface ConfigTemplate extends TemplateBase {
  kind: "config";
  /** Regions span the full page and the page margins become padding (for full-bleed sidebars). */
  bleed?: boolean;
  /** Page margins in pt: [top, right, bottom, left]. */
  margin: [number, number, number, number];
  /** Concrete CSS font-family values (already quoted). */
  fonts: { body: string; italic: string; semibold: string; bold: string; heading: string };
  paper: string;
  spacing: { section: number; entry: number; title: number };
  styles: TemplateStyles;
  /** Template-wide default "Display as" per section kind (user choice still wins). */
  defaultDisplay?: Partial<Record<SectionKey, DisplayChoice>>;
  /** Section kinds whose title isn't printed (e.g. an untitled intro paragraph). */
  hideTitleFor?: SectionKey[];
}

export type Template = LegacyTemplate | ConfigTemplate;
