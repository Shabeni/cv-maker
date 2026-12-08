<script lang="ts">
  import { tick } from "svelte";
  import { computedHex, contrastRatio, hexColor, type BlockColor } from "./preview-format";

  let { value, current, accent, muted, background, positionVersion, onchoose }: {
    value?: BlockColor;
    current: string;
    accent: string;
    muted: string;
    background: string;
    positionVersion: number;
    onchoose: (color?: BlockColor) => void;
  } = $props();

  const swatches: Array<[string, BlockColor]> = [
    ["Accent", "accent"], ["Black", "#000000"], ["Gray", "muted"], ["White", "#ffffff"],
    ["Red", "#b42318"], ["Orange", "#b54708"], ["Green", "#087443"],
    ["Blue", "#175cd3"], ["Purple", "#6938b7"],
  ];

  let open = $state(false);
  let trigger = $state<HTMLButtonElement | null>(null);
  let panel = $state<HTMLElement | null>(null);
  let hexInput = $state<HTMLInputElement | null>(null);
  let hex = $state("");
  let invalid = $state(false);
  const popupId = $props.id();
  const lowContrast = $derived(!!value && contrastRatio(current, background) < 4.5);
  const swatchColor = (key: BlockColor) => key === "accent" ? accent : key === "muted" ? muted : key;
  const chosen = $derived(swatches.find(([, key]) => key === value)?.[0] ?? (value ? "Custom color" : "Template color"));

  function position() {
    if (!open || !trigger || !panel) return;
    const b = trigger.getBoundingClientRect();
    const width = panel.offsetWidth, height = panel.offsetHeight;
    const v = window.visualViewport;
    const left = v?.offsetLeft ?? 0, top = v?.offsetTop ?? 0;
    const right = left + (v?.width ?? document.documentElement.clientWidth);
    const bottom = top + (v?.height ?? document.documentElement.clientHeight);
    const y = b.bottom + 8 + height <= bottom - 8 ? b.bottom + 8 : b.top - height - 8;
    panel.style.left = `${Math.max(left + 8, Math.min(b.left, right - width - 8))}px`;
    panel.style.top = `${Math.max(top + 8, Math.min(y, bottom - height - 8))}px`;
  }

  function close(restoreFocus = false) {
    if (!open) return;
    panel?.hidePopover();
    open = false;
    if (restoreFocus) trigger?.focus({ preventScroll: true });
  }

  async function toggle() {
    if (open) return close();
    hex = computedHex(current).toUpperCase();
    invalid = false;
    open = true;
    if (!panel) return;
    panel.showPopover();
    position();
    await tick();
    panel.querySelector<HTMLElement>('[aria-pressed="true"]')?.focus({ preventScroll: true });
  }

  function choose(color?: BlockColor) {
    invalid = false;
    onchoose(color);
    if (color) hex = computedHex(swatchColor(color)).toUpperCase();
  }

  function applyHex(text: string) {
    const color = hexColor(text);
    invalid = !color;
    if (color) choose(color);
  }

  $effect(() => {
    positionVersion;
    lowContrast;
    invalid;
    if (open) position();
  });

  $effect(() => {
    const actual = computedHex(current).toUpperCase();
    if (open && !invalid && document.activeElement !== hexInput) hex = actual;
  });

  $effect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      const path = event.composedPath();
      if ((!trigger || !path.includes(trigger)) && (!panel || !path.includes(panel))) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopImmediatePropagation();
      close(true);
    };
    window.addEventListener("pointerdown", outside, true);
    window.addEventListener("keydown", escape, true);
    window.addEventListener("scroll", position, true);
    window.addEventListener("resize", position);
    window.visualViewport?.addEventListener("resize", position);
    window.visualViewport?.addEventListener("scroll", position);
    return () => {
      window.removeEventListener("pointerdown", outside, true);
      window.removeEventListener("keydown", escape, true);
      window.removeEventListener("scroll", position, true);
      window.removeEventListener("resize", position);
      window.visualViewport?.removeEventListener("resize", position);
      window.visualViewport?.removeEventListener("scroll", position);
    };
  });
</script>

<button type="button" class="tb color-trigger" bind:this={trigger} aria-label="Text color" title="Text color"
  aria-haspopup="dialog" aria-expanded={open} aria-controls={popupId} onclick={toggle}>
  <span class="color-swatch" style:--swatch={current}></span>
  <i class="i-tabler:chevron-down" aria-hidden="true"></i>
</button>

<div class="cv-color-picker no-print" bind:this={panel} id={popupId} popover="manual" role="dialog" aria-label="Text color">
  <div class="picker-head"><strong>Text color</strong><span>{chosen}</span></div>
  <div class="palette" role="group" aria-label="Color palette">
    <button type="button" aria-label="Template color" title="Template color" aria-pressed={value === undefined} onclick={() => choose()}>
      <i class="i-tabler:restore" aria-hidden="true"></i>
    </button>
    {#each swatches as [label, key] (key)}
      <button type="button" aria-label={label} title={label} aria-pressed={value === key} onclick={() => choose(key)}>
        <span class="color-swatch" style:--swatch={swatchColor(key)}></span>
      </button>
    {/each}
  </div>
  <div class="custom">
    <label for={`${popupId}-hex`}>Custom</label>
    <input id={`${popupId}-hex`} class="hex" type="text" maxlength="7" spellcheck="false"
      autocomplete="off" placeholder="#RRGGBB" aria-invalid={invalid} bind:this={hexInput} bind:value={hex}
      oninput={() => (invalid = false)} onchange={(event) => applyHex(event.currentTarget.value)}
      onkeydown={(event) => { if (event.key === "Enter") applyHex(event.currentTarget.value); }} />
    <input type="color" aria-label="Custom color picker" value={computedHex(current)}
      oninput={(event) => { const color = hexColor(event.currentTarget.value); if (color) choose(color); }} />
  </div>
  {#if invalid}
    <p class="notice" role="status">Enter a hex color, such as #125ACA.</p>
  {:else if lowContrast}
    <p class="notice" role="status"><i class="i-tabler:alert-triangle" aria-hidden="true"></i> Low contrast against this background.</p>
  {/if}
</div>

<style>
  .color-trigger { gap: 4px; }
  .color-trigger i { font-size: 10px; }
  .color-swatch { display: block; width: 14px; height: 14px; border: 1px solid #777; border-radius: 3px; background: var(--swatch); }
  .cv-color-picker {
    position: fixed; inset: auto; margin: 0; width: min(314px, calc(100vw - 16px));
    max-height: calc(100dvh - 16px); overflow: auto; padding: 11px;
    border: 1px solid #3d3d3d; border-radius: 6px; background: #141414; color: #f4f4f4;
    box-shadow: 0 10px 28px #0007; font: 400 11px/16px var(--font-mono);
  }
  .picker-head { display: flex; justify-content: space-between; gap: 8px; align-items: baseline; }
  .picker-head span { color: #b9b9b9; }
  .palette { display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: 3px; margin: 8px 0; }
  .palette button { display: grid; place-items: center; min-width: 0; height: 26px; border: 1px solid transparent; border-radius: 4px; cursor: pointer; }
  .palette button:hover { background: #333; }
  .palette button[aria-pressed="true"] { border-color: #ddd; background: #282828; }
  .custom { display: flex; align-items: center; gap: 8px; padding-top: 9px; border-top: 1px solid #353535; }
  .hex { flex: 1; min-width: 0; height: 28px; padding: 4px 7px; border: 1px solid #555; border-radius: 3px; background: #1c1c1c; }
  input[type="color"] { width: 28px; height: 28px; padding: 2px; border: 1px solid #555; border-radius: 3px; cursor: pointer; }
  .notice { display: flex; gap: 5px; align-items: center; margin: 7px 0 0; color: #f7c979; }
  @media print { .cv-color-picker { display: none; } }
  @media (max-width: 767px) {
    .palette { grid-template-columns: repeat(5, 1fr); }
    .palette button, .custom input { min-height: 44px; }
    .custom input[type="color"] { width: 44px; }
    .hex { font-size: 16px; }
  }
</style>
