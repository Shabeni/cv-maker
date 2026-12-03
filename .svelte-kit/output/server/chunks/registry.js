const approx = (a, b) => Math.abs(a - b) < 0.01;
function validateTemplate(t) {
  const errors = [];
  const id = t?.id ?? "(no id)";
  const err = (msg) => errors.push(`[template ${id}] ${msg}`);
  if (!t || typeof t !== "object") return [`[template ${id}] config is not an object`];
  if (!t.id) err("missing id");
  if (!t.name) err("missing name");
  const regions = Array.isArray(t.regions) ? t.regions : [];
  if (regions.length < 1) {
    err("needs at least one region");
    return errors;
  }
  const ids = /* @__PURE__ */ new Set();
  for (const r of regions) {
    if (!r.id) err("a region has no id");
    if (ids.has(r.id)) err(`duplicate region id "${r.id}"`);
    ids.add(r.id);
    if (!["top", "left", "right"].includes(r.position)) err(`region "${r.id}" has invalid position "${r.position}"`);
    if (r.position !== "top" && !(typeof r.width === "number" && r.width > 0)) {
      err(`column region "${r.id}" needs a width greater than 0`);
    }
  }
  const fb = regions.find((r) => r.id === t.fallbackRegion);
  if (!fb) err(`fallbackRegion "${t.fallbackRegion}" is not one of the regions`);
  else if (fb.accepts === false) err(`fallbackRegion "${fb.id}" can't hold sections (accepts: false)`);
  const columns = regions.filter((r) => r.position !== "top");
  if (columns.length) {
    const total = columns.reduce((sum, r) => sum + (r.width ?? 0), 0);
    if (!approx(total, 100)) err(`column widths add up to ${total}%, expected 100%`);
  }
  for (const r of regions) {
    if (r.besideColumn !== void 0) {
      const col = regions.find((c) => c.id === r.besideColumn);
      if (r.position !== "top") err(`region "${r.id}": besideColumn only applies to a top region`);
      else if (!col || col.position === "top") err(`region "${r.id}": besideColumn "${r.besideColumn}" is not a column region`);
      else if (columns.length < 2) err(`region "${r.id}": besideColumn needs at least two column regions`);
    }
  }
  for (const [kind, region] of Object.entries(t.defaultRegions ?? {})) {
    if (!ids.has(region)) err(`defaultRegions.${kind} points to unknown region "${region}"`);
  }
  if (t.kind === "config") {
    if (regions.filter((r) => r.identity).length !== 1) err("exactly one region must have identity: true");
    if (!t.fonts?.body || !t.fonts?.heading) err("fonts.body and fonts.heading are required");
    if (!t.styles) err("styles are required");
  }
  return errors;
}
const ink$1 = {
  background: "transparent",
  text: "#000000",
  body: "#454545",
  muted: "#454545",
  accent: "#005ba2"
};
const header$1 = {
  id: "header",
  label: "Header",
  position: "top",
  ...ink$1,
  padding: [0, 0, 51, 0],
  identity: true,
  accepts: false
};
const main$1 = {
  id: "main",
  label: "Main column",
  position: "left",
  width: 63,
  ...ink$1,
  padding: [0, 0, 0, 0]
};
const sidebar = {
  id: "sidebar",
  label: "Sidebar",
  position: "right",
  width: 37,
  ...ink$1,
  padding: [0, 0, 0, 12.6]
};
const bullets = {
  size: 10,
  lh: 16,
  color: "body",
  font: "body",
  marker: "disc",
  indent: 15,
  gap: 4
};
const azure = {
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
    heading: '"Arima Madurai:Bold", "Arima Madurai", Georgia, serif'
  },
  spacing: { section: 28, entry: 12, title: 12 },
  regions: [header$1, main$1, sidebar],
  fallbackRegion: "main",
  defaultRegions: {
    summary: "main",
    experience: "main",
    education: "main",
    projects: "main",
    certifications: "main",
    awards: "main",
    volunteering: "main",
    publications: "main",
    references: "main",
    custom: "main",
    contact: "sidebar",
    skills: "sidebar",
    languages: "sidebar",
    interests: "sidebar"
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
      titleSize: 12,
      titleColor: "accent",
      titleFont: "bold",
      separator: "@",
      separatorColor: "accent",
      separatorFont: "semibold",
      orgSize: 12,
      orgColor: "text",
      orgFont: "body",
      metaSize: 8,
      metaColor: "text",
      metaFont: "italic",
      metaOpacity: 0.8,
      metaUppercase: true,
      metaTracking: 0.16,
      headerGap: 4,
      innerGap: 8,
      textSize: 10,
      textLh: 16,
      textColor: "body"
    },
    chips: {
      size: 9,
      lh: 14,
      color: "body",
      border: "accent",
      font: "body",
      radius: 2,
      padX: 6,
      padY: 2,
      gap: 4
    },
    table: { size: 10, lh: 16, color: "body", labelColor: "text", rowGap: 4, rule: "muted" },
    divider: { color: "muted", width: 0.75 },
    photo: { size: 72, radius: 36 },
    kinds: {
      // The intro paragraph is italic in the design.
      summary: { font: "italic" },
      // Contact is plain stacked lines with underlined links, no bullets.
      contact: { color: "text", marker: "none", indent: 0, gap: 8, underlineLinks: true }
    }
  }
};
const ink = {
  background: "transparent",
  text: "#000000",
  body: "#000000",
  muted: "#000000",
  accent: "#000000"
};
const header = {
  id: "header",
  label: "Header",
  position: "top",
  ...ink,
  padding: [0, 0, 0, 0],
  identity: true,
  accepts: false,
  besideColumn: "contacts"
};
const contacts = {
  id: "contacts",
  label: "Contacts column",
  position: "left",
  width: 35.8,
  ...ink,
  padding: [0, 20, 0, 0]
};
const main = {
  id: "main",
  label: "Middle column",
  position: "left",
  width: 31.76,
  ...ink,
  padding: [25, 20, 0, 0]
};
const side = {
  id: "side",
  label: "Right column",
  position: "right",
  width: 32.44,
  ...ink,
  padding: [25, 0, 0, 0]
};
const plain = { size: 9, lh: 10.41, color: "body", font: "body", marker: "none", indent: 0, gap: 4 };
const aurora = {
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
    heading: '"Syne:Name", "Syne", ui-sans-serif, system-ui, sans-serif'
  },
  spacing: { section: 33, entry: 18, title: 16 },
  regions: [header, contacts, main, side],
  fallbackRegion: "main",
  defaultRegions: {
    contact: "contacts",
    summary: "main",
    experience: "main",
    education: "main",
    projects: "main",
    volunteering: "main",
    publications: "main",
    references: "main",
    custom: "main",
    skills: "side",
    languages: "side",
    interests: "side",
    certifications: "side",
    awards: "side"
  },
  defaultDisplay: { skills: "bullets", languages: "table" },
  styles: {
    name: { size: 40, color: "text", lh: 0.8, inlineRole: true },
    role: { size: 40, color: "text", lh: 0.8, font: "body" },
    sectionTitle: {
      size: 9,
      color: "text",
      font: "bold",
      uppercase: true,
      numbered: true,
      rule: { color: "text", width: 0.25, gap: 5 }
    },
    text: { size: 9, lh: 10.41, color: "text", font: "body" },
    bullets: plain,
    numbered: { ...plain, marker: "decimal", indent: 12 },
    entry: {
      titleSize: 12,
      titleColor: "text",
      titleFont: "semibold",
      separator: "",
      separatorColor: "text",
      separatorFont: "body",
      orgSize: 9,
      orgColor: "text",
      orgFont: "body",
      metaSize: 8,
      metaColor: "text",
      metaFont: "body",
      metaOpacity: 1,
      metaUppercase: false,
      metaTracking: 0,
      headerGap: 5,
      innerGap: 5,
      textSize: 9,
      textLh: 10.41,
      textColor: "text",
      metaFirst: true,
      stack: true
    },
    chips: {
      size: 9,
      lh: 10.41,
      color: "text",
      border: "text",
      font: "body",
      radius: 0,
      padX: 6,
      padY: 2,
      gap: 6
    },
    table: {
      size: 9,
      lh: 10.41,
      color: "text",
      labelColor: "text",
      rowGap: 6,
      rule: "text",
      valueAlign: "right",
      rules: false,
      labelBold: false
    },
    divider: { color: "text", width: 0.25 },
    photo: { size: 72, radius: 0 },
    kinds: {
      // Contacts: small upper-case label face, plain stacked lines.
      contact: { size: 8, lh: 10, color: "text", font: "bold", marker: "none", indent: 0, gap: 8, uppercase: true },
      // Skills: two columns, row by row.
      skills: { ...plain, gap: 12, columns: 2 }
    }
  }
};
const singleRegion = {
  id: "main",
  label: "Main",
  position: "left",
  width: 100,
  background: "transparent",
  text: "#14141a",
  body: "#404040",
  muted: "#737373",
  accent: "#000000",
  padding: [0, 0, 0, 0]
};
const legacy = (id, name, description) => ({
  kind: "legacy",
  id,
  name,
  description,
  thumbnail: `/templates/${id}.png`,
  features: { contact: false, display: false },
  regions: [singleRegion],
  fallbackRegion: "main",
  defaultRegions: {}
});
const DEFAULT_TEMPLATE_ID = "default";
const CANDIDATES = [
  legacy("default", "Default", "Serif header, mono section rules and hairline skill chips"),
  legacy("minimal", "Minimal", "Clean typographic layout with hairline rules"),
  legacy("tile", "Tile", "Structured two-column editorial grid"),
  azure,
  aurora
];
function loadTemplates(candidates) {
  const valid = [];
  for (const t of candidates) {
    const problems = validateTemplate(t);
    if (problems.length) {
      console.error(`Template "${t?.id}" is invalid and was not loaded:
 - ${problems.join("\n - ")}`);
    } else {
      valid.push(t);
    }
  }
  if (!valid.some((t) => t.id === DEFAULT_TEMPLATE_ID)) {
    console.error("The default template failed validation; using a built-in single-region fallback.");
    valid.unshift(legacy("default", "Default", "Fallback"));
  }
  return valid;
}
const TEMPLATES = loadTemplates(CANDIDATES);
const getTemplate = (id) => TEMPLATES.find((t) => t.id === id);
const resolveTemplate = (id) => getTemplate(id) ?? getTemplate(DEFAULT_TEMPLATE_ID);
const acceptingRegions = (t) => t.regions.filter((r) => r.accepts !== false);
const sectionKey = (s) => s.type === "list" ? s.preset ?? "custom" : s.type;
function resolveRegion(s, t) {
  const usable = (id) => !!id && acceptingRegions(t).some((r) => r.id === id);
  if (s.region) return usable(s.region) ? s.region : t.fallbackRegion;
  const preferred = t.defaultRegions[sectionKey(s)];
  return usable(preferred) ? preferred : t.fallbackRegion;
}
export {
  TEMPLATES as T,
  acceptingRegions as a,
  resolveTemplate as b,
  resolveRegion as r,
  sectionKey as s
};
