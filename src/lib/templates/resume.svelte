<script lang="ts">
  import { LEGACY_COMPONENTS } from "$lib/templates";
  import TemplateRenderer from "./renderer.svelte";
  import { activeTemplate } from "./active.svelte";

  const tpl = $derived(activeTemplate());
  const Legacy = $derived(tpl.kind === "legacy" ? LEGACY_COMPONENTS[tpl.id] : null);
</script>

{#if tpl.kind === "config"}
  <TemplateRenderer config={tpl} />
{:else if Legacy}
  <Legacy />
{/if}
