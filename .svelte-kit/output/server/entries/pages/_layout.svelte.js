import { a as ensure_array_like, e as escape_html, b as attr, s as stringify, c as attr_class, d as derived, F as FILENAME, f as clsx, h as head } from "../../chunks/index.js";
import { p as push_element, a as pop_element } from "../../chunks/dev.js";
import { g as goto, p as page } from "../../chunks/index2.js";
import "../../chunks/exports.js";
import "@sveltejs/kit/internal/server";
import "../../chunks/root.js";
import { F as Fig_icon, u as ui, a as activeTemplate, s as session, d as demoState } from "../../chunks/fig-icon.js";
import { T as TEMPLATES } from "../../chunks/registry.js";
import { b as base } from "../../chunks/server.js";
const favicon = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='107'%20height='128'%20viewBox='0%200%20107%20128'%3e%3ctitle%3esvelte-logo%3c/title%3e%3cpath%20d='M94.157%2022.819c-10.4-14.885-30.94-19.297-45.792-9.835L22.282%2029.608A29.92%2029.92%200%200%200%208.764%2049.65a31.5%2031.5%200%200%200%203.108%2020.231%2030%2030%200%200%200-4.477%2011.183%2031.9%2031.9%200%200%200%205.448%2024.116c10.402%2014.887%2030.942%2019.297%2045.791%209.835l26.083-16.624A29.92%2029.92%200%200%200%2098.235%2078.35a31.53%2031.53%200%200%200-3.105-20.232%2030%2030%200%200%200%204.474-11.182%2031.88%2031.88%200%200%200-5.447-24.116'%20style='fill:%23ff3e00'/%3e%3cpath%20d='M45.817%20106.582a20.72%2020.72%200%200%201-22.237-8.243%2019.17%2019.17%200%200%201-3.277-14.503%2018%2018%200%200%201%20.624-2.435l.49-1.498%201.337.981a33.6%2033.6%200%200%200%2010.203%205.098l.97.294-.09.968a5.85%205.85%200%200%200%201.052%203.878%206.24%206.24%200%200%200%206.695%202.485%205.8%205.8%200%200%200%201.603-.704L69.27%2076.28a5.43%205.43%200%200%200%202.45-3.631%205.8%205.8%200%200%200-.987-4.371%206.24%206.24%200%200%200-6.698-2.487%205.7%205.7%200%200%200-1.6.704l-9.953%206.345a19%2019%200%200%201-5.296%202.326%2020.72%2020.72%200%200%201-22.237-8.243%2019.17%2019.17%200%200%201-3.277-14.502%2017.99%2017.99%200%200%201%208.13-12.052l26.081-16.623a19%2019%200%200%201%205.3-2.329%2020.72%2020.72%200%200%201%2022.237%208.243%2019.17%2019.17%200%200%201%203.277%2014.503%2018%2018%200%200%201-.624%202.435l-.49%201.498-1.337-.98a33.6%2033.6%200%200%200-10.203-5.1l-.97-.294.09-.968a5.86%205.86%200%200%200-1.052-3.878%206.24%206.24%200%200%200-6.696-2.485%205.8%205.8%200%200%200-1.602.704L37.73%2051.72a5.42%205.42%200%200%200-2.449%203.63%205.79%205.79%200%200%200%20.986%204.372%206.24%206.24%200%200%200%206.698%202.486%205.8%205.8%200%200%200%201.602-.704l9.952-6.342a19%2019%200%200%201%205.295-2.328%2020.72%2020.72%200%200%201%2022.237%208.242%2019.17%2019.17%200%200%201%203.277%2014.503%2018%2018%200%200%201-8.13%2012.053l-26.081%2016.622a19%2019%200%200%201-5.3%202.328'%20style='fill:%23fff'/%3e%3c/svg%3e";
Navbar[FILENAME] = "src/lib/ui/navbar.svelte";
function Navbar($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let demo = true;
      const handleTemplateChange = (e) => {
        const val = e.target.value;
        goto(`/?theme=${val}`, {});
      };
      const isHome = derived(() => page.url.pathname === "/");
      const currentTemplate = derived(() => activeTemplate().id);
      $$renderer2.push(`<nav class="topbar svelte-au3ll8" aria-label="Main">`);
      push_element($$renderer2, "nav", 57, 0);
      $$renderer2.push(`<div class="topbar-left svelte-au3ll8">`);
      push_element($$renderer2, "div", 59, 2);
      $$renderer2.push(`<a href="/" class="brand svelte-au3ll8" aria-label="cv-maker home">`);
      push_element($$renderer2, "a", 60, 4);
      $$renderer2.push(`<span class="brand-mark svelte-au3ll8">`);
      push_element($$renderer2, "span", 61, 6);
      Fig_icon($$renderer2, { name: "logo" });
      $$renderer2.push(`<!----></span>`);
      pop_element();
      $$renderer2.push(` <span class="brand-name svelte-au3ll8">`);
      push_element($$renderer2, "span", 62, 6);
      $$renderer2.push(`cv-maker</span>`);
      pop_element();
      $$renderer2.push(`</a>`);
      pop_element();
      $$renderer2.push(` `);
      if (isHome()) {
        $$renderer2.push(`<!--[0--><label class="chip select-chip svelte-au3ll8">`);
        push_element($$renderer2, "label", 66, 6);
        $$renderer2.push(`<span class="sr-only svelte-au3ll8">`);
        push_element($$renderer2, "span", 67, 8);
        $$renderer2.push(`Select resume template</span>`);
        pop_element();
        $$renderer2.push(` `);
        $$renderer2.select(
          {
            value: currentTemplate(),
            onchange: handleTemplateChange,
            class: ""
          },
          ($$renderer3) => {
            $$renderer3.push(`<!--[-->`);
            const each_array = ensure_array_like(TEMPLATES);
            for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
              let t = each_array[$$index];
              $$renderer3.option(
                { value: t.id, class: "" },
                ($$renderer4) => {
                  push_element($$renderer4, "option", 70, 12);
                  $$renderer4.push(`${escape_html(t.name)}`);
                  pop_element();
                },
                "svelte-au3ll8"
              );
            }
            $$renderer3.push(`<!--]-->`);
          },
          "svelte-au3ll8"
        );
        $$renderer2.push(` `);
        Fig_icon($$renderer2, { name: "caret-down", class: "select-caret" });
        $$renderer2.push(`<!----></label>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <a href="/templates" class="nav-link hide-on-mobile svelte-au3ll8"${attr("aria-current", isHome() ? void 0 : "page")}>`);
      push_element($$renderer2, "a", 77, 4);
      $$renderer2.push(`Gallery</a>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="topbar-center hide-on-mobile">`);
      push_element($$renderer2, "div", 81, 2);
      if (isHome()) {
        $$renderer2.push(`<!--[0--><div class="seg" role="group" aria-label="Layout">`);
        push_element($$renderer2, "div", 83, 6);
        $$renderer2.push(`<!--[-->`);
        const each_array_1 = ensure_array_like([
          { value: "split", icon: "split", label: "Split" },
          { value: "tab", icon: "tabbed", label: "Tabbed" }
        ]);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let m = each_array_1[$$index_1];
          $$renderer2.push(`<button type="button" class="seg-btn svelte-au3ll8"${attr("aria-label", `${stringify(m.label)} mode`)}${attr("aria-pressed", ui.mode === m.value)}>`);
          push_element($$renderer2, "button", 88, 10);
          Fig_icon($$renderer2, { name: m.icon });
          $$renderer2.push(`<!----> <span>`);
          push_element($$renderer2, "span", 96, 12);
          $$renderer2.push(`${escape_html(m.label)}</span>`);
          pop_element();
          $$renderer2.push(`</button>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <div class="topbar-right svelte-au3ll8">`);
      push_element($$renderer2, "div", 104, 2);
      if (isHome()) {
        $$renderer2.push(`<!--[0--><button type="button" class="chip hide-on-mobile svelte-au3ll8" title="Preview zoom: click to reset to 100%"${attr("aria-label", `Preview zoom ${stringify(ui.viewScale)}%. Reset to 100%`)}>`);
        push_element($$renderer2, "button", 106, 6);
        Fig_icon($$renderer2, { name: "zoom" });
        $$renderer2.push(`<!----> <span class="tabular svelte-au3ll8">`);
        push_element($$renderer2, "span", 114, 8);
        $$renderer2.push(`${escape_html(ui.viewScale)}%</span>`);
        pop_element();
        $$renderer2.push(`</button>`);
        pop_element();
        $$renderer2.push(` <button type="button" class="chip customize-trigger svelte-au3ll8"${attr("aria-expanded", session.drawer)} aria-controls="customize-panel" aria-label="Customize" title="Customize typography, spacing and page breaks">`);
        push_element($$renderer2, "button", 117, 6);
        Fig_icon($$renderer2, { name: "sliders" });
        $$renderer2.push(`<!----> <span class="customize-label svelte-au3ll8">`);
        push_element($$renderer2, "span", 127, 8);
        $$renderer2.push(`Customize</span>`);
        pop_element();
        $$renderer2.push(`</button>`);
        pop_element();
        $$renderer2.push(` <label for="demoswitch" class="chip chip-toggle hide-on-mobile svelte-au3ll8" title="Fill the editor with demo content">`);
        push_element($$renderer2, "label", 130, 6);
        $$renderer2.push(`<input type="checkbox" id="demoswitch"${attr("checked", demo, true)}/>`);
        push_element($$renderer2, "input", 131, 8);
        pop_element();
        $$renderer2.push(` <span class="chip-dot">`);
        push_element($$renderer2, "span", 132, 8);
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(` Demo</label>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <button type="button"${attr("aria-label", "Switch to dark mode")}${attr("title", "Switch to dark mode")} class="chip chip-icon hide-on-mobile svelte-au3ll8">`);
      push_element($$renderer2, "button", 137, 4);
      {
        $$renderer2.push(`<!--[-1--><i class="i-tabler:sun">`);
        push_element($$renderer2, "i", 147, 8);
        $$renderer2.push(`</i>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></button>`);
      pop_element();
      $$renderer2.push(` `);
      if (isHome()) {
        $$renderer2.push(`<!--[0--><button type="button" class="btn-solid export-trigger svelte-au3ll8" aria-label="Export PDF">`);
        push_element($$renderer2, "button", 152, 6);
        Fig_icon($$renderer2, { name: "download" });
        $$renderer2.push(`<!----> <span class="svelte-au3ll8">`);
        push_element($$renderer2, "span", 154, 8);
        $$renderer2.push(`Export PDF</span>`);
        pop_element();
        $$renderer2.push(`</button>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <details class="mobile-overflow svelte-au3ll8">`);
      push_element($$renderer2, "details", 158, 4);
      $$renderer2.push(`<summary class="chip chip-icon svelte-au3ll8" aria-label="More options" title="More options">`);
      push_element($$renderer2, "summary", 159, 6);
      $$renderer2.push(`<i class="i-tabler:dots" aria-hidden="true">`);
      push_element($$renderer2, "i", 159, 85);
      $$renderer2.push(`</i>`);
      pop_element();
      $$renderer2.push(`</summary>`);
      pop_element();
      $$renderer2.push(` <div class="mobile-menu svelte-au3ll8">`);
      push_element($$renderer2, "div", 160, 6);
      $$renderer2.push(`<a${attr("href", isHome() ? "/templates" : "/")} class="svelte-au3ll8">`);
      push_element($$renderer2, "a", 161, 8);
      $$renderer2.push(`<i class="i-tabler:layout-grid" aria-hidden="true">`);
      push_element($$renderer2, "i", 162, 10);
      $$renderer2.push(`</i>`);
      pop_element();
      $$renderer2.push(`${escape_html(isHome() ? "Template gallery" : "Resume editor")}</a>`);
      pop_element();
      $$renderer2.push(` `);
      if (isHome()) {
        $$renderer2.push(`<!--[0--><button type="button" class="svelte-au3ll8">`);
        push_element($$renderer2, "button", 165, 10);
        Fig_icon($$renderer2, { name: "zoom" });
        $$renderer2.push(`<!----> ${escape_html("Zoom preview to 100%")}</button>`);
        pop_element();
        $$renderer2.push(` <label class="svelte-au3ll8">`);
        push_element($$renderer2, "label", 169, 10);
        $$renderer2.push(`<i class="i-tabler:clipboard" aria-hidden="true">`);
        push_element($$renderer2, "i", 169, 17);
        $$renderer2.push(`</i>`);
        pop_element();
        $$renderer2.push(`<span class="svelte-au3ll8">`);
        push_element($$renderer2, "span", 169, 70);
        $$renderer2.push(`Demo content</span>`);
        pop_element();
        $$renderer2.push(` <input type="checkbox"${attr("checked", demo, true)}/>`);
        push_element($$renderer2, "input", 170, 12);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <button type="button" class="svelte-au3ll8">`);
      push_element($$renderer2, "button", 173, 8);
      $$renderer2.push(`<i${attr_class(clsx("i-tabler:moon"))} aria-hidden="true">`);
      push_element($$renderer2, "i", 174, 10);
      $$renderer2.push(`</i>`);
      pop_element();
      $$renderer2.push(` ${escape_html("Dark mode")}</button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</details>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</nav>`);
      pop_element();
      $$renderer2.push(` `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    },
    Navbar
  );
}
Navbar.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
_layout[FILENAME] = "src/routes/+layout.svelte";
function _layout($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { children } = $$props;
      const printing = derived(() => page.url.pathname === `${base}/print`);
      setTimeout(
        () => {
          if (!printing()) demoState.fill();
        },
        0
      );
      head("12qhfyh", $$renderer2, ($$renderer3) => {
        $$renderer3.push(`<link rel="icon"${attr("href", favicon)}/>`);
        push_element($$renderer3, "link", 22, 2);
        pop_element();
      });
      if (!printing()) {
        $$renderer2.push("<!--[0-->");
        Navbar($$renderer2);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      children($$renderer2);
      $$renderer2.push(`<!---->`);
    },
    _layout
  );
}
_layout.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
export {
  _layout as default
};
