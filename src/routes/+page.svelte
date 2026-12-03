<script lang="ts">
  import { LEGACY_COMPONENTS } from "$lib/templates";
  import TemplateRenderer from "$lib/templates/renderer.svelte";
  import { activeTemplate } from "$lib/templates/active.svelte";

  import Ui from "$lib/ui/index.svelte";
  import { onMount } from "svelte";
  import { ui } from "$lib/state/index.svelte";

  // Original templates are real components; every config template goes through one renderer.
  const tpl = $derived(activeTemplate());
  const Legacy = $derived(tpl.kind === "legacy" ? LEGACY_COMPONENTS[tpl.id] : null);

  onMount(() => {
    document.body.style.overflow = ui.mode == "split"
      ? "hidden"
      : "visible";
  });
</script>

<Ui>
  {#if tpl.kind === "config"}
    <TemplateRenderer config={tpl} />
  {:else if Legacy}
    <Legacy />
  {/if}
</Ui>
