<script lang="ts">
  import FigIcon from "./fig-icon.svelte";
  import { paper } from "./paper.svelte";
  import {
    layout, session, FONT_FAMILIES, PRESETS, SPACING_LIMITS, activePreset, setPreset,
    setSpacing, resetSpacing, resetAll, resetBlocks, editorTitle, sectionsFor,
    type FontKey, type SizeKey, type PresetKey, type SpacingKey,
  } from "$lib/state/layout.svelte";

  import { activeTemplate } from "$lib/templates/active.svelte";
  import ConfirmDialog from "$lib/editor/confirm-dialog.svelte";

  const tpl = $derived(activeTemplate());
  // The original templates have no font of their own: "template" shows as Instrument Sans there.
  const fontOn = (key: FontKey) =>
    layout.fontFamily === key || (tpl.kind === "legacy" && layout.fontFamily === "template" && key === "instrument-sans");

  let advancedOpen = $state(false);
  let confirmResetEdits = $state(false);
  let closeBtn = $state<HTMLButtonElement | null>(null);

  const FONT_KEYS = Object.keys(FONT_FAMILIES) as FontKey[];
  const SIZES: Array<[SizeKey, string]> = [["small", "Small"], ["medium", "Medium"], ["large", "Large"]];
  const PRESET_LABELS: Array<[PresetKey, string]> = [["compact", "Compact"], ["normal", "Normal"], ["relaxed", "Relaxed"]];

  const preset = $derived(activePreset());
  const overflow = $derived(paper.pages > 1);
  const hasBlockEdits = $derived(Object.keys(layout.blocks).length > 0 || Object.keys(layout.gaps).length > 0);

  $effect(() => {
    if (session.drawer) closeBtn?.focus();
  });

  const isMargin = (k: SpacingKey) => k === "mt" || k === "mb" || k === "ml" || k === "mr";
  const isBase = (k: SpacingKey) => layout.spacing[k] === PRESETS[layout.basePreset][k];
  const onNumber = (k: SpacingKey, e: Event) => setSpacing(k, parseFloat((e.target as HTMLInputElement).value));
</script>

<svelte:window onkeydown={(e) => e.key === "Escape" && session.drawer && !e.defaultPrevented && (session.drawer = false)} />

{#snippet row(label: string, key: SpacingKey, unit: string)}
  {@const [min, max, step] = SPACING_LIMITS[key]}
  <div class="adv-row">
    <label class="lbl" for="adv-{key}">{label}</label>
    <span class="lbl">{unit}</span>
    <div class="adv-ctl">
      <input
        type="range"
        {min} {max} {step}
        value={layout.spacing[key]}
        aria-label="{label} slider"
        oninput={(e) => setSpacing(key, parseFloat((e.target as HTMLInputElement).value))}
      />
      <input
        id="adv-{key}"
        class="num"
        type="number"
        {min} {max} {step}
        value={layout.spacing[key]}
        onchange={(e) => onNumber(key, e)}
      />
      <button
        type="button"
        class="icon-btn"
        style="width: 24px; height: 24px;"
        aria-label="Reset {label}"
        title="Reset"
        disabled={isBase(key)}
        onclick={() => resetSpacing(key)}
      >
        <i class="i-tabler:restore"></i>
      </button>
    </div>
  </div>
{/snippet}

<aside
  class="drawer edit-chrome no-print"
  class:is-open={session.drawer}
  aria-label="Customize resume"
  id="customize-panel"
  inert={!session.drawer}
>
  <header class="drawer-head">
    <h2 class="panel-title" style="font-size: 18px;">
      <FigIcon name="sliders" />
      <span>Customize</span>
    </h2>
    <span style="display: flex; align-items: center; gap: 8px;">
      {#if overflow}
        <span class="warn-chip" role="status">
          <i class="i-tabler:alert-triangle" aria-hidden="true"></i>
          Content exceeds 1 page
        </span>
      {/if}
      <button
        type="button"
        class="icon-btn"
        bind:this={closeBtn}
        aria-label="Close customize panel"
        onclick={() => (session.drawer = false)}
      >
        <FigIcon name="close" scale={1.4} />
      </button>
    </span>
  </header>

  <div class="drawer-body scrollbar">
    <!-- ── Typography ── -->
    <section class="group" aria-labelledby="g-type">
      <h3 class="group-title" id="g-type" style="margin: 0;">Typography</h3>

      <div>
        <p class="sub-label" id="lbl-font">Font family</p>
        <div class="font-cards" role="radiogroup" aria-labelledby="lbl-font">
          {#if tpl.kind === "config"}
            <button
              type="button"
              role="radio"
              class="font-card"
              style="grid-column: 1 / -1;"
              aria-checked={layout.fontFamily === "template"}
              onclick={() => (layout.fontFamily = "template")}
            >
              <span class="aa" style="font-family: {tpl.fonts.heading};" aria-hidden="true">Aa</span>
              <span class="nm">Template default · {tpl.name}</span>
            </button>
          {/if}
          {#each FONT_KEYS as key}
            <button
              type="button"
              role="radio"
              class="font-card"
              aria-checked={fontOn(key)}
              onclick={() => (layout.fontFamily = key)}
            >
              <span class="aa" style="font-family: {FONT_FAMILIES[key].css};" aria-hidden="true">Aa</span>
              <span class="nm">{FONT_FAMILIES[key].label}</span>
            </button>
          {/each}
        </div>
      </div>

      <div>
        <p class="sub-label" id="lbl-size">Font size</p>
        <div class="seg seg-fill" role="group" aria-labelledby="lbl-size">
          {#each SIZES as [key, label]}
            <button type="button" class="seg-btn" aria-pressed={layout.fontSize === key} onclick={() => (layout.fontSize = key)}>
              {label}
            </button>
          {/each}
        </div>
      </div>
    </section>

    <!-- ── Spacing ── -->
    <section class="group" aria-labelledby="g-space">
      <h3 class="group-title" id="g-space" style="margin: 0;">Spacing</h3>

      <div>
        <p class="sub-label" id="lbl-preset">Quick presets</p>
        <div class="seg seg-fill" role="group" aria-labelledby="lbl-preset">
          {#each PRESET_LABELS as [key, label]}
            <button type="button" class="seg-btn" aria-pressed={preset === key} onclick={() => setPreset(key)}>
              {label}
            </button>
          {/each}
        </div>
        {#if !preset}
          <p class="ed-hint">Custom values in use.</p>
        {/if}
      </div>

      <div>
        <button type="button" class="expander" aria-expanded={advancedOpen} onclick={() => (advancedOpen = !advancedOpen)}>
          <span>Advanced spacing</span>
          <FigIcon name={advancedOpen ? "chevron-up" : "chevron-down"} />
        </button>

        {#if advancedOpen}
          <div class="adv">
            <div class="margin-grid">
              <div style="display: flex; align-items: center; justify-content: space-between;">
                <p class="sub-label" style="margin: 0;">Page margins</p>
                <button
                  type="button"
                  class="chip"
                  style="height: 26px; padding: 0 8px;"
                  aria-pressed={layout.linkMargins}
                  title="Link all margins"
                  onclick={() => {
                    layout.linkMargins = !layout.linkMargins;
                    if (layout.linkMargins) setSpacing("mt", layout.spacing.mt);
                  }}
                >
                  <i class={layout.linkMargins ? "i-tabler:lock" : "i-tabler:lock-open"} aria-hidden="true"></i>
                  {layout.linkMargins ? "Linked" : "Link all"}
                </button>
              </div>
              {@render row("Top", "mt", "mm")}
              {@render row("Bottom", "mb", "mm")}
              {@render row("Left", "ml", "mm")}
              {@render row("Right", "mr", "mm")}
            </div>

            {@render row("Space between sections", "section", "px")}
            {@render row("Space between entries", "entry", "px")}
            {@render row("Space between bullet points", "bullet", "px")}
            {@render row("Section title to content", "title", "px")}
            {@render row("Line height", "lineHeight", "×")}

            <div>
              <p class="sub-label" style="margin-bottom: 4px;">Page breaks</p>
              {#each sectionsFor(tpl).filter((s) => !s.hidden) as sec (sec.id)}
                <div class="toggle-row">
                  <span id="pb-{sec.id}">Start “{editorTitle(sec)}” on new page</span>
                  <button
                    type="button"
                    role="switch"
                    class="switch"
                    aria-checked={sec.pageBreak}
                    aria-labelledby="pb-{sec.id}"
                    onclick={() => (sec.pageBreak = !sec.pageBreak)}
                  ></button>
                </div>
              {/each}
              <div class="toggle-row" style="border-top: 1px solid var(--border); margin-top: 6px; padding-top: 10px;">
                <span id="pb-avoid">Avoid splitting entries across pages</span>
                <button
                  type="button"
                  role="switch"
                  class="switch"
                  aria-checked={layout.avoidSplit}
                  aria-labelledby="pb-avoid"
                  onclick={() => (layout.avoidSplit = !layout.avoidSplit)}
                ></button>
              </div>
            </div>
          </div>
        {/if}
      </div>
    </section>
  </div>

  <footer class="drawer-foot">
    <button type="button" class="link-btn" onclick={resetAll}>Reset all</button>
    <button type="button" class="link-btn" disabled={!hasBlockEdits} onclick={() => (confirmResetEdits = true)}>Reset all edits</button>
  </footer>
</aside>

<ConfirmDialog
  open={confirmResetEdits}
  title="Reset all preview edits?"
  message="This restores the template formatting for every block. Your CV content and spacing settings are kept."
  confirmLabel="Reset all edits"
  oncancel={() => (confirmResetEdits = false)}
  onconfirm={() => { resetBlocks(); confirmResetEdits = false; }}
/>
