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
  import { layout, session, docStyle } from "$lib/state/layout.svelte";

  let { children } = $props();

  let mobileTab = $state<"edit" | "preview">("edit");
  let isMobile = $state(false);
  let canvasEl = $state<HTMLElement | null>(null);
  let wrapEl = $state<HTMLElement | null>(null);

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
</script>

<svelte:head>
  <!-- Printed pages get the chosen margins on EVERY page (the sheet's own padding would only
       apply to the first). Values can't use CSS variables inside @page, so they're inlined. -->
  {@html `<style>@media print{@page{size:A4;margin:${layout.spacing.mt}mm ${layout.spacing.mr}mm ${layout.spacing.mb}mm ${layout.spacing.ml}mm}}</style>`}
</svelte:head>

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
    class="app-split"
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
    class="app-tab"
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
    {:else}
      <div
        class="canvas-wrap"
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
        {#if !isMobile}
          <PreviewEditor canvas={canvasEl} wrap={wrapEl} scale={ui.viewScale / 100} />
          <CanvasControls canvas={canvasEl} />
        {/if}
      </div>
    {/if}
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
</style>
