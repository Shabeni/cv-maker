<script lang="ts">
  import { untrack } from "svelte";
  import {
    layout, session, FONT_FAMILIES, resetBlock, updateBlock, renameSection, toggleHidden,
    nudgeSection, canNudge, setSectionRegion, type FontKey, type BlockStyle,
  } from "$lib/state/layout.svelte";
  import { activeTemplate } from "$lib/templates/active.svelte";
  import { acceptingRegions, resolveRegion } from "$lib/templates/registry";
  import { sectionById } from "$lib/state/layout.svelte";
  import { blockBackground, clampPoints, fontVariant, ptToPx, pxToPt } from "./preview-format";
  import TextColorPicker from "./text-color-picker.svelte";

  interface Props {
    /** Scrolling element that holds the sheet. */
    canvas: HTMLElement | null;
    /** Non-scrolling, positioned wrapper this overlay is drawn in. */
    wrap: HTMLElement | null;
    /** Current preview scale (1 = 100%). */
    scale: number;
    mobile?: boolean;
  }
  let { canvas, wrap, scale, mobile = false }: Props = $props();

  /* ── Geometry plumbing ────────────────────────────────── */
  let tick = $state(0);
  let raf = 0;
  const bump = () => untrack(() => void tick++);
  const schedule = () => {
    if (!raf) raf = requestAnimationFrame(() => ((raf = 0), bump()));
  };

  const doc = () => wrap?.querySelector<HTMLElement>("#resume") ?? null;
  const q = (attr: string, id: string) => doc()?.querySelector<HTMLElement>(`[${attr}="${CSS.escape(id)}"]`) ?? null;

  type Box = { x: number; y: number; w: number; h: number };
  const rel = (el: Element): Box => {
    const r = el.getBoundingClientRect();
    const w = wrap!.getBoundingClientRect();
    return { x: r.left - w.left, y: r.top - w.top, w: r.width, h: r.height };
  };
  const wrapW = $derived.by(() => {
    void tick;
    return wrap?.clientWidth ?? 0;
  });

  $effect(() => {
    const d = doc();
    if (!canvas || !d) return;
    const ro = new ResizeObserver(schedule);
    ro.observe(d);
    ro.observe(canvas);
    const mo = new MutationObserver(schedule);
    mo.observe(d, { subtree: true, childList: true, attributes: true, characterData: true });
    canvas.addEventListener("scroll", schedule, { passive: true });
    d.addEventListener("transitionend", schedule);
    window.addEventListener("resize", schedule);
    return () => {
      ro.disconnect();
      mo.disconnect();
      canvas.removeEventListener("scroll", schedule);
      d.removeEventListener("transitionend", schedule);
      window.removeEventListener("resize", schedule);
    };
  });

  // The sheet animates when the zoom changes; follow it for the duration.
  $effect(() => {
    scale;
    const end = performance.now() + 450;
    let id = 0;
    const loop = () => {
      bump();
      if (performance.now() < end) id = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(id);
  });

  /* ── Hover + selection (event delegation on the canvas) ── */
  let hoverId = $state<string | null>(null);
  let hoverSection = $state<string | null>(null);
  let leaveTimer: ReturnType<typeof setTimeout> | undefined;
  let dragging = $state(false);

  const holdHover = () => clearTimeout(leaveTimer);
  const releaseHover = () => {
    clearTimeout(leaveTimer);
    leaveTimer = setTimeout(() => {
      hoverId = null;
      hoverSection = null;
    }, 220);
  };

  $effect(() => {
    if (!canvas) return;
    const onMove = (e: PointerEvent) => {
      if (dragging || mobile) return;
      const t = e.target as Element;
      holdHover();
      const d = doc();
      if (!d || !d.contains(t)) {
        hoverId = null;
        hoverSection = null;
        return;
      }
      hoverId = t.closest("[data-block]")?.getAttribute("data-block") ?? null;
      hoverSection = t.closest("[data-section]")?.getAttribute("data-section") ?? null;
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element;
      const d = doc();
      if (!d || !d.contains(t)) {
        session.selected = null;
        return;
      }
      if (t.closest("a") && !(e.ctrlKey || e.metaKey)) e.preventDefault(); // modifier-click can still follow links
      const block = t.closest("[data-block]");
      session.selected = block?.getAttribute("data-block") ?? null;
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", releaseHover);
    canvas.addEventListener("click", onClick);
    return () => {
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", releaseHover);
      canvas.removeEventListener("click", onClick);
    };
  });

  const hoverBox = $derived.by(() => {
    tick;
    if (!wrap || !hoverId || hoverId === session.selected) return null;
    const el = q("data-block", hoverId);
    return el ? rel(el) : null;
  });
  const selBox = $derived.by(() => {
    tick;
    if (!wrap || !session.selected) return null;
    const el = q("data-block", session.selected);
    return el ? rel(el) : null;
  });
  const selLabel = $derived.by(() => {
    void tick;
    return session.selected ? (q("data-block", session.selected)?.dataset.blockLabel ?? "Block") : "";
  });

  // Drop the selection if its block disappears (e.g. entry deleted or section hidden).
  $effect(() => {
    tick;
    if (session.selected && !q("data-block", session.selected)) session.selected = null;
  });

  /* ── Block toolbar ────────────────────────────────────── */
  const metrics = $derived.by(() => {
    tick;
    const id = session.selected;
    const el = id ? q("data-block", id) : null;
    if (!el || !id) return null;
    const override = layout.blocks[id];
    const cs = getComputedStyle(el);
    const align = cs.textAlign === "center" ? "center" : cs.textAlign === "right" || cs.textAlign === "end" ? "right" : "left";
    const weight = parseInt(cs.fontWeight, 10);
    const bold = weight >= 600;
    const italic = cs.fontStyle !== "normal";
    return {
      id,
      size: Math.round(pxToPt(parseFloat(cs.fontSize)) * 10) / 10,
      bold,
      italic,
      canBold: !!fontVariant(cs.fontFamily, bold ? 400 : 700, italic),
      canItalic: !!fontVariant(cs.fontFamily, weight, !italic),
      align,
      font: (override?.font ?? "") as FontKey | "",
      currentColor: cs.color,
      color: override?.color,
      accent: cs.getPropertyValue("--r-accent").trim() || cs.getPropertyValue("--ink").trim(),
      muted: cs.getPropertyValue("--r-muted").trim() || cs.getPropertyValue("--ink-5").trim(),
      background: blockBackground(el),
      edited: !!override && Object.keys(override).length > 0,
    };
  });

  const patch = (p: Partial<BlockStyle>) => {
    const id = session.selected;
    if (id) updateBlock(id, p);
  };
  const setFont = (v: string) => patch({ font: Object.hasOwn(FONT_FAMILIES, v) ? v as FontKey : undefined });
  const setSize = (pt: number) => { if (Number.isFinite(pt)) patch({ size: ptToPx(clampPoints(pt)) }); };
  const step = (d: number) => metrics && setSize(metrics.size + d);

  const editDots = $derived.by(() => {
    tick;
    if (!wrap) return [];
    return [...(doc()?.querySelectorAll<HTMLElement>("[data-block-edited]") ?? [])]
      .map((el) => ({ id: el.dataset.block!, box: rel(el) }))
      .filter(({ box }) => box.w > 0 && box.h > 0);
  });

  // The customize drawer covers the right edge of the canvas; keep toolbars clear of it.
  const DRAWER_W = 360;
  const usableW = $derived(Math.max(0, wrapW - (session.drawer ? DRAWER_W : 0)));
  let barW = $state(0);
  let barH = $state(36);
  let secBarW = $state(0);

  const barPos = (b: Box, h: number) => {
    const above = b.y - h - 8;
    return {
      left: Math.max(8, Math.min(b.x, usableW - barW - 8)),
      top: Math.max(4, Math.min(above >= 4 ? above : b.y + b.h + 8, (wrap?.clientHeight ?? 0) - h - 4)),
    };
  };

  const mobileBarStyle = $derived.by(() => {
    tick;
    if (!mobile) return "";
    const viewport = window.visualViewport;
    const height = viewport?.height ?? window.innerHeight;
    const bottom = Math.max(0, window.innerHeight - (height + (viewport?.offsetTop ?? 0)));
    // Leave room for the tab strip only when the keyboard isn't covering it.
    return bottom > 60
      ? `bottom:${bottom + 8}px;`
      : `bottom:calc(${bottom + 69}px + env(safe-area-inset-bottom));`;
  });

  $effect(() => {
    if (!mobile) return;
    const viewport = window.visualViewport;
    viewport?.addEventListener("resize", schedule);
    viewport?.addEventListener("scroll", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      viewport?.removeEventListener("resize", schedule);
      viewport?.removeEventListener("scroll", schedule);
      window.removeEventListener("scroll", schedule);
    };
  });

  /* ── Section toolbar ──────────────────────────────────── */
  let renameFor = $state<string | null>(null);
  let renameDraft = $state("");
  let renameInput = $state<HTMLInputElement | null>(null);

  const selSectionId = $derived.by(() => {
    void tick;
    if (!session.selected) return null;
    return q("data-block", session.selected)?.closest<HTMLElement>("[data-section]")?.dataset.section ?? null;
  });
  const secId = $derived(renameFor ?? hoverSection);
  const secBox = $derived.by(() => {
    tick;
    if (!wrap || !secId) return null;
    const el = q("data-section", secId);
    return el ? { box: rel(el), title: el.dataset.sectionTitle ?? "" } : null;
  });
  const showSecBar = $derived(!!secBox && !dragging && (renameFor !== null || !session.selected || selSectionId !== secId));

  const startRename = () => {
    if (!secBox || !secId) return;
    renameFor = secId;
    renameDraft = secBox.title;
  };
  $effect(() => {
    if (renameFor && renameInput) {
      renameInput.focus();
      renameInput.select();
    }
  });
  const commitRename = () => {
    if (renameFor) renameSection(renameFor, renameDraft);
    renameFor = null;
  };

  /* ── Drag a section into another region (only offered when the template has more than one) ── */
  const tpl = $derived(activeTemplate());
  const canMoveRegion = $derived(acceptingRegions(tpl).length > 1);
  let regionDrag = $state<string | null>(null);
  let dropRegion = $state<string | null>(null);

  const regionStart = (e: DragEvent, id: string) => {
    if (!e.dataTransfer) return;
    e.dataTransfer.setData("text/x-cv-region-move", id);
    e.dataTransfer.effectAllowed = "move";
    regionDrag = id;
  };
  const regionEnd = () => {
    regionDrag = null;
    dropRegion = null;
  };
  const regionTarget = (e: DragEvent) => {
    const el = (e.target as Element | null)?.closest<HTMLElement>("[data-region]");
    const id = el?.dataset.region ?? null;
    return id && acceptingRegions(tpl).some((r) => r.id === id) ? id : null;
  };

  $effect(() => {
    if (!canvas) return;
    const over = (e: DragEvent) => {
      if (!regionDrag) return;
      const id = regionTarget(e);
      dropRegion = id;
      if (id) {
        e.preventDefault();
        if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
      }
    };
    const drop = (e: DragEvent) => {
      const sid = e.dataTransfer?.getData("text/x-cv-region-move");
      const target = regionTarget(e);
      if (sid && target) {
        e.preventDefault();
        const sec = sectionById(sid);
        // Saving the region only when it actually changes keeps untouched sections on template defaults.
        if (sec && resolveRegion(sec, tpl) !== target) setSectionRegion(sid, target);
      }
      regionEnd();
    };
    canvas.addEventListener("dragover", over);
    canvas.addEventListener("drop", drop);
    return () => {
      canvas.removeEventListener("dragover", over);
      canvas.removeEventListener("drop", drop);
    };
  });

  const dropBox = $derived.by(() => {
    tick;
    if (!wrap || !dropRegion) return null;
    const el = q("data-region", dropRegion);
    return el ? rel(el) : null;
  });

  /* ── Spacing handles ──────────────────────────────────── */
  type Zone = { id: string; kind: string; x: number; y: number; w: number; h: number; value: number; unit: number };
  const zones = $derived.by<Zone[]>(() => {
    tick;
    const d = doc();
    if (!d || !wrap || mobile) return [];
    const out: Zone[] = [];
    d.querySelectorAll<HTMLElement>("[data-gap]").forEach((el) => {
      const prev = el.previousElementSibling as HTMLElement | null;
      if (!prev || prev.dataset.gapKind !== el.dataset.gapKind) return;
      const a = rel(prev);
      const b = rel(el);
      const gap = b.y - (a.y + a.h);
      const h = Math.max(gap, 12);
      const zoom = parseFloat(getComputedStyle(el).zoom) || 1;
      const unit = Math.max(0.01, scale * zoom);
      out.push({
        id: el.dataset.gap!,
        kind: el.dataset.gapKind!,
        x: Math.min(a.x, b.x),
        w: Math.max(a.w, b.w),
        y: a.y + a.h + gap / 2 - h / 2,
        h,
        value: Math.max(0, Math.round(gap / unit)),
        unit,
      });
    });
    return out;
  });

  let drag = $state<{ id: string; startY: number; start: number; unit: number; value: number } | null>(null);
  let hoverZone = $state<string | null>(null);

  const zoneDown = (e: PointerEvent, z: Zone) => {
    e.preventDefault();
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      /* capture is a nicety; the drag still works without it */
    }
    drag = { id: z.id, startY: e.clientY, start: z.value, unit: z.unit, value: z.value };
    dragging = true;
  };
  const zoneMove = (e: PointerEvent) => {
    if (!drag) return;
    const v = Math.max(0, Math.round(drag.start + (e.clientY - drag.startY) / drag.unit));
    drag.value = v;
    layout.gaps[drag.id] = v;
  };
  const zoneUp = () => {
    drag = null;
    dragging = false;
  };
  const zoneKey = (e: KeyboardEvent, z: Zone) => {
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    e.preventDefault();
    const d = (e.key === "ArrowDown" ? 1 : -1) * (e.shiftKey ? 8 : 1);
    layout.gaps[z.id] = Math.max(0, z.value + d);
  };
  const tipFor = $derived(zones.find((z) => z.id === (drag?.id ?? hoverZone)) ?? null);
</script>

<svelte:window onkeydown={(e) => e.key === "Escape" && !e.defaultPrevented && session.selected && !renameFor && (session.selected = null)} />

<div class="edit-layer edit-chrome no-print">
  {#each editDots as { id, box } (id)}
    <span class="edit-dot" aria-hidden="true" style:left={`${box.x + box.w - 3}px`} style:top={`${box.y - 3}px`}></span>
  {/each}
  <!-- Hover / selection outlines -->
  {#if hoverBox}
    <div class="edit-box" style="left:{hoverBox.x}px;top:{hoverBox.y}px;width:{hoverBox.w}px;height:{hoverBox.h}px;"></div>
  {/if}
  {#if selBox}
    <div class="edit-box is-selected" style="left:{selBox.x}px;top:{selBox.y}px;width:{selBox.w}px;height:{selBox.h}px;"></div>
  {/if}

  {#if dropBox}
    <div class="edit-box is-drop" style="left:{dropBox.x}px;top:{dropBox.y}px;width:{dropBox.w}px;height:{dropBox.h}px;"></div>
  {/if}

  <!-- Block toolbar -->
  {#if selBox && metrics && (!mobile || !session.drawer)}
    {@const pos = barPos(selBox, barH)}
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
      class="edit-bar"
      class:touch-toolbar={mobile}
      role="toolbar"
      tabindex="-1"
      aria-label="Edit {selLabel}"
      style={mobile ? mobileBarStyle : `left:${pos.left}px;top:${pos.top}px;max-width:${Math.max(120, usableW - 16)}px;`}
      bind:clientWidth={barW}
      bind:clientHeight={barH}
      onpointerenter={holdHover}
      onpointerleave={releaseHover}
    >
      <span class="tb-tag">{selLabel}</span>
      <span class="tb-sep"></span>
      <select aria-label="Font family" value={metrics.font} onchange={(e) => setFont((e.target as HTMLSelectElement).value)}>
        <option value="">Template font</option>
        {#each Object.entries(FONT_FAMILIES) as [key, f]}
          <option value={key}>{f.label}</option>
        {/each}
      </select>
      <span class="tb-sep"></span>
      <button type="button" class="tb" aria-label="Decrease font size" disabled={metrics.size <= 6} onclick={() => step(-1)}>−</button>
      <span class="tb-size">
        <input type="number" min="6" max="72" step="any" aria-label="Font size in points" value={metrics.size}
          onchange={(e) => {
            setSize(e.currentTarget.valueAsNumber);
            e.currentTarget.value = String(Number.isFinite(e.currentTarget.valueAsNumber) ? clampPoints(e.currentTarget.valueAsNumber) : metrics.size);
          }} />
        <span aria-hidden="true">pt</span>
      </span>
      <button type="button" class="tb" aria-label="Increase font size" disabled={metrics.size >= 72} onclick={() => step(1)}>+</button>
      <span class="tb-sep"></span>
      <span title={metrics.canBold ? "Bold" : "This font has no matching weight. Choose a different font to toggle bold."}>
        <button type="button" class="tb" aria-label="Bold" aria-pressed={metrics.bold} disabled={!metrics.canBold} onclick={() => patch({ bold: !metrics.bold })}><b>B</b></button>
      </span>
      <span title={metrics.canItalic ? "Italic" : "This font has no matching italic or regular face. Choose a different font to toggle italic."}>
        <button type="button" class="tb" aria-label="Italic" aria-pressed={metrics.italic} disabled={!metrics.canItalic} onclick={() => patch({ italic: !metrics.italic })}><i>I</i></button>
      </span>
      {#key metrics.id}
        <TextColorPicker value={metrics?.color} current={metrics?.currentColor ?? "#000000"}
          accent={metrics?.accent ?? "#000000"} muted={metrics?.muted ?? "#737373"}
          background={metrics?.background ?? "#ffffff"} positionVersion={tick} onchoose={(color) => patch({ color })} />
      {/key}
      <span class="tb-sep"></span>
      {#each [["left", "i-tabler:align-left"], ["center", "i-tabler:align-center"], ["right", "i-tabler:align-right"]] as const as [a, icon]}
        <button type="button" class="tb" aria-label="Align {a}" aria-pressed={metrics.align === a} onclick={() => patch({ align: a })}>
          <i class={icon}></i>
        </button>
      {/each}
      <span class="tb-sep"></span>
      <button type="button" class="tb" disabled={!metrics.edited} onclick={() => resetBlock(metrics.id)}>
        <i class="i-tabler:restore" style="margin-right: 4px;"></i>Reset this block
      </button>
      {#if mobile}
        <button type="button" class="tb" aria-label="Close formatting toolbar" onclick={() => (session.selected = null)}>
          <i class="i-tabler:x" aria-hidden="true"></i>
        </button>
      {/if}
    </div>
  {/if}

  <!-- Section toolbar -->
  {#if showSecBar && secBox && secId}
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
      class="edit-bar"
      role="toolbar"
      tabindex="-1"
      aria-label="Section {secBox.title}"
      style="left:{Math.max(8, Math.min(secBox.box.x + secBox.box.w - secBarW, usableW - secBarW - 8))}px;top:{Math.max(4, secBox.box.y - 36)}px;"
      bind:clientWidth={secBarW}
      onpointerenter={holdHover}
      onpointerleave={releaseHover}
    >
      {#if renameFor}
        <input
          class="tb-name"
          aria-label="Section name"
          maxlength="40"
          bind:this={renameInput}
          bind:value={renameDraft}
          onkeydown={(e) => {
            if (e.key === "Enter") commitRename();
            else if (e.key === "Escape") (e.stopPropagation(), (renameFor = null));
          }}
          onblur={commitRename}
        />
      {:else}
        {#if canMoveRegion}
          <button
            type="button"
            class="tb"
            draggable="true"
            aria-label="Drag to another region"
            title="Drag to another region"
            style="cursor: grab;"
            ondragstart={(e) => regionStart(e, secId)}
            ondragend={regionEnd}
          ><i class="i-tabler:grip-vertical"></i></button>
          <span class="tb-sep"></span>
        {/if}
        <button type="button" class="tb" aria-label="Rename section" title="Rename" onclick={startRename}><i class="i-tabler:pencil"></i></button>
        <button type="button" class="tb" aria-label="Hide section" title="Hide" onclick={() => (hoverSection = null, toggleHidden(secId))}><i class="i-tabler:eye-off"></i></button>
        <span class="tb-sep"></span>
        <button type="button" class="tb" aria-label="Move section up" title="Move up" disabled={!canNudge(secId, -1)} onclick={() => nudgeSection(secId, -1)}><i class="i-tabler:arrow-up"></i></button>
        <button type="button" class="tb" aria-label="Move section down" title="Move down" disabled={!canNudge(secId, 1)} onclick={() => nudgeSection(secId, 1)}><i class="i-tabler:arrow-down"></i></button>
      {/if}
    </div>
  {/if}

  <!-- Spacing handles -->
  {#each zones as z (z.id)}
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <div
      class="gap-zone"
      class:is-dragging={drag?.id === z.id}
      role="slider"
      tabindex="0"
      aria-label={z.kind === "section" ? "Space between sections" : "Space between entries"}
      aria-orientation="vertical"
      aria-valuemin="0"
      aria-valuenow={z.value}
      aria-valuetext="{z.value}px"
      title="Drag to adjust · double-click to reset"
      style="left:{z.x}px;top:{z.y}px;width:{z.w}px;height:{z.h}px;"
      onpointerdown={(e) => zoneDown(e, z)}
      onpointermove={zoneMove}
      onpointerup={zoneUp}
      onpointercancel={zoneUp}
      onpointerenter={() => (hoverZone = z.id)}
      onpointerleave={() => (hoverZone = null)}
      ondblclick={() => delete layout.gaps[z.id]}
      onkeydown={(e) => zoneKey(e, z)}
    >
      <span class="gap-grip"></span>
    </div>
  {/each}
  {#if tipFor}
    <div class="gap-tip" style="left:{tipFor.x + tipFor.w / 2 + 28}px;top:{tipFor.y + tipFor.h / 2 - 11}px;">
      {drag?.id === tipFor.id ? drag.value : tipFor.value}px
    </div>
  {/if}
</div>

<style>
  .touch-toolbar {
    position: fixed; inset-inline: max(8px, env(safe-area-inset-left)) max(8px, env(safe-area-inset-right));
    justify-content: flex-start; gap: 3px; padding: 5px; max-height: 45dvh; overflow-y: auto;
  }
  .touch-toolbar :is(.tb, select, .tb-size) { min-height: 44px; min-width: 44px; }
  .touch-toolbar .tb-size { align-items: center; }
  .touch-toolbar .tb-size input { width: 3ch; font-size: 16px; }
  .touch-toolbar .tb-tag { max-width: 100px; overflow: hidden; text-overflow: ellipsis; }
  .touch-toolbar .tb-sep { margin-inline: 1px; }
  .touch-toolbar :global(.color-trigger) { min-height: 44px; min-width: 44px; }
</style>
