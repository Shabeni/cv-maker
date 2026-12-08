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
  import { printPage } from "./print-resume.svelte";

  let { children } = $props();

  let mobileTab = $state<"edit" | "preview">("edit");
  let isMobile = $state(false);
  let canvasEl = $state<HTMLElement | null>(null);
  let wrapEl = $state<HTMLElement | null>(null);
  let paperEl = $state<HTMLElement | null>(null);
  let canvasWidth = $state(0);
  let paperWidth = $state(0);
  let paperHeight = $state(0);
  const mobileScale = $derived(ui.mobileActualSize || !paperWidth ? 1 : Math.min(1, Math.max(1, canvasWidth) / paperWidth));
  let editsLoaded = $state(false);

  onMount(() => {
    loadBlockEdits();
    editsLoaded = true;
  });

  $effect(() => {
    if (editsLoaded) saveBlockEdits();
  });

  onMount(() => {
    const mq = window.matchMedia("(max-width: 767px), (max-width: 768px) and (pointer: coarse), (max-width: 1024px) and (max-height: 500px) and (pointer: coarse)");
    const update = () => {
      isMobile = mq.matches;
      if (isMobile) {
        document.body.style.overflow = "";
      } else {
        document.body.style.overflow = ui.mode === "split" ? "hidden" : "visible";
      }
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  });

  const effectiveMode = $derived(isMobile ? "tab" : ui.mode);

  $effect(() => {
    if (!isMobile || !canvasEl || !paperEl || mobileTab !== "preview") return;
    const canvas = canvasEl;
    const paper = paperEl;
    const measure = () => {
      const canvasStyle = getComputedStyle(canvas);
      const paperStyle = getComputedStyle(paper);
      canvasWidth = canvas.clientWidth - parseFloat(canvasStyle.paddingLeft) - parseFloat(canvasStyle.paddingRight);
      paperWidth = parseFloat(paperStyle.width);
      paperHeight = parseFloat(paperStyle.height);
    };
    // Reserve the transformed height without changing the paper's A4 layout.
    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    });
    observer.observe(canvas);
    observer.observe(paper);
    measure();
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  });

  onMount(printPage);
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
      onclick={() => {
        if (mobileTab === tab.id) return;
        if (isMobile) {
          (document.activeElement as HTMLElement | null)?.blur();
          window.scrollTo(0, 0);
          session.selected = null;
        }
        mobileTab = tab.id;
      }}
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
    class:mobile-workspace={isMobile}
    inert={isMobile && session.drawer}
    style="
      min-height: calc(100dvh - var(--topbar-h));
      background: var(--page-bg);
      padding-bottom: {isMobile ? 'calc(72px + env(safe-area-inset-bottom))' : '0'};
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
      class:mobile-paper={isMobile}
      class:actual-size={isMobile && ui.mobileActualSize}
      class:drawer-open={session.drawer && !isMobile}
      bind:this={wrapEl}
      style="min-height: calc(100dvh - var(--topbar-h) - {isMobile ? '72px' : '64px'}); margin-top: {isMobile ? '0' : '16px'};"
    >
      <div class="canvas scrollbar" style:padding={isMobile ? undefined : "16px 16px 96px"} bind:this={canvasEl}>
        <div class="paper-frame"
          style:--fitted-width={`${paperWidth * mobileScale}px`}
          style:--fitted-height={`${paperHeight * mobileScale}px`}
          style:--paper-scale={mobileScale}
        >
          <div
            class="doc"
            id="resume"
            bind:this={paperEl}
            use:measurePaper
            data-avoid-split={layout.avoidSplit}
            style={`${isMobile ? "" : `scale:${ui.viewScale / 100};`} ${docStyle()}`}
          >
            {@render children?.()}
          </div>
        </div>
      </div>
      {#if mobileTab === "preview"}
        <PreviewEditor canvas={canvasEl} wrap={wrapEl} scale={isMobile ? mobileScale : ui.viewScale / 100} mobile={isMobile} />
        {#if !isMobile}<CanvasControls canvas={canvasEl} />{/if}
      {/if}
    </div>
  </div>

  <!-- Mobile bottom segmented control -->
  {#if isMobile}
    <div
      class="mobile-tabs no-print"
      inert={session.drawer}
    >
      <div class="seg" style="display: flex; width: 100%; box-sizing: border-box;" role="group" aria-label="View">
        {@render tabs(true)}
      </div>
    </div>
  {/if}
{/if}

<CustomizeDrawer mobile={isMobile} />

<style>
  .tab-fill { flex: 1; justify-content: center; min-height: 44px; }
  .tab-hidden { display: none; }
  .mobile-tabs {
    position: fixed; bottom: 0; inset-inline: 0; z-index: 45;
    padding: 8px max(8px, env(safe-area-inset-right)) calc(8px + env(safe-area-inset-bottom)) max(8px, env(safe-area-inset-left));
    background: var(--surface-1); border-top: 1px solid var(--border);
  }
  /* Only the mobile screen preview needs a box; desktop and print keep their original flow. */
  .paper-frame { display: contents; }
  @media screen {
    .mobile-workspace { min-width: 0; }
    .mobile-paper { height: auto; min-width: 0; }
    .mobile-paper .canvas {
      height: auto;
      justify-content: flex-start;
      overflow-x: clip;
      overflow-y: visible;
      padding: 12px max(12px, env(safe-area-inset-right)) 16px max(12px, env(safe-area-inset-left));
    }
    .mobile-paper.actual-size .canvas { overflow-x: auto; }
    .mobile-paper .paper-frame {
      display: block;
      position: relative;
      flex: none;
      width: var(--fitted-width);
      height: var(--fitted-height);
      margin-inline: auto;
      overflow: hidden;
      overflow: clip;
    }
    .mobile-paper .doc {
      position: absolute;
      inset: 0 auto auto 0;
      transform: scale(var(--paper-scale));
      transform-origin: top left;
      transition: none;
      /* Safari must not enlarge the text independently of the fixed A4 line boxes. */
      -webkit-text-size-adjust: none;
      text-size-adjust: none;
    }
  }
</style>
