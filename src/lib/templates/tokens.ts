import type {
  ColorToken, ConfigTemplate, EntryStyle, FontRole, ListStyle, RegionConfig, SectionKey, TemplateStyles, TextStyle,
} from "./types";

// Turns a template config into CSS custom properties. Pure, so it is easy to test.
//
//  - Colours are resolved PER REGION, so a section always takes its colours from the region it
//    sits in (move it to another region and it restyles itself). Section components only ever
//    read these variables; none of them hardcode a colour.
//  - Sizes are pt (Figma px == CSS pt on an A4 sheet) and follow the Customize controls:
//    font size via --fs, line height via --lh, gaps relative to the Normal preset.

const sz = (pt: number) => `calc(${pt}pt * var(--fs, 1))`;
/** Absolute line height that still follows Customize's line-height control (1.5 = unchanged). */
const lh = (pt: number) => `calc(${pt}pt * var(--fs, 1) * var(--lh, 1.5) / 1.5)`;
/** A template gap that moves with the matching Customize value (Normal preset = no change). */
const gap = (pt: number, v: string, normalPx: number) => `calc(${pt}pt + (var(${v}, ${normalPx}px) - ${normalPx}px))`;

const WEIGHT: Record<FontRole, number> = { body: 400, italic: 400, semibold: 600, bold: 700 };

const color = (r: RegionConfig, token: ColorToken) => r[token];

const MARKER: Record<ListStyle["marker"], string> = {
  disc: "disc", dash: '"\\2013  "', none: "none", decimal: "decimal",
};

function font(t: ConfigTemplate, role: FontRole) {
  // A font picked in Customize wins; otherwise the template's own face for this role.
  return {
    ff: `var(--doc-font-user, ${t.fonts[role]})`,
    fw: String(WEIGHT[role]),
    fs: role === "italic" ? "italic" : "normal",
  };
}

function textVars(t: ConfigTemplate, r: RegionConfig, s: TextStyle) {
  const f = font(t, s.font);
  return {
    "--tx-size": sz(s.size), "--tx-lh": lh(s.lh), "--tx-color": color(r, s.color),
    "--tx-ff": f.ff, "--tx-fw": f.fw, "--tx-fs": f.fs,
  };
}

function listVars(t: ConfigTemplate, r: RegionConfig, s: ListStyle, prefix: "li" | "ol") {
  const f = font(t, s.font);
  return {
    [`--${prefix}-size`]: sz(s.size), [`--${prefix}-lh`]: lh(s.lh), [`--${prefix}-color`]: color(r, s.color),
    [`--${prefix}-ff`]: f.ff, [`--${prefix}-fw`]: f.fw, [`--${prefix}-fs`]: f.fs,
    [`--${prefix}-marker`]: MARKER[s.marker], [`--${prefix}-indent`]: `${s.indent}pt`,
    [`--${prefix}-gap`]: gap(s.gap, "--gap-bullet", 4),
    [`--${prefix}-link`]: s.underlineLinks ? "underline" : "none",
    [`--${prefix}-tf`]: s.uppercase ? "uppercase" : "none",
  };
}

const toCss = (o: Record<string, string>) => Object.entries(o).map(([k, v]) => `${k}:${v}`).join(";");

function entryStyle({ entry, text, bullets, sectionTitle }: TemplateStyles): EntryStyle {
  return entry ?? {
    titleSize: text.size, titleColor: sectionTitle.color, titleFont: sectionTitle.font,
    separator: " — ", separatorColor: "muted", separatorFont: text.font,
    orgSize: text.size, orgColor: text.color, orgFont: text.font,
    metaSize: Math.min(text.size, bullets.size), metaColor: "muted", metaFont: text.font,
    metaOpacity: 1, metaUppercase: false, metaTracking: 0,
    headerGap: bullets.gap, innerGap: bullets.gap,
    textSize: text.size, textLh: text.lh, textColor: text.color,
  };
}

/** Variables set once on the template root (not colour-dependent). */
export function rootVars(t: ConfigTemplate): string {
  const st = t.styles;
  const e = entryStyle(st);
  const heading = `var(--doc-font-heading, ${t.fonts.heading})`;
  const title = font(t, st.sectionTitle.font);
  return toCss({
    "--tpl-paper": t.paper,
    "--ff-heading": heading,
    "--g-section": gap(t.spacing.section, "--gap-section", 24),
    "--g-entry": gap(t.spacing.entry, "--gap-entry", 12),
    "--g-title": gap(t.spacing.title, "--gap-title", 12),
    "--nm-size": sz(st.name.size), "--nm-lh": String(st.name.lh),
    "--ro-size": sz(st.role.size), "--ro-lh": String(st.role.lh),
    "--ro-ff": font(t, st.role.font).ff,
    "--st-size": sz(st.sectionTitle.size), "--st-ff": title.ff, "--st-fw": title.fw,
    "--st-tf": st.sectionTitle.uppercase ? "uppercase" : "none",
    "--st-tracking": `${st.sectionTitle.tracking ?? 0}pt`,
    "--dv-width": `${st.divider.width}pt`,
    "--ph-size": `${st.photo.size}pt`, "--ph-radius": `${st.photo.radius}pt`,
    "--ch-size": sz(st.chips.size), "--ch-lh": lh(st.chips.lh), "--ch-radius": `${st.chips.radius}pt`,
    "--ch-padx": `${st.chips.padX}pt`, "--ch-pady": `${st.chips.padY}pt`, "--ch-gap": `${st.chips.gap}pt`,
    "--ch-ff": font(t, st.chips.font).ff, "--ch-fw": font(t, st.chips.font).fw,
    "--tb-size": sz(st.table.size), "--tb-lh": lh(st.table.lh), "--tb-gap": `${st.table.rowGap}pt`,
    "--en-title-size": sz(e.titleSize), "--en-org-size": sz(e.orgSize),
    "--en-meta-size": sz(e.metaSize), "--en-text-size": sz(e.textSize),
    "--en-text-lh": lh(e.textLh),
    "--en-header-gap": `${e.headerGap}pt`, "--en-inner-gap": `${e.innerGap}pt`,
    "--en-meta-opacity": String(e.metaOpacity),
    "--en-meta-tf": e.metaUppercase ? "uppercase" : "none",
    "--en-meta-tracking": `${e.metaTracking}pt`,
    "--en-sep": JSON.stringify(e.separator),
    "--en-meta-order": e.metaFirst ? "-1" : "0",
    "--en-line-dir": e.stack ? "column" : "row",
    "--en-sep-display": e.stack ? "none" : "inline",
    "--tb-align": st.table.valueAlign ?? "left",
    "--tb-rule-w": st.table.rules === false ? "0" : "0.5pt",
    "--tb-label-fw": st.table.labelBold === false ? "400" : "600",
    ...(st.sectionTitle.rule
      ? { "--st-rule-w": `${st.sectionTitle.rule.width}pt`, "--st-rule-gap": `${st.sectionTitle.rule.gap}pt` }
      : {}),
  });
}

/** Variables for one region: its colours plus every type style resolved in those colours. */
export function regionVars(t: ConfigTemplate, r: RegionConfig): string {
  const st = t.styles;
  const e = entryStyle(st);
  const title = font(t, st.sectionTitle.font);
  const out: Record<string, string> = {
    "--r-bg": r.background, "--r-text": r.text, "--r-body": r.body, "--r-muted": r.muted, "--r-accent": r.accent,
    "--nm-color": color(r, st.name.color), "--ro-color": color(r, st.role.color),
    "--st-color": color(r, st.sectionTitle.color), "--st-fw": title.fw,
    "--dv-color": color(r, st.divider.color),
    ...(st.sectionTitle.rule ? { "--st-rule-color": color(r, st.sectionTitle.rule.color) } : {}),
    "--ch-color": color(r, st.chips.color), "--ch-border": color(r, st.chips.border),
    "--tb-color": color(r, st.table.color), "--tb-label": color(r, st.table.labelColor),
    "--tb-rule": color(r, st.table.rule),
    "--en-title-color": color(r, e.titleColor), "--en-title-ff": font(t, e.titleFont).ff,
    "--en-title-fw": font(t, e.titleFont).fw,
    "--en-sep-color": color(r, e.separatorColor), "--en-sep-ff": font(t, e.separatorFont).ff,
    "--en-sep-fw": font(t, e.separatorFont).fw,
    "--en-org-color": color(r, e.orgColor), "--en-org-ff": font(t, e.orgFont).ff, "--en-org-fw": font(t, e.orgFont).fw,
    "--en-meta-color": color(r, e.metaColor), "--en-meta-ff": font(t, e.metaFont).ff,
    "--en-meta-fw": font(t, e.metaFont).fw, "--en-meta-fs": e.metaFont === "italic" ? "italic" : "normal",
    "--en-text-color": color(r, e.textColor), "--en-text-ff": font(t, "body").ff,
    ...textVars(t, r, st.text),
    ...listVars(t, r, st.bullets, "li"),
    ...listVars(t, r, st.numbered, "ol"),
  };
  return toCss(out);
}

/** Per-section-kind tweaks (e.g. italic intro paragraph, plain contact lines), as an override. */
export function kindVars(t: ConfigTemplate, r: RegionConfig, key: SectionKey): string {
  const o = t.styles.kinds?.[key];
  if (!o) return "";
  return toCss({
    ...textVars(t, r, { ...t.styles.text, ...o }),
    ...listVars(t, r, { ...t.styles.bullets, ...o }, "li"),
    ...listVars(t, r, { ...t.styles.numbered, ...o }, "ol"),
  });
}

export const pt = (n: number) => `${n}pt`;
