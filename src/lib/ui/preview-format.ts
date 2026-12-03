export type BlockColor = "accent" | "text" | "muted" | `#${string}`;
export type Alignment = "left" | "center" | "right";

export function hexColor(value: unknown): `#${string}` | undefined {
  if (typeof value !== "string") return;
  const hex = value.trim().toLowerCase();
  if (/^#[0-9a-f]{6}$/.test(hex)) return hex as `#${string}`;
  if (/^#[0-9a-f]{3}$/.test(hex)) return `#${[...hex.slice(1)].map((c) => c + c).join("")}`;
}

export function normalizeColor(value: unknown): BlockColor | undefined {
  return value === "accent" || value === "text" || value === "muted" ? value : hexColor(value);
}

export function colorCSS(value: BlockColor) {
  return value.startsWith("#") ? value :
    `var(--r-${value}, var(${value === "muted" ? "--ink-5" : "--ink"}))`;
}

export const clampPoints = (size: number) => Math.min(72, Math.max(6, size));
export const pxToPt = (px: number) => px * 0.75;
export const ptToPx = (pt: number) => pt / 0.75;

// The template-specific names are single-face aliases. Use the bundled family
// when requesting a new weight/style, never for the untouched template face.
const aliases: Record<string, string> = {
  "Instrument Sans:Regular": "Instrument Sans",
  "Instrument Sans:Medium": "Instrument Sans",
  "Instrument Serif:Regular": "Instrument Serif",
  "Geist Mono:Regular": "Geist Mono",
  "Geist Mono:Medium": "Geist Mono",
  "Geist Mono:SemiBold": "Geist Mono",
  "Mulish:Regular": "Mulish",
  "Mulish:Italic": "Mulish",
  "Mulish:SemiBold": "Mulish",
  "Mulish:Bold": "Mulish",
  "Syne:Name": "Syne",
  "Syne:Label": "Syne",
};

export function fontVariant(families: string, weight: number, italic: boolean): string | undefined {
  const first = families.split(",")[0].trim().replace(/^["']|["']$/g, "");
  const family = aliases[first] ?? first;
  const style = italic ? "italic" : "normal";
  const faces = [...document.fonts].filter((face) => face.family.replace(/^["']|["']$/g, "") === family);
  // Generic families are supplied by the platform rather than @font-face.
  const generic = ["system-ui", "ui-sans-serif", "ui-serif", "ui-monospace", "sans-serif", "serif", "monospace"].includes(family);
  const hasVariant = faces.some((face) => {
    const [low, high = low] = face.weight.split(/\s+/).map((v) => v === "normal" ? 400 : v === "bold" ? 700 : Number(v));
    return face.style === style && weight >= low && weight <= high;
  });
  if (!generic && !hasVariant) return;
  return family === first ? families : `"${family}", ${families}`;
}

export function alignBlock(node: HTMLElement, align: Alignment, set: (key: string, value: string) => void, cs: CSSStyleDeclaration) {
  set("text-align", align);
  const parent = node.parentElement && getComputedStyle(node.parentElement);
  if (parent?.display.includes("flex")) {
    if (parent.flexDirection.startsWith("row")) set("flex-grow", "1");
    else set("align-self", "stretch");
    set("min-width", "0");
  } else if (cs.display === "inline") {
    set("display", "block");
  }
  if (cs.display.includes("flex") && cs.flexDirection.startsWith("row")) {
    set("justify-content", align === "center" ? "center" : align === "right" ? "flex-end" : "flex-start");
  }
}

const rgb = (color: string) => color.match(/[\d.]+/g)?.slice(0, 3).map(Number) ?? [];
export function computedHex(color: string): `#${string}` {
  const channels = rgb(color);
  return hexColor(color) ?? (channels.length === 3
    ? `#${channels.map((n) => Math.round(n).toString(16).padStart(2, "0")).join("")}` : "#000000");
}

export function contrastRatio(color: string, background: string) {
  const luminance = (v: string) => {
    const h = computedHex(v);
    return [0.2126, 0.7152, 0.0722].reduce((sum, weight, i) => {
      const c = parseInt(h.slice(1 + i * 2, 3 + i * 2), 16) / 255;
      return sum + weight * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    }, 0);
  };
  const a = luminance(color), b = luminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

export function blockBackground(node: HTMLElement) {
  // Composite translucent surfaces from the paper up. A template's base paper
  // color is the fallback for photo/gradient backgrounds.
  const layers: number[][] = [];
  for (let el: HTMLElement | null = node; el; el = el.parentElement) {
    const channels = getComputedStyle(el).backgroundColor.match(/[\d.]+/g)?.map(Number);
    if (channels && channels[3] !== 0) layers.push(channels);
    if (channels?.length === 3 || channels?.[3] === 1 || el.id === "resume") break;
  }
  const bg = layers.reverse().reduce((under, [r, g, b, a = 1]) =>
    under.map((v, i) => v * (1 - a) + [r, g, b][i] * a), [255, 255, 255]);
  return `rgb(${bg.join(", ")})`;
}
