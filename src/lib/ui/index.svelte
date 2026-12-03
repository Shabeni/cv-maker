<script lang="ts">
  import { onMount } from "svelte";
  import Editor from "../editor/index.svelte";
  import { ui } from "$lib/state/index.svelte";
  import PanelHeader from "./panel-header.svelte";
  import StatusBar from "./status-bar.svelte";
  import CanvasControls from "./canvas-controls.svelte";
  import FigIcon from "./fig-icon.svelte";
  import { measurePaper } from "./paper.svelte";
  import CustomizeDrawer from "./customize-drawer.svelte";
  import PreviewEditor from "./preview-editor.svelte";
  import { layout, session, docStyle, loadBlockEdits, saveBlockEdits } from "$lib/state/layout.svelte";
  import { activeTemplate } from "$lib/templates/active.svelte";

  let { children } = $props();

  let mobileTab = $state<"edit" | "preview">("edit");
  let isMobile = $state(false);
  let canvasEl = $state<HTMLElement | null>(null);
  let wrapEl = $state<HTMLElement | null>(null);
  let editsLoaded = $state(false);

  onMount(() => {
    loadBlockEdits();
    editsLoaded = true;
  });

  $effect(() => {
    if (editsLoaded) saveBlockEdits();
  });

  onMount(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => {
      isMobile = mq.matches;
      if (isMobile) {
        document.body.style.overflow = "auto";
      } else {
        document.body.style.overflow = ui.mode === "split" ? "hidden" : "visible";
      }
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  });

  const effectiveMode = $derived(isMobile ? "tab" : ui.mode);

  // Sync @page margins with Customize spacing so every printed page has identical margins.
  $effect(() => {
    const { mt, mr, mb, ml } = layout.spacing;
    const tpl = activeTemplate();
    // Config templates own their page margins (pt); Customize's margins still add to them.
    // Full-bleed templates print edge to edge and carry the margin as region padding instead.
    const PT_MM = 25.4 / 72;
    const m = (side: number, i: number) =>
      tpl.kind === "config" ? (tpl.bleed ? 0 : +(tpl.margin[i] * PT_MM + (side - 12)).toFixed(2)) : side;
    let styleEl = document.getElementById("cv-print-page") as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = "cv-print-page";
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = `@media print { @page { size: A4 portrait; margin: ${m(mt, 0)}mm ${m(mr, 1)}mm ${m(mb, 2)}mm ${m(ml, 3)}mm; } }`;
  });
</script>

{#snippet tabs(compact: boolean)}
  {#each [
    { id: "edit", label: "Edit" },
    { id: "preview", label: "Preview" },
  ] as const as tab}
    <button
      type="button"
      class="seg-btn"
      class:tab-fill={compact}
      aria-pressed={mobileTab === tab.id}
      onclick={() => (mobileTab = tab.id)}
    >
      {#if tab.id === "edit"}<i class="i-fa-regular:edit"></i>{:else}<i class="i-fluent:eye-28-regular"></i>{/if}
      {tab.label}
    </button>
  {/each}
{/snippet}

{#if effectiveMode === "split"}
  <!-- ── Desktop split view ───────────────────────────────── -->
  <div
    class="workspace-split"
    style="
      display: grid;
      grid-template-columns: minmax(360px, var(--panel-w)) minmax(0, 1fr);
      height: calc(100dvh - var(--topbar-h));
      overflow: hidden;
    "
  >
    <!-- Left: Editor panel -->
    <aside class="panel" style="height: 100%;" aria-label="Editor">
      <PanelHeader />
      <div class="scrollbar" style="flex: 1; min-height: 0; overflow-y: auto;">
        <Editor />
      </div>
      <StatusBar />
    </aside>

    <!-- Right: Preview canvas -->
    <div class="canvas-wrap" class:drawer-open={session.drawer} bind:this={wrapEl}>
      <div class="canvas scrollbar" bind:this={canvasEl}>
        <div
          class="doc"
          id="resume"
          use:measurePaper
          data-avoid-split={layout.avoidSplit}
          style="scale: {ui.viewScale / 100}; {docStyle()}"
        >
          {@render children?.()}
        </div>
      </div>
      <PreviewEditor canvas={canvasEl} wrap={wrapEl} scale={ui.viewScale / 100} />
      <CanvasControls canvas={canvasEl} />
    </div>
  </div>
{:else}
  <!-- ── Single-column / mobile view ──────────────────────── -->
  <div
    class="workspace-tab"
    style="
      min-height: calc(100dvh - var(--topbar-h));
      background: var(--page-bg);
      padding-bottom: {isMobile ? '72px' : '0'};
    "
  >
    <!-- Desktop tabbed mode: top switcher -->
    {#if !isMobile}
      <div class="no-print" style="display: flex; justify-content: center; padding: 16px 16px 0;">
        <div class="seg" role="group" aria-label="View">
          {@render tabs(false)}
        </div>
      </div>
    {/if}

    {#if mobileTab === "edit"}
      <div class="panel" style="max-width: 720px; margin: 16px auto; border: 1px solid var(--border); border-radius: var(--radius-card); overflow: clip;">
        <PanelHeader />
        <Editor />
      </div>
    {/if}

    <div
      class="canvas-wrap"
      class:tab-hidden={mobileTab !== "preview"}
      class:drawer-open={session.drawer && !isMobile}
      bind:this={wrapEl}
      style="min-height: calc(100dvh - var(--topbar-h) - {isMobile ? '72px' : '64px'}); margin-top: {isMobile ? '0' : '16px'};"
    >
      <div class="canvas scrollbar" style="padding: 16px 16px 96px;" bind:this={canvasEl}>
        <div
          class="doc"
          id="resume"
          use:measurePaper
          data-avoid-split={layout.avoidSplit}
          style="scale: {isMobile ? 0.45 : ui.viewScale / 100}; transform-origin: top center; {docStyle()}"
        >
          {@render children?.()}
        </div>
      </div>
      {#if mobileTab === "preview"}
        <PreviewEditor canvas={canvasEl} wrap={wrapEl} scale={isMobile ? 0.45 : ui.viewScale / 100} />
        {#if !isMobile}<CanvasControls canvas={canvasEl} />{/if}
      {/if}
    </div>
  </div>

  <!-- Mobile bottom segmented control -->
  {#if isMobile}
    <div
      class="no-print"
      style="
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        z-index: 100;
        padding: 8px;
        background: var(--surface-1);
        border-top: 1px solid var(--border);
      "
    >
      <div class="seg" style="display: flex; width: 100%; box-sizing: border-box;" role="group" aria-label="View">
        {@render tabs(true)}
      </div>
    </div>
  {/if}
{/if}

{#if !isMobile}
  <CustomizeDrawer />
{/if}

<style>
  .tab-fill { flex: 1; justify-content: center; min-height: 36px; }
  .tab-hidden { display: none; }
</style>
