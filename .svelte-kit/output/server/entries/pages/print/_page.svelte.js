import { h as head, e as escape_html, F as FILENAME } from "../../../chunks/index.js";
import { p as push_element, a as pop_element } from "../../../chunks/dev.js";
import "../../../chunks/exports.js";
import "@sveltejs/kit/internal/server";
import "../../../chunks/root.js";
import "../../../chunks/resume.js";
import "../../../chunks/fig-icon.js";
import "../../../chunks/index2.js";
import "../../../chunks/registry.js";
_page[FILENAME] = "src/routes/print/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      head("10vhg08", $$renderer2, ($$renderer3) => {
        $$renderer3.title(($$renderer4) => {
          $$renderer4.push(`<title>Print resume · cv-maker</title>`);
        });
      });
      $$renderer2.push(`<main class="print-view svelte-10vhg08">`);
      push_element($$renderer2, "main", 57, 0);
      {
        $$renderer2.push(`<!--[-1--><header class="print-actions no-print svelte-10vhg08">`);
        push_element($$renderer2, "header", 73, 4);
        $$renderer2.push(`<h1>`);
        push_element($$renderer2, "h1", 74, 6);
        $$renderer2.push(`${escape_html("Preparing resume…")}</h1>`);
        pop_element();
        $$renderer2.push(` `);
        {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></header>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></main>`);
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
