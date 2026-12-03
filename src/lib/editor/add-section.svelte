<script lang="ts">
  import { tick } from "svelte";
  import FigIcon from "$lib/ui/fig-icon.svelte";
  import {
    layout, addSection, CUSTOM_TYPES, session,
  } from "$lib/state/layout.svelte";
  import { SECTION_PRESETS, type SectionPreset } from "$lib/state/section-presets";
  import { activeTemplate } from "$lib/templates/active.svelte";
  import { acceptingRegions, defaultRegionFor } from "$lib/templates/registry";
  import type { ContentType, SectionKey } from "$lib/templates/types";

  const tpl = $derived(activeTemplate());
  // Only regions the active template really has (and that can hold sections) are ever offered.
  const regions = $derived(acceptingRegions(tpl));

  let open = $state(false);
  let wrap = $state<HTMLElement | null>(null);

  const used = (key: string) => layout.sections.some((s) => s.type === "list" && s.preset === key);

  /* ── Dialog state: "custom" step (name + type), then "region" step ── */
  type Step = "custom" | "region";
  let step = $state<Step | null>(null);
  let draftTitle = $state("");
  let draftType = $state<ContentType>("text");
  let draftPreset = $state<SectionPreset | null>(null);
  let draftRegion = $state("");
  let nameInput = $state<HTMLInputElement | null>(null);

  const customTypes = $derived(CUSTOM_TYPES.filter((t) => t.type !== "photo" || tpl.features.photo));

  const finish = async (title: string, preset: string | null, contentType: ContentType, region: string | null) => {
    step = null;
    const id = addSection({ title, preset, contentType, region });
    if (!preset) session.renaming = null;
    await tick();
    document.getElementById(`sec-${id}`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  // Skip "Where should it go?" when the template has only one region to put it in.
  const toRegionStep = (key: SectionKey) => {
    draftRegion = defaultRegionFor(key, tpl);
    step = "region";
  };

  const pickPreset = (p: SectionPreset) => {
    open = false;
    draftPreset = p;
    draftTitle = p.title;
    draftType = p.type;
    if (regions.length <= 1) finish(p.title, p.key, p.type, null);
    else toRegionStep(p.key);
  };

  const pickCustom = async () => {
    open = false;
    draftPreset = null;
    draftTitle = "Custom section";
    draftType = "text";
    step = "custom";
    await tick();
    nameInput?.focus();
    nameInput?.select();
  };

  const customNext = () => {
    const title = draftTitle.trim() || "Custom section";
    draftTitle = title;
    if (regions.length <= 1) finish(title, null, draftType, null);
    else toRegionStep("custom");
  };

  const regionDone = () => finish(draftTitle, draftPreset?.key ?? null, draftType, draftRegion);
  const close = () => (step = null);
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
      style="min-width: 0;"
      role="menu"
      tabindex="-1"
      onkeydown={(e) => e.key === "Escape" && (open = false)}
    >
      {#each SECTION_PRESETS as p}
        <button type="button" role="menuitem" class="menu-item" disabled={used(p.key)} onclick={() => pickPreset(p)}>
          {p.title}
          {#if used(p.key)}<span style="margin-left: auto; color: var(--placeholder);">added</span>{/if}
        </button>
      {/each}
      <div class="menu-sep"></div>
      <button type="button" role="menuitem" class="menu-item" onclick={pickCustom}>
        <i class="i-tabler:plus"></i>Custom section
      </button>
    </div>
  {/if}
</div>

{#if step}
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <div class="cv-dialog-scrim" onclick={(e) => e.target === e.currentTarget && close()}>
    <div
      class="cv-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-title"
      tabindex="-1"
      onkeydown={(e) => e.key === "Escape" && close()}
    >
      {#if step === "custom"}
        <h3 id="add-title">Custom section</h3>
        <p>Name it and choose how its content is shown.</p>
        <div class="ed-stack" style="margin-bottom: 16px;">
          <label class="ed-option">
            <span>Section name</span>
            <input
              class="input"
              type="text"
              maxlength="40"
              bind:this={nameInput}
              bind:value={draftTitle}
              onkeydown={(e) => e.key === "Enter" && customNext()}
            />
          </label>
          <fieldset class="opt-group">
            <legend>Content type</legend>
            {#each customTypes as t}
              <label class="opt" class:is-on={draftType === t.type}>
                <input type="radio" name="ctype" value={t.type} bind:group={draftType} />
                <span><strong>{t.label}</strong><em>{t.hint}</em></span>
              </label>
            {/each}
          </fieldset>
        </div>
        <div class="cv-dialog-actions">
          <button type="button" class="chip" onclick={close}>Cancel</button>
          <button type="button" class="btn-solid" onclick={customNext}>
            {regions.length <= 1 ? "Add section" : "Next"}
          </button>
        </div>
      {:else}
        <h3 id="add-title">Where should it go?</h3>
        <p>“{draftTitle}” in the {tpl.name} template.</p>
        <fieldset class="opt-group" style="margin-bottom: 16px;">
          <legend class="sr-only">Region</legend>
          {#each regions as r}
            <label class="opt" class:is-on={draftRegion === r.id}>
              <input type="radio" name="region" value={r.id} bind:group={draftRegion} />
              <span><strong>{r.label}</strong></span>
            </label>
          {/each}
        </fieldset>
        <div class="cv-dialog-actions">
          <button type="button" class="chip" onclick={close}>Cancel</button>
          <button type="button" class="btn-solid" onclick={regionDone}>Add section</button>
        </div>
      {/if}
    </div>
  </div>
{/if}

<style>
  .opt-group { display: flex; flex-direction: column; gap: 6px; margin: 0; padding: 0; border: 0; min-width: 0; }
  .opt-group legend { padding: 0 0 4px; font: 400 11px/16px var(--font-mono); color: var(--muted-fg); }
  .opt {
    display: flex; align-items: center; gap: 10px; padding: 8px 10px; cursor: pointer;
    border: 1px solid var(--border); border-radius: var(--radius-input);
  }
  .opt.is-on { border-color: var(--fg); background: var(--surface-2, transparent); }
  .opt span { display: flex; flex-direction: column; gap: 1px; font: 400 13px/18px var(--font-sans); }
  .opt em { font: 400 11px/16px var(--font-mono); color: var(--muted-fg); font-style: normal; }
  .opt-group :global(input[type="radio"]) { margin: 0; }
  :global(.cv-dialog) .ed-option { display: flex; flex-direction: column; gap: 4px; }
</style>
