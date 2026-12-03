import { a as ensure_array_like, b as attr, s as stringify, e as escape_html, F as FILENAME } from "../../../chunks/index.js";
import { p as push_element, a as pop_element } from "../../../chunks/dev.js";
import { T as TEMPLATES } from "../../../chunks/registry.js";
_page[FILENAME] = "src/routes/templates/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      $$renderer2.push(`<main style="max-width: 1120px; margin: 0 auto; padding: 2rem 1.25rem 4rem;">`);
      push_element($$renderer2, "main", 10, 0);
      $$renderer2.push(`<div style="margin-bottom: 1.5rem;">`);
      push_element($$renderer2, "div", 17, 2);
      $$renderer2.push(`<h1 style="margin: 0 0 0.25rem; color: var(--fg);">`);
      push_element($$renderer2, "h1", 18, 4);
      $$renderer2.push(`Templates</h1>`);
      pop_element();
      $$renderer2.push(` <p style="margin: 0; font-size: 0.875rem; color: var(--muted-fg);">`);
      push_element($$renderer2, "p", 19, 4);
      $$renderer2.push(`Choose a resume layout. Your content carries over when you switch, and every template exports identically to PDF.</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 1.25rem;">`);
      push_element($$renderer2, "div", 24, 2);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(TEMPLATES);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let item = each_array[$$index];
        $$renderer2.push(`<a${attr("href", `/?theme=${stringify(item.id)}`)}${attr("data-template-card", item.id)} style="display: flex; flex-direction: column; background: var(--panel-bg); border: 1px solid var(--border); border-radius: var(--radius-card); overflow: hidden; text-decoration: none; color: var(--fg); transition: border-color 150ms ease;">`);
        push_element($$renderer2, "a", 32, 6);
        $$renderer2.push(`<div style="background: var(--canvas-bg); padding: 1rem; display: flex; justify-content: center; border-bottom: 1px solid var(--border);">`);
        push_element($$renderer2, "div", 54, 8);
        $$renderer2.push(`<img${attr("src", item.thumbnail)}${attr("alt", `${stringify(item.name)} template preview`)} loading="lazy" style="display: block; width: 100%; max-width: 220px; aspect-ratio: 210 / 297; background: #fff; box-shadow: var(--shadow-paper);"/>`);
        push_element($$renderer2, "img", 63, 10);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <div style="padding: 0.875rem 1rem;">`);
        push_element($$renderer2, "div", 71, 8);
        $$renderer2.push(`<div style="font-weight: 600; font-size: 0.9375rem; margin-bottom: 0.125rem;">`);
        push_element($$renderer2, "div", 72, 10);
        $$renderer2.push(`${escape_html(item.name)}</div>`);
        pop_element();
        $$renderer2.push(` <div style="font-size: 0.8125rem; color: var(--muted-fg);">`);
        push_element($$renderer2, "div", 75, 10);
        $$renderer2.push(`${escape_html(item.description)}</div>`);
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
