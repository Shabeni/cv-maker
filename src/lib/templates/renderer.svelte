<script lang="ts">
  import { data } from "$lib/state/index.svelte";
  import { sectionsFor, blk, renderTypeOf, photo, keyOf } from "$lib/state/layout.svelte";
  import EmptyPreview from "$lib/ui/empty-preview.svelte";
  import type { ConfigTemplate, RegionConfig } from "./types";
  import { resolveRegion } from "./registry";
  import { rootVars, regionVars } from "./tokens";
  import { hasContent } from "./content.svelte";
  import SectionBlock from "./blocks/section-block.svelte";
  import PhotoBlock from "./blocks/photo-block.svelte";

  // One renderer for every config template: it only loops over regions and draws sections.
  let { config }: { config: ConfigTemplate } = $props();

  const PX_PER_PT = 96 / 72;
  const sectionOffset = $derived(config.spacing.section * PX_PER_PT - 24);
  const entryOffset = $derived(config.spacing.entry * PX_PER_PT - 12);

  // Optional layout: a top region that sits above the columns to the right of one narrow column.
  const nestHeader = $derived(config.regions.find((r) => r.position === "top" && r.besideColumn));
  const top = $derived(config.regions.filter((r) => r.position === "top" && r !== nestHeader));
  const columns = $derived(config.regions.filter((r) => r.position !== "top"));
  const beside = $derived(nestHeader ? columns.find((r) => r.id === nestHeader.besideColumn) : undefined);
  const rest = $derived(beside ? columns.filter((r) => r !== beside) : []);
  const restTotal = $derived(rest.reduce((n, r) => n + (r.width ?? 0), 0));

  const all = $derived(sectionsFor(config));
  const allHidden = $derived(all.every((s) => s.hidden));

  // A section is drawn in the region it resolves to (saved region if this template has it,
  // otherwise the fallback region). The saved value itself is never changed here.
  const inRegion = (id: string) =>
    all.filter((s) => {
      if (s.hidden || resolveRegion(s, config) !== id) return false;
      const r = renderTypeOf(s, config);
      return hasContent(s, r.type, r.comma);
    });

  // Customize's margin controls add to / subtract from the template's own margins.
  const eff = (side: "t" | "r" | "b" | "l", pts: number) => `calc(${pts}pt + var(--pad-${side}, 12mm) - 12mm)`;

  // "01", "02"... in reading order (regions in config order, then section order).
  const numbers = $derived.by(() => {
    const map: Record<string, number> = {};
    if (!config.styles.sectionTitle.numbered) return map;
    let n = 0;
    for (const r of config.regions) {
      if (r.accepts === false) continue;
      for (const s of inRegion(r.id)) {
        if (renderTypeOf(s, config).type === "divider" || config.hideTitleFor?.includes(keyOf(s))) continue;
        map[s.id] = ++n;
      }
    }
    return map;
  });

  const rootStyle = $derived(
    [
      rootVars(config),
      `--tpl-mt:${eff("t", config.margin[0])}`,
      `--tpl-mr:${eff("r", config.margin[1])}`,
      `--tpl-mb:${eff("b", config.margin[2])}`,
      `--tpl-ml:${eff("l", config.margin[3])}`,
      config.bleed
        ? "--page-h:calc(297mm - 1mm)"
        : "--page-h:calc(297mm - var(--tpl-mt) - var(--tpl-mb) - 1mm)",
      // Bleed: cancel the sheet padding so regions touch the paper edge. Otherwise: margins only.
      config.bleed
        ? "margin:calc(-1 * var(--pad-t, 12mm)) calc(-1 * var(--pad-r, 12mm)) calc(-1 * var(--pad-b, 12mm)) calc(-1 * var(--pad-l, 12mm))"
        : "margin:calc(var(--tpl-mt) - var(--pad-t, 12mm)) calc(var(--tpl-mr) - var(--pad-r, 12mm)) calc(var(--tpl-mb) - var(--pad-b, 12mm)) calc(var(--tpl-ml) - var(--pad-l, 12mm))",
    ].join(";"),
  );

  /** Region padding in pt. For bleed templates, regions on the page edge also carry the page margin. */
  function padding(r: RegionConfig): string {
    const [pt_, pr, pb, pl] = r.padding;
    const edge = { t: false, r: false, b: false, l: false };
    if (config.bleed) {
      const firstTop = top[0];
      const lastTop = top[top.length - 1];
      if (r === nestHeader) {
        edge.t = !top.length;
        edge.r = true;
      } else if (r.position === "top") {
        edge.t = r === firstTop;
        edge.l = edge.r = true;
        edge.b = !columns.length && r === lastTop;
      } else {
        // Columns under the nested header start below it, which already carries the top margin.
        edge.t = !top.length && !rest.includes(r);
        edge.b = true;
        edge.l = r === columns[0];
        edge.r = r === columns[columns.length - 1];
      }
    }
    const v = (n: number, e: boolean, side: "t" | "r" | "b" | "l", m: number) =>
      e ? `calc(${n}pt + ${eff(side, m)})` : `${n}pt`;
    return [v(pt_, edge.t, "t", config.margin[0]), v(pr, edge.r, "r", config.margin[1]), v(pb, edge.b, "b", config.margin[2]), v(pl, edge.l, "l", config.margin[3])].join(" ");
  }

  // Print only: column backgrounds/dividers are painted by a page-fixed layer, which Chromium
  // repeats on every page, so a sidebar reaches the bottom of page 2 as well as page 1.
  const bgLayers = $derived.by(() => {
    let left = 0;
    return columns.map((r) => {
      const layer = { r, left, width: r.width ?? 0 };
      left += r.width ?? 0;
      return layer;
    }).filter(({ r }) => r.background !== "transparent" || r.divider);
  });
  function layerStyle(l: { r: RegionConfig; left: number; width: number }): string {
    const parts = [`--bg-left:${l.left}%`, `--bg-w:${l.width}%`, `background:${l.r.background}`];
    if (l.r.divider) parts.push(`border-${l.r.divider.side}:${l.r.divider.width}pt solid ${l.r.divider.color}`);
    return parts.join(";");
  }

  // Only needed when a column paints its own background: keeps that print layer off the header.
  const opaqueTop = $derived(columns.some((c) => c.background !== "transparent" || c.divider));

  function regionStyle(r: RegionConfig, basis?: number): string {
    // Top regions are opaque so a print-time sidebar layer never shows through the header.
    const bg = r.position === "top" && r.background === "transparent" && opaqueTop ? config.paper : r.background;
    const parts = [regionVars(config, r), `background:${bg}`, `color:${r.text}`, `padding:${padding(r)}`];
    if (r.position !== "top") parts.push(`flex:0 0 ${basis ?? r.width}%`);
    if (r.divider) parts.push(`border-${r.divider.side}:${r.divider.width}pt solid ${r.divider.color}`);
    return parts.join(";");
  }
</script>

<div
  class="tpl"
  class:bleed={config.bleed}
  data-template={config.id}
  style={rootStyle}
>
  {#snippet body(r: RegionConfig)}
    {#if r.identity}
      <div class="id">
        {#if config.features.photo && photo.src}<PhotoBlock />{/if}
        {#if config.styles.name.inlineRole}
          <h1 class="nm">
            <span {@attach blk("name", "Name")}>{data.details.name}</span>{#if data.details.role}<span {@attach blk("role", "Role")}>, {data.details.role}</span>{/if}
          </h1>
        {:else}
          <h1 class="nm" {@attach blk("name", "Name")}>{data.details.name}</h1>
          {#if data.details.role}
            <p class="ro" {@attach blk("role", "Role")}>{data.details.role}</p>
          {/if}
        {/if}
      </div>
    {/if}
    {#if r.accepts !== false}
      <div class="stack">
        {#each inRegion(r.id) as sec (sec.id)}
          <SectionBlock {sec} tpl={config} region={r} {sectionOffset} {entryOffset} number={numbers[sec.id]} />
        {/each}
      </div>
    {/if}
  {/snippet}

  {#if config.bleed}
    <!-- Print only: repeats the page background on every page (see .paper-bg below). -->
    <div class="paper-bg" aria-hidden="true"></div>
  {/if}

  {#each top as r (r.id)}
    <div class="rg top" data-region={r.id} style={regionStyle(r)}>{@render body(r)}</div>
  {/each}

  {#if columns.length}
    <div class="cols">
      {#each bgLayers as l (l.r.id)}
        <div class="rg-bg" aria-hidden="true" style={layerStyle(l)}></div>
      {/each}
      {#if beside && nestHeader}
        <div class="rg col" data-region={beside.id} style={regionStyle(beside)}>{@render body(beside)}</div>
        <div class="rest" style="flex:0 0 {restTotal}%">
          <div class="rg top" data-region={nestHeader.id} style={regionStyle(nestHeader)}>{@render body(nestHeader)}</div>
          <div class="cols">
            {#each rest as r (r.id)}
              <div class="rg col" data-region={r.id} style={regionStyle(r, ((r.width ?? 0) / restTotal) * 100)}>{@render body(r)}</div>
            {/each}
          </div>
        </div>
      {:else}
        {#each columns as r (r.id)}
          <div class="rg col" data-region={r.id} style={regionStyle(r)}>{@render body(r)}</div>
        {/each}
      {/if}
    </div>
  {/if}

  {#if allHidden}<EmptyPreview />{/if}
</div>

<style>
  .tpl {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    box-sizing: border-box;
    background: var(--tpl-paper);
    font-size: calc(12px * var(--fs, 1));
    line-height: var(--lh, 1.5);
    isolation: isolate;
  }
  .rg-bg, .paper-bg { display: none; box-sizing: border-box; }
  .rest { display: flex; flex-direction: column; min-width: 0; }
  .rest > .cols { flex: 1; }
  @media print {
    .paper-bg { display: block; position: fixed; inset: 0; z-index: 0; background: var(--tpl-paper); }
    .rg-bg { display: block; position: fixed; top: 0; bottom: 0; left: var(--bg-left); width: var(--bg-w); z-index: 0; }
    .rg.col { position: relative; z-index: 1; background: transparent !important; border: 0 !important; }
  }
  /* Columns share the remaining height, so a coloured sidebar always reaches the page bottom. */
  .cols { display: flex; flex: 1; align-items: stretch; min-width: 0; }
  .rg {
    box-sizing: border-box;
    min-width: 0;
    /* A region that breaks across pages repaints its own background/padding on each page. */
    -webkit-box-decoration-break: clone;
    box-decoration-break: clone;
  }
  .rg.col { display: flex; flex-direction: column; }
  .rg.top { display: flex; flex-direction: column; position: relative; z-index: 2; }
  .stack { display: flex; flex-direction: column; gap: var(--g-section); min-width: 0; }
  .id { display: flex; flex-direction: column; }
  .nm {
    margin: 0;
    font-family: var(--ff-heading);
    font-weight: 700;
    font-size: var(--nm-size);
    line-height: var(--nm-lh);
    color: var(--nm-color);
  }
  .ro {
    margin: 0;
    font-family: var(--ro-ff);
    font-size: var(--ro-size);
    line-height: var(--ro-lh);
    color: var(--ro-color);
  }
</style>
