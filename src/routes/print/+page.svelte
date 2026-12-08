<script lang="ts">
  import { onMount, tick } from "svelte";
  import { base } from "$app/paths";
  import Resume from "$lib/templates/resume.svelte";
  import { docStyle, layout } from "$lib/state/layout.svelte";
  import { measurePaper } from "$lib/ui/paper.svelte";
  import { printPage, restorePrintSnapshot } from "$lib/ui/print-resume.svelte";
  import FigIcon from "$lib/ui/fig-icon.svelte";

  let status = $state<"loading" | "ready" | "empty">("loading");
  let preview = $state({ scale: 1, height: 0 });
  let container = $state<HTMLElement | null>(null);
  let sheet = $state<HTMLElement | null>(null);

  function print() {
    window.print();
  }

  onMount(() => {
    const cleanup = printPage();
    const found = restorePrintSnapshot();
    status = found ? "ready" : "empty";
    if (found) void tick().then(async () => {
      // Let image and font layout settle, but don't hang on a slow font request.
      const images = Array.from(document.querySelectorAll<HTMLImageElement>("#resume img"));
      await Promise.race([
        Promise.all([document.fonts.ready, ...images.map((image) => image.decode().catch(() => {}))]),
        new Promise((resolve) => setTimeout(resolve, 1500)),
      ]);
      print();
    });
    return cleanup;
  });

  $effect(() => {
    if (!container || !sheet) return;
    const host = container;
    const doc = sheet;
    const resize = () => {
      const scale = Math.min(1, Math.max(1, host.clientWidth - 24) / (doc.offsetWidth || 794));
      preview = { scale, height: Math.ceil(doc.offsetHeight * scale) };
    };
    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(resize);
    });
    observer.observe(host);
    observer.observe(doc);
    resize();
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  });
</script>

<svelte:head><title>Print resume · cv-maker</title></svelte:head>

<main class="print-view" bind:this={container}>
  {#if status === "ready"}
    <header class="print-actions no-print">
      <div>
        <h1>Save your resume</h1>
        <p>Choose Save as PDF in the print menu. On iPhone, open the print preview and use Share → Save to Files. You can also print from Safari’s Share menu.</p>
      </div>
      <button type="button" class="btn-solid" onclick={print}><FigIcon name="download" /> Print / Save PDF</button>
    </header>
    <div class="print-paper" style:--preview-height={preview.height ? `${preview.height}px` : undefined} style:--preview-scale={preview.scale}>
      <div class="doc" id="resume" bind:this={sheet} use:measurePaper
        data-avoid-split={layout.avoidSplit} style={docStyle()}>
        <Resume />
      </div>
    </div>
  {:else}
    <header class="print-actions no-print">
      <h1>{status === "loading" ? "Preparing resume…" : "No resume to print"}</h1>
      {#if status === "empty"}
        <p>Return to the editor and tap Export PDF to open a print preview.</p>
        <a class="chip" href={`${base}/`}>Open editor</a>
      {/if}
    </header>
  {/if}
</main>

<style>
  .print-view { min-width: 0; }
  .print-actions { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; padding: 16px; }
  .print-actions p { max-width: 47ch; color: var(--muted-fg); font-size: 14px; }
  .print-actions button, .print-actions a { min-height: 44px; }
  @media screen {
    .print-paper { display: flex; justify-content: center; align-items: flex-start; min-height: 0; height: var(--preview-height, auto); overflow: clip; margin-bottom: 24px; }
    /* Scale the visual preview without changing font metrics or the A4 page estimate. */
    #resume { scale: var(--preview-scale, 1); transition: none; }
    .print-view { padding-bottom: env(safe-area-inset-bottom); }
    :global(body:has(.print-view)) { overflow: auto; }
  }
  @media print {
    .print-paper { display: contents; }
  }
</style>
