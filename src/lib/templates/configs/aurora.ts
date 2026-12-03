import type { ConfigTemplate, ListStyle, RegionConfig } from "../types";

// Figma "Template 54": A4 595 x 842 (Figma px == CSS pt), warm paper with a soft gradient.
// Three columns: Contacts (narrow, full height) | Experience + Education | Skills + Languages,
// with "Name, Role" as one large heading over the right two columns. Edge to edge (bleed), so
// the page background reaches the paper edge; the 24pt side margins live in the region padding.
//
// Font roles are mapped to this design's faces:
//   body -> Inter Regular, semibold -> Inter Medium, bold -> labels (Syne), heading -> name (Syne).

const ink = {
  background: "transparent",
  text: "#000000",
  body: "#000000",
  muted: "#000000",
  accent: "#000000",
} as const;

// Column widths (% of the sheet) give 169pt text columns with 20pt gutters and 24pt side margins.
const header: RegionConfig = {
  id: "header",
  label: "Header",
  position: "top",
  ...ink,
  padding: [0, 0, 0, 0],
  identity: true,
  accepts: false,
  besideColumn: "contacts",
};

const contacts: RegionConfig = {
  id: "contacts",
  label: "Contacts column",
  position: "left",
  width: 35.8,
  ...ink,
  padding: [0, 20, 0, 0],
};

// Padding-top repeats on every printed page, so page 2 does not start on the paper edge.
const main: RegionConfig = {
  id: "main",
  label: "Middle column",
  position: "left",
  width: 31.76,
  ...ink,
  padding: [25, 20, 0, 0],
};

const side: RegionConfig = {
  id: "side",
  label: "Right column",
  position: "right",
  width: 32.44,
  ...ink,
  padding: [25, 0, 0, 0],
};

// Paragraph-like list: no marker, no indent (descriptions read as short paragraphs).
const plain: ListStyle = { size: 9, lh: 10.41, color: "body", font: "body", marker: "none", indent: 0, gap: 4 };

export const aurora: ConfigTemplate = {
  kind: "config",
  id: "aurora",
  name: "Aurora",
  description: "Editorial three-column layout on a soft gradient, numbered sections",
  thumbnail: "/templates/aurora.png",
  features: { contact: true, display: true },
  bleed: true,
  margin: [61, 24, 24, 24],
  paper: 'url("/templates/aurora-bg.jpg") center top / 100% 297mm no-repeat, #f2ebe4',
  fonts: {
    body: '"Inter:Regular", "Inter", ui-sans-serif, system-ui, sans-serif',
    italic: '"Inter:Regular", "Inter", ui-sans-serif, system-ui, sans-serif',
    semibold: '"Inter:Medium", "Inter", ui-sans-serif, system-ui, sans-serif',
    bold: '"Syne:Label", "Syne", ui-sans-serif, system-ui, sans-serif',
    heading: '"Syne:Name", "Syne", ui-sans-serif, system-ui, sans-serif',
  },
  spacing: { section: 33, entry: 18, title: 16 },
  regions: [header, contacts, main, side],
  fallbackRegion: "main",
  defaultRegions: {
    contact: "contacts",
    summary: "main", experience: "main", education: "main", projects: "main",
    volunteering: "main", publications: "main", references: "main", custom: "main",
    skills: "side", languages: "side", interests: "side", certifications: "side", awards: "side",
  },
  defaultDisplay: { skills: "bullets", languages: "table" },
  styles: {
    name: { size: 40, color: "text", lh: 0.8, inlineRole: true },
    role: { size: 40, color: "text", lh: 0.8, font: "body" },
    sectionTitle: {
      size: 9, color: "text", font: "bold", uppercase: true, numbered: true,
      rule: { color: "text", width: 0.25, gap: 5 },
    },
    text: { size: 9, lh: 10.41, color: "text", font: "body" },
    bullets: plain,
    numbered: { ...plain, marker: "decimal", indent: 12 },
    entry: {
      titleSize: 12, titleColor: "text", titleFont: "semibold",
      separator: "", separatorColor: "text", separatorFont: "body",
      orgSize: 9, orgColor: "text", orgFont: "body",
      metaSize: 8, metaColor: "text", metaFont: "body",
      metaOpacity: 1, metaUppercase: false, metaTracking: 0,
      headerGap: 5, innerGap: 5,
      textSize: 9, textLh: 10.41, textColor: "text",
      metaFirst: true, stack: true,
    },
    chips: {
      size: 9, lh: 10.41, color: "text", border: "text", font: "body",
      radius: 0, padX: 6, padY: 2, gap: 6,
    },
    table: {
      size: 9, lh: 10.41, color: "text", labelColor: "text", rowGap: 6, rule: "text",
      valueAlign: "right", rules: false, labelBold: false,
    },
    divider: { color: "text", width: 0.25 },
    photo: { size: 72, radius: 0 },
    kinds: {
      // Contacts: small upper-case label face, plain stacked lines.
      contact: { size: 8, lh: 10, color: "text", font: "bold", marker: "none", indent: 0, gap: 8, uppercase: true },
      // Skills: two columns, row by row.
      skills: { ...plain, gap: 12, columns: 2 },
    },
  },
};
