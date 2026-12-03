<script lang="ts">
  import { blk } from "$lib/state/layout.svelte";
  import { listItemLabel, textBlockId, type ListItem } from "../content.svelte";
  let { text, secId, items }: { text: string; secId: string; items?: ListItem[] } = $props();
</script>

<p class="b-text" {@attach blk(textBlockId(secId), secId === "summary" ? "Summary text" : "Text")}>{#if items}{#each items as item, i (item.blockId)}<span {@attach blk(item.blockId, listItemLabel(secId, "List item"))}>{item.text}</span>{i < items.length - 1 ? ", " : ""}{/each}{:else}{text}{/if}</p>

<style>
  .b-text {
    margin: 0;
    white-space: pre-line;
    font-family: var(--tx-ff);
    font-weight: var(--tx-fw);
    font-style: var(--tx-fs);
    font-size: var(--tx-size);
    line-height: var(--tx-lh);
    color: var(--tx-color);
  }
</style>
