<script lang="ts">
  import { blk } from "$lib/state/layout.svelte";
  import type { ListItem } from "../content.svelte";

  let { items, ordered = false, secId }: { items: ListItem[]; ordered?: boolean; secId: string } = $props();
</script>

<svelte:element this={ordered ? "ol" : "ul"} class="b-list" class:ordered>
  {#each items as item, j}
    <li {@attach blk(`bullet:${secId}:0:${j}`, "List item")}>
      {#if item.href}<a href={item.href} target="_blank">{item.text}</a>{:else}{item.text}{/if}
    </li>
  {/each}
</svelte:element>

<style>
  /* Bullets and numbered lists read different variable sets so each can be styled on its own. */
  .b-list {
    margin: 0;
    padding: 0 0 0 var(--li-indent);
    list-style-type: var(--li-marker);
    font-family: var(--li-ff);
    font-weight: var(--li-fw);
    font-style: var(--li-fs);
    font-size: var(--li-size);
    line-height: var(--li-lh);
    color: var(--li-color);
  }
  .b-list.ordered {
    padding-left: var(--ol-indent);
    list-style-type: var(--ol-marker);
    font-family: var(--ol-ff);
    font-weight: var(--ol-fw);
    font-style: var(--ol-fs);
    font-size: var(--ol-size);
    line-height: var(--ol-lh);
    color: var(--ol-color);
  }
  li + li { margin-top: var(--li-gap); }
  .ordered li + li { margin-top: var(--ol-gap); }
  a { color: inherit; text-decoration: var(--li-link); }
  .ordered a { text-decoration: var(--ol-link); }
</style>
