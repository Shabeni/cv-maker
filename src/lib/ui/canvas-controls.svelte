<script lang="ts">
  import { ui } from "$lib/state/index.svelte";
  import { paper } from "./paper.svelte";
  import FigIcon from "./fig-icon.svelte";

  interface Props {
    /** The scrolling preview area, used to compute "Fit Page". */
    canvas?: HTMLElement | null;
  }

  let { canvas = null }: Props = $props();

  const MIN = 30; // same bounds the zoom slider used
  const MAX = 100;
  const STEP = 10;
  const PAPER_W = 210 * (96 / 25.4);
  const PAPER_H = 297 * (96 / 25.4);

  const clamp = (n: number) => Math.min(MAX, Math.max(MIN, Math.round(n)));
  const zoomOut = () => (ui.viewScale = clamp(ui.viewScale - STEP));
  const zoomIn = () => (ui.viewScale = clamp(ui.viewScale + STEP));

  // Largest scale at which a whole A4 sheet fits the visible canvas (minus padding and pill room).
  const fitPage = () => {
    if (!canvas) return;
    const w = (canvas.clientWidth - 48) / PAPER_W;
    const h = (canvas.clientHeight - 32 - 96) / PAPER_H;
    ui.viewScale = clamp(Math.floor(Math.min(w, h) * 100));
    canvas.scrollTo({ top: 0, left: 0 });
  };
</script>

<div class="pill hide-on-mobile" role="group" aria-label="Preview controls">
  <button type="button" class="pill-btn" aria-label="Zoom out" disabled={ui.viewScale <= MIN} onclick={zoomOut}>
    <FigIcon name="minus" />
  </button>
  <span class="pill-value" aria-live="polite">{ui.viewScale}%</span>
  <button type="button" class="pill-btn" aria-label="Zoom in" disabled={ui.viewScale >= MAX} onclick={zoomIn}>
    <FigIcon name="plus-xs" />
  </button>
  <span class="pill-sep" aria-hidden="true"></span>
  <button type="button" class="pill-btn wide" onclick={fitPage}>
    <FigIcon name="fit-page" />
    Fit Page
  </button>
  <span class="pill-sep" aria-hidden="true"></span>
  <span style="padding: 0 4px;">{paper.pages} {paper.pages === 1 ? "page" : "pages"}</span>
  <span class="pill-badge">Strict Margins</span>
</div>
