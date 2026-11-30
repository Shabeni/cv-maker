import { b as ensure_array_like, a as attr, s as stringify, e as escape_html, F as FILENAME } from "../../../chunks/index.js";
import { p as push_element, a as pop_element } from "../../../chunks/dev.js";
import { D as Default, M as Minimal, T as Tile } from "../../../chunks/tile.js";
_page[FILENAME] = "src/routes/templates/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      const list = [
        {
          name: "default",
          label: "Default",
          desc: "Serif header, mono section rules and hairline skill chips",
          component: Default
        },
        {
          name: "minimal",
          label: "Minimal",
          desc: "Clean typographic layout with hairline rules",
          component: Minimal
        },
        {
          name: "tile",
          label: "Tile",
          desc: "Structured two-column editorial grid",
          component: Tile
        }
      ];
      $$renderer2.push(`<main style="max-width: 1120px; margin: 0 auto; padding: 2rem 1.25rem 4rem;">`);
      push_element($$renderer2, "main", 18, 0);
      $$renderer2.push(`<div style="margin-bottom: 1.5rem;">`);
      push_element($$renderer2, "div", 25, 2);
      $$renderer2.push(`<h1 style="margin: 0 0 0.25rem; color: var(--fg);">`);
      push_element($$renderer2, "h1", 26, 4);
      $$renderer2.push(`Templates</h1>`);
      pop_element();
      $$renderer2.push(` <p style="margin: 0; font-size: 0.875rem; color: var(--muted-fg);">`);
      push_element($$renderer2, "p", 27, 4);
      $$renderer2.push(`Choose a resume layout. All templates export identically to PDF.</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.25rem;">`);
      push_element($$renderer2, "div", 32, 2);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(list);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let item = each_array[$$index];
        $$renderer2.push(`<a${attr("href", `/?theme=${stringify(item.name)}`)} style="display: flex; flex-direction: column; background: var(--panel-bg); border: 1px solid var(--border); border-radius: var(--radius-card); overflow: hidden; text-decoration: none; color: var(--fg); transition: border-color 150ms ease;">`);
        push_element($$renderer2, "a", 40, 6);
        $$renderer2.push(`<div style="background: var(--canvas-bg); padding: 1rem; height: 300px; overflow: hidden; display: flex; justify-content: center; align-items: flex-start; border-bottom: 1px solid var(--border);">`);
        push_element($$renderer2, "div", 60, 8);
        $$renderer2.push(`<div class="doc" style="scale: 0.3; transform-origin: top center; pointer-events: none;">`);
        push_element($$renderer2, "div", 72, 10);
        item.component($$renderer2, {});
        $$renderer2.push(`<!----></div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <div style="padding: 0.875rem 1rem;">`);
        push_element($$renderer2, "div", 77, 8);
        $$renderer2.push(`<div style="font-weight: 600; font-size: 0.9375rem; margin-bottom: 0.125rem;">`);
        push_element($$renderer2, "div", 78, 10);
        $$renderer2.push(`${escape_html(item.label)}</div>`);
        pop_element();
        $$renderer2.push(` <div style="font-size: 0.8125rem; color: var(--muted-fg);">`);
        push_element($$renderer2, "div", 81, 10);
        $$renderer2.push(`${escape_html(item.desc)}</div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(`</a>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</main>`);
      pop_element();
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
export {
  _page as default
};
