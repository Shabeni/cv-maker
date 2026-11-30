<script lang="ts">
  import type { Snippet } from "svelte";
  import FigIcon from "$lib/ui/fig-icon.svelte";
  import type { FigIconName } from "$lib/ui/figicons";

  interface Props {
    title: string;
    icon: FigIconName;
    count?: number;
    /** Singular/plural noun shown in the count tag, e.g. "role" -> "2 roles". */
    unit?: [string, string];
    defaultOpen?: boolean;
    children: Snippet;
  }

  let { title, icon, count, unit, defaultOpen = true, children }: Props = $props();
  let open = $state(true);

  $effect.pre(() => {
    open = defaultOpen;
  });

  const countLabel = $derived(
    typeof count !== "number"
      ? ""
      : `${count} ${unit ? unit[count === 1 ? 0 : 1] : count === 1 ? "item" : "items"}`,
  );
</script>

<section class="ed-section">
  <button
    type="button"
    class="ed-section-head"
    aria-expanded={open}
    onclick={() => (open = !open)}
  >
    <span class="ed-section-title">
      <span class="ed-section-icon"><FigIcon name={icon} /></span>
      <span>{title}</span>
      {#if countLabel}
        <span class="tag tag-sm">{countLabel}</span>
      {/if}
    </span>
    <FigIcon name={open ? "chevron-up" : "chevron-down"} class="ed-chevron" />
  </button>

  {#if open}
    <div class="ed-section-body">
      {@render children()}
    </div>
  {/if}
</section>
