import type { ConfigTemplate, ListStyle, RegionConfig } from "../types";

// Figma "Template 44": A4 frame, 595 x 842. Figma px == CSS pt on an A4 sheet, so sizes
// below are in pt. Name + role on top; a 63% main column and a 37% sidebar underneath.

const ink = {
  background: "transparent",
  text: "#000000",
  body: "#454545",
  muted: "#454545",
  accent: "#005ba2",
} as const;

const header: RegionConfig = {
  id: "header",
  label: "Header",
  position: "top",
  ...ink,
  padding: [0, 0, 51, 0],
  identity: true,
  accepts: false,
};

const main: RegionConfig = {
  id: "main",
  label: "Main column",
  position: "left",
  width: 63,
  ...ink,
  padding: [0, 0, 0, 0],
};

const sidebar: RegionConfig = {
  id: "sidebar",
  label: "Sidebar",
  position: "right",
  width: 37,
  ...ink,
  padding: [0, 0, 0, 12.6],
};

const bullets: ListStyle = {
  size: 10, lh: 16, color: "body", font: "body",
  marker: "disc", indent: 15, gap: 4,
};

export const azure: ConfigTemplate = {
  kind: "config",
  id: "azure",
  name: "Azure",
  description: "Serif name on top, main column plus a sidebar, blue accents",
  thumbnail: "/templates/azure.png",
  features: { contact: true, display: true },
  margin: [40, 40, 40, 40],
  paper: "#ffffff",
  fonts: {
    body: '"Mulish:Regular", "Mulish", ui-sans-serif, system-ui, sans-serif',
    italic: '"Mulish:Italic", "Mulish", ui-sans-serif, system-ui, sans-serif',
    semibold: '"Mulish:SemiBold", "Mulish", ui-sans-serif, system-ui, sans-serif',
    bold: '"Mulish:Bold", "Mulish", ui-sans-serif, system-ui, sans-serif',
    heading: '"Arima Madurai:Bold", "Arima Madurai", Georgia, serif',
  },
  spacing: { section: 28, entry: 12, title: 12 },
  regions: [header, main, sidebar],
  fallbackRegion: "main",
  defaultRegions: {
    summary: "main", experience: "main", education: "main", projects: "main",
    certifications: "main", awards: "main", volunteering: "main", publications: "main",
    references: "main", custom: "main",
    contact: "sidebar", skills: "sidebar", languages: "sidebar", interests: "sidebar",
  },
  defaultDisplay: { skills: "bullets" },
  hideTitleFor: ["summary"],
  styles: {
    name: { size: 28, color: "accent", lh: 1.25 },
    role: { size: 12, color: "text", lh: 1.25, font: "body" },
    sectionTitle: { size: 12, color: "text", font: "bold" },
    text: { size: 12, lh: 18, color: "text", font: "body" },
    bullets,
    numbered: { ...bullets, marker: "decimal" },
    entry: {
      titleSize: 12, titleColor: "accent", titleFont: "bold",
      separator: "@", separatorColor: "accent", separatorFont: "semibold",
      orgSize: 12, orgColor: "text", orgFont: "body",
      metaSize: 8, metaColor: "text", metaFont: "italic",
      metaOpacity: 0.8, metaUppercase: true, metaTracking: 0.16,
      headerGap: 4, innerGap: 8,
      textSize: 10, textLh: 16, textColor: "body",
    },
    chips: {
      size: 9, lh: 14, color: "body", border: "accent", font: "body",
      radius: 2, padX: 6, padY: 2, gap: 4,
    },
    table: { size: 10, lh: 16, color: "body", labelColor: "text", rowGap: 4, rule: "muted" },
    divider: { color: "muted", width: 0.75 },
    photo: { size: 72, radius: 36 },
    kinds: {
      // The intro paragraph is italic in the design.
      summary: { font: "italic" },
      // Contact is plain stacked lines with underlined links, no bullets.
      contact: { color: "text", marker: "none", indent: 0, gap: 8, underlineLinks: true },
    },
  },
};
