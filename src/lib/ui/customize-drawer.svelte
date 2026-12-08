<script lang="ts">
  import { tick } from "svelte";
  import FigIcon from "./fig-icon.svelte";
  import { paper } from "./paper.svelte";
  import {
    layout, session, FONT_FAMILIES, PRESETS, SPACING_LIMITS, activePreset, setPreset,
    setSpacing, resetSpacing, resetAll, resetBlocks, editorTitle, sectionsFor,
    type FontKey, type SizeKey, type PresetKey, type SpacingKey,
  } from "$lib/state/layout.svelte";

  import { activeTemplate } from "$lib/templates/active.svelte";
  import ConfirmDialog from "$lib/editor/confirm-dialog.svelte";

  let { mobile = false }: { mobile?: boolean } = $props();
  let panel = $state<HTMLElement | null>(null);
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
  const hasBlockEdits = $derived(Object.keys(layout.blocks).length > 0);

  $effect(() => {
    if (!session.drawer) return;
    const previous = document.activeElement as HTMLElement | null;
    closeBtn?.focus({ preventScroll: true });
    if (mobile) return () => { if (previous?.isConnected) previous.focus({ preventScroll: true }); };
  });

  let dragStart: number | null = null;
  let moved = false;
  let dragOffset = $state(0);
  let dragging = $state(false);

  const close = () => { session.drawer = false; };
  const finishDrag = (event: PointerEvent) => {
    if (dragStart === null) return;
    if (event.type === "pointerup" && dragOffset > 64) close();
    dragStart = null;
    dragOffset = 0;
    dragging = false;
  };
  const handleKey = (event: KeyboardEvent) => {
    if (!session.drawer || event.defaultPrevented || confirmResetEdits) return;
    if (event.key === "Escape") close();
    if (!mobile || event.key !== "Tab") return;
    const items = panel?.querySelectorAll<HTMLElement>("button:not(:disabled), input:not(:disabled), select:not(:disabled), a[href]");
    const first = items?.[0], last = items?.[items.length - 1], active = document.activeElement;
    if (event.shiftKey && (active === first || !panel?.contains(active))) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && (active === last || !panel?.contains(active))) { event.preventDefault(); first?.focus(); }
  };

  const restoreResetFocus = () => {
    confirmResetEdits = false;
    if (mobile) void tick().then(() => closeBtn?.focus({ preventScroll: true }));
  };
  const isMargin = (k: SpacingKey) => k === "mt" || k === "mb" || k === "ml" || k === "mr";
  const isBase = (k: SpacingKey) => layout.spacing[k] === PRESETS[layout.basePreset][k];
  const onNumber = (k: SpacingKey, e: Event) => setSpacing(k, parseFloat((e.target as HTMLInputElement).value));
</script>

<svelte:window onkeydown={handleKey} />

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

{#if mobile && session.drawer}
  <button type="button" class="sheet-backdrop no-print" aria-label="Dismiss Customize" tabindex="-1" onclick={close}></button>
{/if}

<aside
  class="drawer edit-chrome no-print"
  class:is-open={session.drawer}
  class:is-sheet={mobile}
  class:is-dragging={dragging}
  style:--sheet-drag={mobile ? `${dragOffset}px` : undefined}
  role={mobile ? "dialog" : undefined}
  aria-modal={mobile && session.drawer ? "true" : undefined}
  aria-label="Customize resume"
  id="customize-panel"
  inert={!session.drawer || (mobile && confirmResetEdits)}
  bind:this={panel}
>
  {#if mobile}
    <button type="button" class="sheet-handle" aria-label="Dismiss Customize sheet"
      onpointerdown={(e) => {
        moved = false;
        dragStart = e.clientY;
        dragging = true;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onpointermove={(e) => {
        if (dragStart === null) return;
        const delta = e.clientY - dragStart;
        if (Math.abs(delta) > 6) moved = true;
        dragOffset = Math.max(0, delta);
      }}
      onpointerup={finishDrag} onpointercancel={finishDrag} onlostpointercapture={finishDrag}
      onclick={(e) => { if (!moved || e.detail === 0) close(); }}
    ><span></span></button>
  {/if}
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
        onclick={close}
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
  oncancel={restoreResetFocus}
  onconfirm={() => { resetBlocks(); restoreResetFocus(); }}
/>

<style>
  .sheet-backdrop { position: fixed; inset: 0; z-index: 79; background: #0008; }
  .is-sheet {
    z-index: 80; inset: auto 0 0; width: 100%; max-width: none; height: 80dvh;
    border: 1px solid var(--border); border-bottom: 0; border-radius: 16px 16px 0 0;
    box-shadow: 0 -12px 36px #0004; transform: translateY(100%);
    padding-inline: env(safe-area-inset-left) env(safe-area-inset-right);
    background: var(--surface-1); overflow: hidden;
  }
  .is-sheet.is-open { transform: translateY(var(--sheet-drag, 0)); }
  .is-sheet.is-dragging { transition: none; }
  .sheet-handle { min-height: 44px; flex: none; display: grid; place-items: center; touch-action: none; background: var(--surface-2); }
  .sheet-handle span { width: 36px; height: 4px; border-radius: 8px; background: var(--muted-fg); opacity: .55; }
  .is-sheet .drawer-head { padding-block: 0 8px; flex: none; }
  .is-sheet .drawer-body { overscroll-behavior: contain; }
  .is-sheet .drawer-foot { padding-bottom: calc(8px + env(safe-area-inset-bottom)); flex: none; }
  .is-sheet :is(button, input) { min-height: 44px; }
  .is-sheet .icon-btn { min-width: 44px; }
  .is-sheet .num { font-size: 16px; }
  .is-sheet .switch { width: 44px; height: 44px; border: 0; background: transparent; }
  .is-sheet .switch::before {
    content: ""; position: absolute; left: 7px; top: 13px; width: 30px; height: 18px;
    border: 1px solid var(--border-strong); border-radius: 9px; background: var(--surface-3);
  }
  .is-sheet .switch::after { left: 10px; top: 16px; }
  .is-sheet .switch[aria-checked="true"] { background: transparent; }
  .is-sheet .switch[aria-checked="true"]::before { background: var(--solid-bg); }
  @media (max-width: 365px) {
    .is-sheet .warn-chip { white-space: normal; }
  }
  @media (prefers-reduced-motion: reduce) {
    .is-sheet { transition: none; }
  }
</style>
