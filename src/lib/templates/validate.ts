import type { Template, RegionConfig } from "./types";

const approx = (a: number, b: number) => Math.abs(a - b) < 0.01;

/** Returns a list of problems; an empty list means the template is valid. */
export function validateTemplate(t: Template): string[] {
  const errors: string[] = [];
  const id = t?.id ?? "(no id)";
  const err = (msg: string) => errors.push(`[template ${id}] ${msg}`);

  if (!t || typeof t !== "object") return [`[template ${id}] config is not an object`];
  if (!t.id) err("missing id");
  if (!t.name) err("missing name");

  const regions: RegionConfig[] = Array.isArray(t.regions) ? t.regions : [];
  if (regions.length < 1) {
    err("needs at least one region");
    return errors;
  }

  const ids = new Set<string>();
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
    if (r.besideColumn !== undefined) {
      const col = regions.find((c) => c.id === r.besideColumn);
      if (r.position !== "top") err(`region "${r.id}": besideColumn only applies to a top region`);
      else if (!col || col.position === "top") err(`region "${r.id}": besideColumn "${r.besideColumn}" is not a column region`);
      else if (columns.length < 2) err(`region "${r.id}": besideColumn needs at least two column regions`);
    }
  }

  for (const [kind, region] of Object.entries(t.defaultRegions ?? {})) {
    if (!ids.has(region as string)) err(`defaultRegions.${kind} points to unknown region "${region}"`);
  }

  if (t.kind === "config") {
    if (regions.filter((r) => r.identity).length !== 1) err("exactly one region must have identity: true");
    if (!t.fonts?.body || !t.fonts?.heading) err("fonts.body and fonts.heading are required");
    if (!t.styles) err("styles are required");
  }
  return errors;
}
