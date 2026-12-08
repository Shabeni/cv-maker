import { untrack } from "svelte";
import { base } from "$app/paths";
import { data } from "$lib/state/index.svelte";
import { layout, photo } from "$lib/state/layout.svelte";
import { activeTemplate } from "$lib/templates/active.svelte";

const key = "cv-maker:print";

export function printPage() {
  const style = document.createElement("style");
  style.id = "cv-print-page";
  document.head.append(style);
  $effect(() => {
    const tpl = activeTemplate();
    const { mt, mr, mb, ml } = layout.spacing;
    const margins = [mt, mr, mb, ml].map((side, i) => tpl.kind === "config"
      ? (tpl.bleed ? 0 : +(tpl.margin[i] * 25.4 / 72 + side - 12).toFixed(2))
      : side);
    style.textContent = `@media print { @page { size: A4 portrait; margin: ${margins.map((n) => `${n}mm`).join(" ")}; } }`;
  });
  return () => style.remove();
}

export function exportPDF(template: string) {
  if (!window.matchMedia("(max-width: 767px)").matches) {
    window.print();
    return true;
  }
  const tab = window.open("", "_blank");
  if (!tab) {
    window.print();
    return false;
  }
  try {
    // Use the new tab's own storage, not the URL or a server. The editor stays open.
    const snapshot = JSON.stringify({ data: $state.snapshot(data), layout: $state.snapshot(layout), photo: photo.src });
    tab.sessionStorage.setItem(key, snapshot);
    tab.opener = null;
    tab.location.replace(`${base}/print?theme=${encodeURIComponent(template)}`);
    return true;
  } catch {
    tab.close();
    window.print();
    return false;
  }
}

export function restorePrintSnapshot() {
  try {
    const saved = sessionStorage.getItem(key);
    if (!saved) return false;
    const snapshot = JSON.parse(saved);
    if (!snapshot?.data || !snapshot?.layout) return false;
    untrack(() => {
      Object.assign(data, snapshot.data);
      Object.assign(layout, snapshot.layout);
      photo.src = snapshot.photo;
    });
    // Keep the snapshot in this tab only so reload/retry works. Closing the tab discards it.
    return true;
  } catch {
    return false;
  }
}
