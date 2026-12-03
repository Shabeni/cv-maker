<script lang="ts">
  import { blk } from "$lib/state/layout.svelte";
  import { listItemLabel, type ListItem } from "../content.svelte";
  let { items, secId }: { items: ListItem[]; secId: string } = $props();
</script>

<ul class="b-chips">
  {#each items as item (item.blockId)}
    <li {@attach blk(item.blockId, listItemLabel(secId, "Chip"))}>{item.text}</li>
  {/each}
</ul>

<style>
  .b-chips { display: flex; flex-wrap: wrap; gap: var(--ch-gap); margin: 0; padding: 0; list-style: none; }
  li {
    padding: var(--ch-pady) var(--ch-padx);
    border: 0.75pt solid var(--ch-border);
    border-radius: var(--ch-radius);
    color: var(--ch-color);
    font-family: var(--ch-ff);
    font-weight: var(--ch-fw);
    font-size: var(--ch-size);
    line-height: var(--ch-lh);
  }
</style>
