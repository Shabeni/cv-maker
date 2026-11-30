<script lang="ts">
  import { tick } from "svelte";
  import FigIcon from "$lib/ui/fig-icon.svelte";
  import { layout, addSection, SECTION_PRESETS } from "$lib/state/layout.svelte";

  let open = $state(false);
  let wrap = $state<HTMLElement | null>(null);

  const used = (title: string) => layout.sections.some((s) => s.type === "list" && s.defaultTitle === title);

  const add = async (title: string, custom = false) => {
    open = false;
    const id = addSection(title, custom);
    await tick();
    document.getElementById(`sec-${id}`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };
</script>

<svelte:window
  onpointerdown={(e) => {
    if (open && wrap && !wrap.contains(e.target as Node)) open = false;
  }}
/>

<div class="menu-wrap" style="display: flex;" bind:this={wrap}>
  <button
    type="button"
    class="ed-add"
    style="height: 40px;"
    aria-haspopup="menu"
    aria-expanded={open}
    onclick={() => (open = !open)}
  >
    <FigIcon name="plus-md" />
    Add section
  </button>

  {#if open}
    <div
      class="menu up left"
      style="right: 0; min-width: 0;"
      role="menu"
      tabindex="-1"
      onkeydown={(e) => e.key === "Escape" && (open = false)}
    >
      {#each SECTION_PRESETS as title}
        <button type="button" role="menuitem" class="menu-item" disabled={used(title)} onclick={() => add(title)}>
          {title}
          {#if used(title)}<span style="margin-left: auto; color: var(--placeholder);">added</span>{/if}
        </button>
      {/each}
      <div class="menu-sep"></div>
      <button type="button" role="menuitem" class="menu-item" onclick={() => add("Custom section", true)}>
        <i class="i-tabler:plus"></i>Custom section
      </button>
    </div>
  {/if}
</div>
