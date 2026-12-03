<script lang="ts">
  import { blk } from "$lib/state/layout.svelte";
  import { listItemLabel, type ListItem } from "../content.svelte";

  let { items, ordered = false, secId, columns = 1 }: { items: ListItem[]; ordered?: boolean; secId: string; columns?: number } = $props();
</script>

<svelte:element
  this={ordered ? "ol" : "ul"}
  class="b-list"
  class:ordered
  class:multi={columns > 1}
  style={columns > 1 ? `--li-cols:${columns}` : undefined}
>
  {#each items as item (item.blockId)}
    <li {@attach blk(item.blockId, listItemLabel(secId, "List item"))}>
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
    text-transform: var(--li-tf, none);
  }
  /* Optional multi-column layout, filled row by row. */
  .b-list.multi {
    display: grid;
    grid-template-columns: repeat(var(--li-cols), minmax(0, 1fr));
    column-gap: 10pt;
    row-gap: var(--li-gap);
  }
  .b-list.multi li + li { margin-top: 0; }
  .b-list.ordered {
    padding-left: var(--ol-indent);
    list-style-type: var(--ol-marker);
    font-family: var(--ol-ff);
    font-weight: var(--ol-fw);
    font-style: var(--ol-fs);
    font-size: var(--ol-size);
    line-height: var(--ol-lh);
    color: var(--ol-color);
    text-transform: var(--ol-tf, none);
  }
  li + li { margin-top: var(--li-gap); }
  .ordered li + li { margin-top: var(--ol-gap); }
  a { color: inherit; text-decoration: var(--li-link); }
  .ordered a { text-decoration: var(--ol-link); }
</style>
