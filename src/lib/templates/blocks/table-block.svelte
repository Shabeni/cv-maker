<script lang="ts">
  import { blk } from "$lib/state/layout.svelte";
  import type { ListItem } from "../content.svelte";
  let { items, secId }: { items: ListItem[]; secId: string } = $props();

  // "Label — value", "Label | value" or "Label: value". Rows without a separator span both columns.
  const split = (text: string): [string, string | null] => {
    const m = text.match(/^(.*?)\s*(?:—|–|\||:)\s+(.*)$/);
    return m && m[1] && m[2] ? [m[1], m[2]] : [text, null];
  };
</script>

<div class="b-table" role="table">
  {#each items as item, j}
    {@const [label, value] = split(item.text)}
    <div class="row" role="row" {@attach blk(`row:${secId}:${j}`, "Table row")}>
      {#if value !== null}
        <span class="label" role="cell">{label}</span>
        <span class="value" role="cell">{value}</span>
      {:else}
        <span class="label span" role="cell">{label}</span>
      {/if}
    </div>
  {/each}
</div>

<style>
  .b-table { display: flex; flex-direction: column; font-size: var(--tb-size); line-height: var(--tb-lh); font-family: var(--tx-ff); }
  .row {
    display: grid;
    grid-template-columns: minmax(0, 0.42fr) minmax(0, 1fr);
    column-gap: 8pt;
    padding: var(--tb-gap) 0;
    border-bottom: var(--tb-rule-w, 0.5pt) solid var(--tb-rule);
    color: var(--tb-color);
  }
  .row:last-child { border-bottom: 0; }
  .label { color: var(--tb-label); font-weight: var(--tb-label-fw, 600); }
  .value { text-align: var(--tb-align, left); }
  .span { grid-column: 1 / -1; font-weight: 400; color: var(--tb-color); }
</style>
