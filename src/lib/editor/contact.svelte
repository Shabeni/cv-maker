<script lang="ts">
  import { tick } from "svelte";
  import FigIcon from "$lib/ui/fig-icon.svelte";
  import { data } from "$lib/state/index.svelte";
  import {
    contactEntries, visibleContact, removedContactKinds, moveContact, toggleContactHidden,
    removeContact, addContact,
  } from "$lib/state/contact.svelte";
  import { CONTACT_META } from "$lib/state/contact";
  import type { ContactEntry, ContactKind } from "$lib/state/types";
  import CollapsibleSection from "./CollapsibleSection.svelte";
  import ConfirmDialog from "./confirm-dialog.svelte";
  import Field from "./field.svelte";

  /** Set when Contact is a real section of the template; omitted where it lives in the header. */
  let { sectionId }: { sectionId?: string } = $props();

  const rows: Record<string, HTMLElement | null> = $state({});
  const entries = $derived(contactEntries());
  const removed = $derived(removedContactKinds());
  const shown = $derived(visibleContact().length);

  const nameOf = (e: ContactEntry) =>
    e.kind === "custom" ? e.label?.trim() || "custom item" : CONTACT_META[e.kind].label;

  /* ── Add menu ── */
  let menuOpen = $state(false);
  let wrap = $state<HTMLElement | null>(null);
  const add = async (kind: ContactKind) => {
    menuOpen = false;
    const id = addContact(kind);
    await tick();
    document.getElementById(`contact-${id}`)?.focus();
  };

  /* ── Delete with confirm ── */
  let confirmId = $state<string | null>(null);
  const confirming = $derived(entries.find((e) => e.id === confirmId));

  /* ── Drag to reorder ── */
  let dragId = $state<string | null>(null);
  let overId = $state<string | null>(null);
  const onDragStart = (e: DragEvent, id: string, row: HTMLElement) => {
    if (!e.dataTransfer) return;
    e.dataTransfer.setData("text/x-cv-contact", id);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setDragImage(row, 24, 20);
    dragId = id;
  };
  const onDragOver = (e: DragEvent, id: string) => {
    if (!e.dataTransfer?.types.includes("text/x-cv-contact")) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    overId = id;
  };
  const onDrop = (e: DragEvent, index: number) => {
    const id = e.dataTransfer?.getData("text/x-cv-contact");
    overId = dragId = null;
    if (!id) return;
    e.preventDefault();
    moveContact(id, index);
  };
  const onGripKey = (e: KeyboardEvent, id: string, index: number) => {
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    e.preventDefault();
    moveContact(id, index + (e.key === "ArrowUp" ? -1 : 1));
  };
  let touchDrag: { pointer: number; id: string; start: number } | null = null;
  const startTouch = (e: PointerEvent, id: string) => {
    if (e.pointerType !== "touch") return;
    touchDrag = { pointer: e.pointerId, id, start: e.clientY };
    e.currentTarget instanceof HTMLElement && e.currentTarget.setPointerCapture(e.pointerId);
  };
  const moveTouch = (e: PointerEvent) => {
    if (!touchDrag || touchDrag.pointer !== e.pointerId || (!dragId && Math.abs(e.clientY - touchDrag.start) < 8)) return;
    dragId = touchDrag.id;
    overId = entries.find(({ id }) => {
      const rect = rows[id]?.getBoundingClientRect();
      return rect && e.clientY >= rect.top && e.clientY <= rect.bottom;
    })?.id ?? null;
  };
  const finishTouch = (e: PointerEvent) => {
    if (!touchDrag || touchDrag.pointer !== e.pointerId) return;
    if (e.type === "pointerup" && overId && dragId) moveContact(dragId, entries.findIndex((item) => item.id === overId));
    touchDrag = null;
    dragId = overId = null;
  };

  const onWindowDown = (e: PointerEvent) => {
    if (menuOpen && wrap && !wrap.contains(e.target as Node)) menuOpen = false;
  };
</script>

<svelte:window onpointerdown={onWindowDown} />

<CollapsibleSection
  {sectionId}
  title="Contact"
  icon="id-card"
  count={shown}
  unit={["item", "items"]}
  defaultOpen={true}
>
  {#if entries.length === 0}
    <p class="ed-empty">No contact items. Add one below.</p>
  {:else}
    <div class="ed-stack" style="margin-bottom: 12px;">
      {#each entries as e, i (e.id)}
        {@const empty = e.kind === "custom" ? !(e.value ?? "").trim() : !(data.details[e.kind] ?? "").trim()}
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <div
          class="contact-row"
          class:is-hidden={e.hidden}
          class:is-dragging={dragId === e.id}
          class:is-dragover={overId === e.id && dragId !== e.id}
          ondragover={(ev) => onDragOver(ev, e.id)}
          ondragleave={() => (overId = null)}
          ondrop={(ev) => onDrop(ev, i)}
          bind:this={rows[e.id]}
        >
          <button
            type="button"
            class="grip"
            draggable="true"
            aria-label="Reorder {nameOf(e)}. Drag, or use the up and down arrow keys."
            ondragstart={(ev) => { if (touchDrag) ev.preventDefault(); else onDragStart(ev, e.id, rows[e.id]!); }}
            ondragend={() => (dragId = overId = null)}
            onkeydown={(ev) => onGripKey(ev, e.id, i)}
            onpointerdown={(ev) => startTouch(ev, e.id)}
            onpointermove={moveTouch}
            onpointerup={finishTouch}
            onpointercancel={finishTouch}
            onlostpointercapture={finishTouch}
          >
            <FigIcon name="grip" />
          </button>

          <div class="contact-field">
            {#if e.kind === "custom"}
              <div class="ed-grid">
                <Field id="contact-{e.id}" label="Label" placeholder="e.g. Telegram" bind:value={e.label} />
                <Field id="contact-{e.id}-value" label="Value" placeholder="@handle" bind:value={e.value} />
              </div>
            {:else}
              {@const m = CONTACT_META[e.kind]}
              <Field
                id={e.kind}
                label={m.label}
                type={m.type}
                placeholder={m.placeholder}
                icon={m.icon}
                bind:value={data.details[e.kind]}
              />
            {/if}
          </div>

          <button
            type="button"
            class="icon-btn"
            aria-pressed={e.hidden}
            aria-label={e.hidden ? `Show ${nameOf(e)} on the resume` : `Hide ${nameOf(e)} from the resume`}
            title={e.hidden ? "Show" : "Hide"}
            onclick={() => toggleContactHidden(e.id)}
          >
            <i class={e.hidden ? "i-tabler:eye-off" : "i-tabler:eye"}></i>
          </button>
          <button
            type="button"
            class="icon-btn is-danger"
            aria-label="Delete {nameOf(e)}"
            title="Delete"
            onclick={() => (confirmId = e.id)}
          >
            <i class="i-mi:delete"></i>
          </button>
          {#if e.hidden && !empty}<span class="sr-only">Hidden from the resume</span>{/if}
        </div>
      {/each}
    </div>
  {/if}

  <div class="menu-wrap" style="display: flex;" bind:this={wrap}>
    <button type="button" class="ed-add" aria-haspopup="menu" aria-expanded={menuOpen} onclick={() => (menuOpen = !menuOpen)}>
      <FigIcon name="plus-sm" />
      Add contact item
    </button>
    {#if menuOpen}
      <div class="menu up left" style="min-width: 0;" role="menu" tabindex="-1" onkeydown={(ev) => ev.key === "Escape" && (menuOpen = false)}>
        {#each removed as kind}
          <button type="button" role="menuitem" class="menu-item" onclick={() => add(kind)}>{CONTACT_META[kind].label}</button>
        {/each}
        {#if removed.length}<div class="menu-sep"></div>{/if}
        <button type="button" role="menuitem" class="menu-item" onclick={() => add("custom")}>
          <i class="i-tabler:plus"></i>Custom
        </button>
      </div>
    {/if}
  </div>
</CollapsibleSection>

<ConfirmDialog
  open={!!confirming}
  title="Delete “{confirming ? nameOf(confirming) : ''}”?"
  message="This removes the item and its value. You can add it back with “Add contact item”."
  onconfirm={() => {
    if (confirmId) removeContact(confirmId);
    confirmId = null;
  }}
  oncancel={() => (confirmId = null)}
/>

<style>
  .contact-row { display: flex; align-items: flex-end; gap: 4px; border-radius: var(--radius); }
  .contact-row.is-hidden .contact-field { opacity: 0.5; }
  .contact-row.is-dragging { opacity: 0.45; }
  .contact-row.is-dragover { box-shadow: 0 -2px 0 0 var(--fg); }
  .contact-field { flex: 1; min-width: 0; }
  .contact-row > :global(.grip),
  .contact-row > :global(.icon-btn) { margin-bottom: 4px; }
  @media (max-width: 767px) and (pointer: coarse) {
    .contact-row > .grip { touch-action: none; min-width: 44px; min-height: 44px; }
    .contact-row > :global(.icon-btn) { min-width: 44px; }
  }
</style>
