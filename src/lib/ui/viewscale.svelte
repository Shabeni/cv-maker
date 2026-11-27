<script lang="ts">
  import { ui } from "$lib/state/index.svelte";
</script>

<div
  style="
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0 0.5rem;
    color: var(--muted-fg);
    flex-shrink: 0;
  "
>
  <i class="i-iconamoon:zoom-in" style="font-size: 0.9rem; flex-shrink: 0;"></i>
  <input
    type="range"
    min="30"
    max="100"
    bind:value={ui.viewScale}
    style="width: 80px; cursor: pointer;"
    aria-label="Preview zoom level"
  />
  <span style="width: 3.5ch; font-size: 0.8125rem; font-variant-numeric: tabular-nums;">{ui.viewScale}%</span>
</div>
