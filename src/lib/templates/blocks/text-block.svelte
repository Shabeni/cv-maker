<script lang="ts">
  import { blk } from "$lib/state/layout.svelte";
  let { text, secId }: { text: string; secId: string } = $props();
</script>

<p class="b-text" {@attach blk(`text:${secId}`, "Text")}>{text}</p>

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
