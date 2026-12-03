<script lang="ts">
  import { data } from "$lib/state/index.svelte";
  import { renderTypeOf, resumeTitle, blk, gapAnchor, keyOf, type SectionState } from "$lib/state/layout.svelte";
  import type { ConfigTemplate, RegionConfig } from "../types";
  import { kindVars } from "../tokens";
  import { itemsOf, textOf } from "../content.svelte";
  import TextBlock from "./text-block.svelte";
  import ListBlock from "./list-block.svelte";
  import ChipsBlock from "./chips-block.svelte";
  import TableBlock from "./table-block.svelte";
  import EntryBlock from "./entry-block.svelte";
  import PhotoBlock from "./photo-block.svelte";
  import DividerBlock from "./divider-block.svelte";

  interface Props {
    sec: SectionState;
    tpl: ConfigTemplate;
    region: RegionConfig;
    sectionOffset: number;
    entryOffset: number;
  }
  let { sec, tpl, region, sectionOffset, entryOffset }: Props = $props();

  // The component is chosen from the explicit type, never from what the content looks like.
  const resolved = $derived(renderTypeOf(sec, tpl));
  const type = $derived(resolved.type);
  const title = $derived(resumeTitle(sec, tpl.id));
  const showTitle = $derived(!tpl.hideTitleFor?.includes(keyOf(sec)) && type !== "divider");
  const items = $derived(itemsOf(sec));
  const entryKind = $derived(sec.type === "experience" || sec.type === "education" || sec.type === "projects" ? sec.type : null);
</script>

<section
  class="sec"
  data-section={sec.id}
  data-section-title={title}
  data-page-break={sec.pageBreak ? "true" : undefined}
  style={kindVars(tpl, region, keyOf(sec))}
  {@attach blk(`section:${sec.id}`, `Section · ${title}`)}
  {@attach gapAnchor(`section:${sec.id}`, "section", sectionOffset)}
>
  {#if showTitle}
    <h2 class="sec-title" {@attach blk(`title:${sec.id}`, "Section title")}>{title}</h2>
  {/if}

  {#if type === "entry" && entryKind}
    <EntryBlock kind={entryKind} secId={sec.id} offset={entryOffset} />
  {:else if type === "bullets"}
    <ListBlock {items} secId={sec.id} />
  {:else if type === "numbered"}
    <ListBlock {items} ordered secId={sec.id} />
  {:else if type === "chips"}
    <ChipsBlock {items} secId={sec.id} />
  {:else if type === "table"}
    <TableBlock {items} secId={sec.id} />
  {:else if type === "photo"}
    <PhotoBlock />
  {:else if type === "divider"}
    <DividerBlock />
  {:else}
    <!-- "text", an "entry" with no entry source, or any unknown type: plain text, never a crash. -->
    <TextBlock text={textOf(sec, resolved.comma) || (items.map((i) => i.text).join(", "))} secId={sec.id} />
  {/if}
</section>

<style>
  .sec { display: flex; flex-direction: column; gap: var(--g-title); min-width: 0; }
  .sec-title {
    margin: 0;
    font-family: var(--st-ff);
    font-weight: var(--st-fw);
    font-size: var(--st-size);
    line-height: 1.25;
    color: var(--st-color);
    text-transform: var(--st-tf);
    letter-spacing: var(--st-tracking);
  }
</style>
