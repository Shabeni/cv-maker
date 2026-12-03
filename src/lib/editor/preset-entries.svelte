<script lang="ts">
  import { tick } from "svelte";
  import type { SectionState } from "$lib/state/layout.svelte";
  import { newPresetEntry, type SectionPreset } from "$lib/state/section-presets";
  import FigIcon from "$lib/ui/fig-icon.svelte";
  import Field from "./field.svelte";

  let { sec, preset }: { sec: SectionState; preset: SectionPreset } = $props();
  const dated = $derived(preset.type === "entry");
  const noun = $derived(preset.key === "languages" ? "language" : "entry");
  const firstField = $derived(preset.fields?.[0]?.key);
  const fieldId = (id: string, key: string) => `${sec.id}-${id}-${key}`;
  let dragId = $state<string | null>(null);
  let overId = $state<string | null>(null);

  const add = async () => {
    const entry = newPresetEntry();
    sec.entries?.push(entry);
    await tick();
    if (firstField) document.getElementById(fieldId(entry.id, firstField))?.focus();
  };

  const move = (id: string, to: number) => {
    const entries = sec.entries;
    if (!entries || to < 0 || to >= entries.length) return;
    const from = entries.findIndex((entry) => entry.id === id);
    if (from < 0 || from === to) return;
    const [entry] = entries.splice(from, 1);
    entries.splice(to, 0, entry);
  };

  const stopDrag = () => { dragId = overId = null; };

  const startDrag = (event: DragEvent, id: string) => {
    if (!event.dataTransfer) return;
    event.dataTransfer.setData("text/x-cv-entry", id);
    event.dataTransfer.effectAllowed = "move";
    dragId = id;
  };

  const dragOver = (event: DragEvent, id: string) => {
    if (!dragId || !event.dataTransfer) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    overId = id;
  };

  const drop = (event: DragEvent, index: number) => {
    if (!dragId) return;
    event.preventDefault();
    if (event.dataTransfer?.getData("text/x-cv-entry") === dragId) move(dragId, index);
    stopDrag();
  };
</script>

<div class="ed-stack">
  {#if dated}
    <div class="toggle-row">
      <span>Show date</span>
      <button
        type="button"
        class="switch"
        role="switch"
        aria-label="Show date"
        aria-checked={sec.showDate !== false}
        onclick={() => (sec.showDate = sec.showDate === false)}
      ></button>
    </div>
  {/if}

  {#each sec.entries ?? [] as entry, i (entry.id)}
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
      class="ed-card"
      class:dragging={dragId === entry.id}
      class:dragover={overId === entry.id && dragId !== entry.id}
      ondragover={(e) => dragOver(e, entry.id)}
      ondragleave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) overId = null;
      }}
      ondrop={(e) => drop(e, i)}
    >
      <div class="ed-card-head">
        <div class="ed-card-tools">
          <button
            type="button"
            class="grip"
            draggable="true"
            aria-label="Reorder {noun} {i + 1}. Drag, or use the up and down arrow keys."
            ondragstart={(e) => startDrag(e, entry.id)}
            ondragend={stopDrag}
            onkeydown={(e) => {
              if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
              e.preventDefault();
              move(entry.id, i + (e.key === "ArrowUp" ? -1 : 1));
            }}
          ><FigIcon name="grip" /></button>
          <span class="ed-label">{noun} {i + 1}</span>
        </div>
        <button
          type="button" class="icon-btn is-danger" aria-label="Remove {noun} {i + 1}"
          onclick={() => sec.entries?.splice(i, 1)}
        ><i class="i-mi:delete"></i></button>
      </div>
      {#each preset.fields ?? [] as field (field.key)}
        <Field
          id={fieldId(entry.id, field.key)}
          label={field.label}
          placeholder={field.placeholder}
          multiline={field.multiline}
          rows={3}
          bind:value={entry[field.key]}
        />
      {/each}
      {#if dated}
        <Field
          id={fieldId(entry.id, "date")}
          label={preset.key === "volunteering" ? "Date range (optional)" : "Date (optional)"}
          placeholder={preset.key === "volunteering" ? "2022 - 2024" : "Jun 2023"}
          bind:value={entry.date}
        />
      {/if}
    </div>
  {/each}

  <button type="button" class="ed-add" onclick={add}>
    <FigIcon name="plus-sm" />
    Add {noun}
  </button>
</div>

<style>
  .dragging { opacity: 0.45; }
  .dragover { box-shadow: 0 -2px 0 0 var(--fg); }
</style>
