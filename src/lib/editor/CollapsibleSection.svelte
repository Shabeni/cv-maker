<script lang="ts">
  import type { Snippet } from "svelte";
  import FigIcon from "$lib/ui/fig-icon.svelte";
  import type { FigIconName } from "$lib/ui/figicons";
  import {
    layout, session, sectionById, editorTitle, renameSection, resetSectionTitle,
    toggleHidden, deleteSection, moveSection, nudgeSection, setSectionRegion, setSectionDisplay,
    isDisplayable, isStructuredLanguages, DISPLAY_OPTIONS, renderTypeOf,
  } from "$lib/state/layout.svelte";
  import { activeTemplate } from "$lib/templates/active.svelte";
  import { acceptingRegions, resolveRegion } from "$lib/templates/registry";
  import type { DisplayChoice } from "$lib/templates/types";
  import ConfirmDialog from "./confirm-dialog.svelte";

  interface Props {
    /** Layout section this card controls. Omit for fixed cards (Personal Info). */
    sectionId?: string;
    title?: string;
    icon: FigIconName;
    count?: number;
    /** Singular/plural noun shown in the count tag, e.g. "role" -> "2 roles". */
    unit?: [string, string];
    defaultOpen?: boolean;
    children: Snippet;
  }

  let { sectionId, title = "", icon, count, unit, defaultOpen = true, children }: Props = $props();

  let open = $state(true);
  $effect.pre(() => {
    open = defaultOpen;
  });

  const sec = $derived(sectionId ? sectionById(sectionId) : undefined);
  const shownTitle = $derived(sec ? editorTitle(sec) : title);
  const canReset = $derived(!!sec && shownTitle !== sec.defaultTitle);
  const isList = $derived(sec?.type === "list");
  const index = $derived(sec ? layout.sections.findIndex((s) => s.id === sec.id) : -1);

  /* ── Template-aware options: only what the active template supports is offered ── */
  const tpl = $derived(activeTemplate());
  const regions = $derived(acceptingRegions(tpl));
  const showRegion = $derived(!!sec && regions.length > 1);
  const showDisplay = $derived(!!sec && isDisplayable(sec, tpl));
  const displayOptions = $derived(sec && isStructuredLanguages(sec)
    ? DISPLAY_OPTIONS.filter((o) => o.value === "chips" || o.value === "bullets")
    : DISPLAY_OPTIONS);
  const regionValue = $derived(sec ? resolveRegion(sec, tpl) : "");
  const displayValue = $derived(sec ? renderTypeOf(sec, tpl) : null);
  const displayCurrent = $derived(
    !displayValue ? "" : displayValue.comma ? "comma" : displayValue.type,
  );

  const countLabel = $derived(
    typeof count !== "number"
      ? ""
      : `${count} ${unit ? unit[count === 1 ? 0 : 1] : count === 1 ? "item" : "items"}`,
  );

  /* ── Inline rename: click title, Enter saves, Esc cancels ── */
  let editing = $state(false);
  let draft = $state("");
  let input = $state<HTMLInputElement | null>(null);
  let cancelled = false;

  const startRename = () => {
    if (!sec) return;
    draft = shownTitle;
    cancelled = false;
    editing = true;
    menuOpen = false;
  };
  const commit = () => {
    if (!editing) return;
    editing = false;
    if (!cancelled && sec) renameSection(sec.id, draft);
  };
  const cancel = () => {
    cancelled = true;
    editing = false;
  };

  // Newly added custom sections start in rename mode.
  $effect(() => {
    if (sec && session.renaming === sec.id) {
      session.renaming = null;
      startRename();
    }
  });
  $effect(() => {
    if (editing && input) {
      input.focus();
      input.select();
    }
  });

  /* ── "…" menu ── */
  let menuOpen = $state(false);
  let menuUp = $state(false);
  let menuWrap = $state<HTMLElement | null>(null);

  // Open upward when there isn't room below (cards near the bottom of the scrolling panel).
  const toggleMenu = () => {
    if (!menuOpen && menuWrap) {
      const r = menuWrap.getBoundingClientRect();
      menuUp = window.innerHeight - r.bottom < 200;
    }
    menuOpen = !menuOpen;
  };
  let confirmOpen = $state(false);

  const pick = (fn: () => void) => () => {
    menuOpen = false;
    fn();
  };

  /* ── Drag to reorder (handle is the drag source, card is the drop target) ── */
  let card = $state<HTMLElement | null>(null);
  let dragging = $state(false);
  let dragOver = $state(false);

  const onDragStart = (e: DragEvent) => {
    if (!sec || !e.dataTransfer) return;
    e.dataTransfer.setData("text/x-cv-section", sec.id);
    e.dataTransfer.effectAllowed = "move";
    if (card) e.dataTransfer.setDragImage(card, 24, 20);
    dragging = true;
  };
  const onDragOver = (e: DragEvent) => {
    if (!sec || !e.dataTransfer?.types.includes("text/x-cv-section")) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    dragOver = true;
  };
  const onDrop = (e: DragEvent) => {
    dragOver = false;
    const id = e.dataTransfer?.getData("text/x-cv-section");
    if (!sec || !id) return;
    e.preventDefault();
    moveSection(id, index);
  };
  const onGripKey = (e: KeyboardEvent) => {
    if (!sec) return;
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      nudgeSection(sec.id, e.key === "ArrowUp" ? -1 : 1);
    }
  };
</script>

<svelte:window
  onpointerdown={(e) => {
    if (menuOpen && menuWrap && !menuWrap.contains(e.target as Node)) menuOpen = false;
  }}
/>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<section
  class="ed-section"
  id={sec ? `sec-${sec.id}` : undefined}
  class:is-hidden={sec?.hidden}
  class:is-dragging={dragging}
  class:is-dragover={dragOver}
  bind:this={card}
  ondragover={onDragOver}
  ondragleave={() => (dragOver = false)}
  ondrop={onDrop}
>
  <div class="ed-section-head">
    <div class="ed-head-left ed-section-title">
      {#if sec}
        <button
          type="button"
          class="grip"
          draggable="true"
          aria-label="Reorder {shownTitle}. Drag, or use the up and down arrow keys."
          ondragstart={onDragStart}
          ondragend={() => (dragging = false)}
          onkeydown={onGripKey}
        >
          <FigIcon name="grip" />
        </button>
      {/if}

      <span class="ed-section-icon"><FigIcon name={icon} /></span>

      {#if editing}
        <input
          class="title-input"
          bind:this={input}
          bind:value={draft}
          maxlength="40"
          aria-label="Section name"
          onkeydown={(e) => {
            if (e.key === "Enter") commit();
            else if (e.key === "Escape") cancel();
          }}
          onblur={commit}
        />
      {:else if sec}
        <button type="button" class="title-btn" title="Click to rename" onclick={startRename}>
          <span>{shownTitle}</span>
          <i class="i-tabler:pencil pencil" aria-hidden="true"></i>
        </button>
      {:else}
        <span style="padding: 2px 6px;">{shownTitle}</span>
      {/if}

      {#if countLabel}<span class="tag tag-sm">{countLabel}</span>{/if}
      {#if sec?.hidden}<span class="hidden-tag">Hidden</span>{/if}
    </div>

    <button
      type="button"
      class="ed-head-toggle"
      aria-expanded={open}
      aria-label="{open ? 'Collapse' : 'Expand'} {shownTitle}"
      onclick={() => (open = !open)}
    ></button>

    {#if sec}
      <button
        type="button"
        class="icon-btn"
        aria-pressed={sec.hidden}
        aria-label={sec.hidden ? `Show ${shownTitle} on the resume` : `Hide ${shownTitle} from the resume`}
        title={sec.hidden ? "Show section" : "Hide section"}
        onclick={() => toggleHidden(sec.id)}
      >
        <i class={sec.hidden ? "i-tabler:eye-off" : "i-tabler:eye"}></i>
      </button>

      <div class="menu-wrap" bind:this={menuWrap}>
        <button
          type="button"
          class="icon-btn"
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          aria-label="{shownTitle} options"
          onclick={toggleMenu}
        >
          <i class="i-tabler:dots"></i>
        </button>
        {#if menuOpen}
          <div
            class="menu"
            class:up={menuUp}
            role="menu"
            tabindex="-1"
            onkeydown={(e) => e.key === "Escape" && (menuOpen = false)}
          >
            <button type="button" role="menuitem" class="menu-item" onclick={startRename}>
              <i class="i-tabler:pencil"></i>Rename
            </button>
            <button
              type="button"
              role="menuitem"
              class="menu-item"
              disabled={!canReset}
              onclick={pick(() => resetSectionTitle(sec.id))}
            >
              <i class="i-tabler:restore"></i>Reset name to default
            </button>
            <button type="button" role="menuitem" class="menu-item" onclick={pick(() => toggleHidden(sec.id))}>
              <i class={sec.hidden ? "i-tabler:eye" : "i-tabler:eye-off"}></i>{sec.hidden ? "Show" : "Hide"}
            </button>
            {#if isList}
              <div class="menu-sep"></div>
              <button
                type="button"
                role="menuitem"
                class="menu-item danger"
                onclick={pick(() => (confirmOpen = true))}
              >
                <i class="i-mi:delete"></i>Delete
              </button>
            {/if}
          </div>
        {/if}
      </div>
    {/if}

    <button type="button" class="icon-btn" tabindex="-1" aria-hidden="true" onclick={() => (open = !open)}>
      <FigIcon name={open ? "chevron-up" : "chevron-down"} class="ed-chevron" />
    </button>
  </div>

  {#if open}
    <div class="ed-section-body">
      {#if sec && (showRegion || showDisplay)}
        <div class="ed-options">
          {#if showRegion}
            <label class="ed-option">
              <span>Region</span>
              <select
                class="input"
                value={regionValue}
                onchange={(e) => setSectionRegion(sec.id, e.currentTarget.value)}
              >
                {#each regions as r}<option value={r.id}>{r.label}</option>{/each}
              </select>
            </label>
          {/if}
          {#if showDisplay}
            <label class="ed-option">
              <span>Display as</span>
              <select
                class="input"
                value={displayCurrent}
                onchange={(e) => setSectionDisplay(sec.id, e.currentTarget.value as DisplayChoice)}
              >
                {#each displayOptions as o}<option value={o.value}>{o.label}</option>{/each}
              </select>
            </label>
          {/if}
        </div>
      {/if}
      {@render children()}
    </div>
  {/if}
</section>

{#if sec}
  <ConfirmDialog
    open={confirmOpen}
    title="Delete “{shownTitle}”?"
    message={sec.items.filter((i) => i.trim()).length
      ? `This permanently removes the section and its ${sec.items.filter((i) => i.trim()).length} bullet point(s).`
      : "This permanently removes the section."}
    onconfirm={() => {
      confirmOpen = false;
      deleteSection(sec.id);
    }}
    oncancel={() => (confirmOpen = false)}
  />
{/if}
