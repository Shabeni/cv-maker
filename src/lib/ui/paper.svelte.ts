// Presentation-only: how many A4 sheets the rendered resume currently spans.
// Feeds the "n page(s)" labels; it never touches resume data or export logic.

const A4_HEIGHT_PX = 297 * (96 / 25.4); // 297mm at CSS 96dpi

export const paper = $state({ pages: 1 });

/** Svelte action: attach to the `.doc` element to keep `paper.pages` current. */
export function measurePaper(node: HTMLElement) {
  const update = () => {
    if (node.offsetHeight === 0) return;
    paper.pages = Math.max(1, Math.ceil((node.offsetHeight - 1) / A4_HEIGHT_PX));
  };
  const observer = new ResizeObserver(update);
  observer.observe(node);
  update();
  return { destroy: () => observer.disconnect() };
}
