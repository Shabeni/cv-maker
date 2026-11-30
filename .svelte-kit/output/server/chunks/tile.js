import { af as hash, F as FILENAME, e as escape_html, a as attr, b as ensure_array_like, ag as validate_dynamic_element_tag, ah as validate_void_dynamic_element, ai as element, d as derived } from "./index.js";
import { c as data, F as Fig_icon, r as resumeTitle, l as layout, j as icons } from "./layout.svelte.js";
import "clsx";
import { p as push_element, a as pop_element } from "./dev.js";
function html(value) {
  var html2 = String(value ?? "");
  var open = `<!--${hash(html2)}-->`;
  return open + html2 + "<!---->";
}
const textAreaFormat = (x) => x?.split("\n")?.map((l) => l?.slice(2));
const formatUrl = (url) => {
  if (url?.startsWith("https")) {
    return url?.replace("https://", "");
  }
  return url;
};
Empty_preview[FILENAME] = "src/lib/ui/empty-preview.svelte";
function Empty_preview($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      $$renderer2.push(`<div class="preview-empty">`);
      push_element($$renderer2, "div", 5, 0);
      $$renderer2.push(`<strong>`);
      push_element($$renderer2, "strong", 6, 2);
      $$renderer2.push(`All sections are hidden</strong>`);
      pop_element();
      $$renderer2.push(` <span>`);
      push_element($$renderer2, "span", 7, 2);
      $$renderer2.push(`Show a section with the eye icon in the editor, or bring them all back.</span>`);
      pop_element();
      $$renderer2.push(` <button type="button" class="no-print edit-chrome">`);
      push_element($$renderer2, "button", 8, 2);
      $$renderer2.push(`Show all sections</button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
    },
    Empty_preview
  );
}
Empty_preview.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
const paper = { pages: 1 };
Default[FILENAME] = "src/lib/templates/default.svelte";
function Default($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      const bullets = (desc) => (textAreaFormat(desc ?? "") ?? []).filter((line) => line?.trim());
      const footerName = derived(() => [data.details.name, "CV"].filter(Boolean).join(" • "));
      const filled = (items) => items.filter((i) => i.trim());
      const shown = derived(() => layout.sections.filter((s) => !s.hidden && !(s.type === "projects" && data.projects.length === 0) && !(s.type === "list" && filled(s.items).length === 0)));
      const allHidden = derived(() => layout.sections.every((s) => s.hidden));
      $$renderer2.push(`<div class="cv svelte-1axzal8">`);
      push_element($$renderer2, "div", 28, 0);
      $$renderer2.push(`<header class="cv-header svelte-1axzal8">`);
      push_element($$renderer2, "header", 30, 2);
      $$renderer2.push(`<div class="cv-titlebar svelte-1axzal8">`);
      push_element($$renderer2, "div", 31, 4);
      $$renderer2.push(`<h1 class="cv-name svelte-1axzal8">`);
      push_element($$renderer2, "h1", 32, 6);
      $$renderer2.push(`${escape_html(data.details.name)}</h1>`);
      pop_element();
      $$renderer2.push(` <span class="cv-kicker svelte-1axzal8">`);
      push_element($$renderer2, "span", 33, 6);
      $$renderer2.push(`Curriculum Vitae</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.details.role) {
        $$renderer2.push(`<!--[0--><p class="cv-role svelte-1axzal8">`);
        push_element($$renderer2, "p", 37, 6);
        $$renderer2.push(`${escape_html(data.details.role)}</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <ul class="cv-contact svelte-1axzal8">`);
      push_element($$renderer2, "ul", 40, 4);
      if (data.details.phone) {
        $$renderer2.push(`<!--[0--><li class="svelte-1axzal8">`);
        push_element($$renderer2, "li", 42, 8);
        Fig_icon($$renderer2, { name: "phone" });
        $$renderer2.push(`<!---->${escape_html(data.details.phone)}</li>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (data.details.email) {
        $$renderer2.push(`<!--[0--><li class="svelte-1axzal8">`);
        push_element($$renderer2, "li", 45, 8);
        Fig_icon($$renderer2, { name: "mail" });
        $$renderer2.push(`<!---->${escape_html(data.details.email)}</li>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (data.details.location) {
        $$renderer2.push(`<!--[0--><li class="svelte-1axzal8">`);
        push_element($$renderer2, "li", 48, 8);
        Fig_icon($$renderer2, { name: "pin" });
        $$renderer2.push(`<!---->${escape_html(data.details.location)}</li>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (data.details.github) {
        $$renderer2.push(`<!--[0--><li class="svelte-1axzal8">`);
        push_element($$renderer2, "li", 51, 8);
        $$renderer2.push(`<a${attr("href", `https://github.com/${data.details.github}`)} target="_blank" class="svelte-1axzal8">`);
        push_element($$renderer2, "a", 52, 10);
        Fig_icon($$renderer2, { name: "card" });
        $$renderer2.push(`<!---->@${escape_html(data.details.github)}</a>`);
        pop_element();
        $$renderer2.push(`</li>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (data.details.website) {
        $$renderer2.push(`<!--[0--><li class="svelte-1axzal8">`);
        push_element($$renderer2, "li", 58, 8);
        $$renderer2.push(`<a${attr("href", data.details.website)} target="_blank" class="svelte-1axzal8">`);
        push_element($$renderer2, "a", 59, 10);
        Fig_icon($$renderer2, { name: "globe" });
        $$renderer2.push(`<!---->${escape_html(formatUrl(data.details.website))}</a>`);
        pop_element();
        $$renderer2.push(`</li>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></ul>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` <div class="cv-sections svelte-1axzal8">`);
      push_element($$renderer2, "div", 68, 2);
      if (allHidden()) {
        $$renderer2.push("<!--[0-->");
        Empty_preview($$renderer2);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <!--[-->`);
      const each_array = ensure_array_like(shown());
      for (let $$index_6 = 0, $$length = each_array.length; $$index_6 < $$length; $$index_6++) {
        let sec = each_array[$$index_6];
        const title = resumeTitle(sec, "default");
        $$renderer2.push(`<section class="cv-section svelte-1axzal8"${attr("data-section", sec.id)}${attr("data-section-title", title)}${attr("data-page-break", sec.pageBreak ? "true" : void 0)}>`);
        push_element($$renderer2, "section", 75, 6);
        $$renderer2.push(`<h2 class="cv-h svelte-1axzal8">`);
        push_element($$renderer2, "h2", 83, 8);
        $$renderer2.push(`<span>`);
        push_element($$renderer2, "span", 84, 10);
        $$renderer2.push(`${escape_html(title)}</span>`);
        pop_element();
        $$renderer2.push(` `);
        if (sec.type === "summary") {
          $$renderer2.push(`<!--[0--><small class="svelte-1axzal8">`);
          push_element($$renderer2, "small", 85, 38);
          $$renderer2.push(`Profile overview</small>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (sec.type === "experience") {
          $$renderer2.push(`<!--[0--><small class="svelte-1axzal8">`);
          push_element($$renderer2, "small", 86, 41);
          $$renderer2.push(`Timeline</small>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></h2>`);
        pop_element();
        $$renderer2.push(` `);
        if (sec.type === "summary") {
          $$renderer2.push(`<!--[0--><p class="cv-summary svelte-1axzal8">`);
          push_element($$renderer2, "p", 90, 10);
          $$renderer2.push(`${escape_html(data.details.about)}</p>`);
          pop_element();
        } else if (sec.type === "experience") {
          $$renderer2.push(`<!--[1--><div class="cv-body svelte-1axzal8">`);
          push_element($$renderer2, "div", 92, 10);
          $$renderer2.push(`<!--[-->`);
          const each_array_1 = ensure_array_like(data.workExp);
          for (let i = 0, $$length2 = each_array_1.length; i < $$length2; i++) {
            let work = each_array_1[i];
            $$renderer2.push(`<div class="cv-entry svelte-1axzal8">`);
            push_element($$renderer2, "div", 94, 14);
            $$renderer2.push(`<div class="cv-line svelte-1axzal8">`);
            push_element($$renderer2, "div", 99, 16);
            $$renderer2.push(`<p class="cv-line-main svelte-1axzal8">`);
            push_element($$renderer2, "p", 100, 18);
            if (work.title) {
              $$renderer2.push(`<!--[0--><strong class="svelte-1axzal8">`);
              push_element($$renderer2, "strong", 101, 36);
              $$renderer2.push(`${escape_html(work.title)}</strong>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            if (work.title && work.company) {
              $$renderer2.push(`<!--[0--><span class="cv-dash svelte-1axzal8">`);
              push_element($$renderer2, "span", 102, 52);
              $$renderer2.push(`—</span>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            if (work.company) {
              $$renderer2.push(`<!--[0--><span class="cv-sub svelte-1axzal8">`);
              push_element($$renderer2, "span", 103, 38);
              $$renderer2.push(`${escape_html(work.company)}</span>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--></p>`);
            pop_element();
            $$renderer2.push(` <span class="cv-date svelte-1axzal8">`);
            push_element($$renderer2, "span", 105, 18);
            $$renderer2.push(`${escape_html(work.date)}</span>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(` <ul class="cv-bullets svelte-1axzal8">`);
            push_element($$renderer2, "ul", 107, 16);
            $$renderer2.push(`<!--[-->`);
            const each_array_2 = ensure_array_like(bullets(work.desc));
            for (let j = 0, $$length3 = each_array_2.length; j < $$length3; j++) {
              let line = each_array_2[j];
              $$renderer2.push(`<li>`);
              push_element($$renderer2, "li", 109, 20);
              $$renderer2.push(`${escape_html(line)}.</li>`);
              pop_element();
            }
            $$renderer2.push(`<!--]--></ul>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
        } else if (sec.type === "education") {
          $$renderer2.push(`<!--[2--><div class="cv-body svelte-1axzal8">`);
          push_element($$renderer2, "div", 116, 10);
          $$renderer2.push(`<!--[-->`);
          const each_array_3 = ensure_array_like(data.education);
          for (let i = 0, $$length2 = each_array_3.length; i < $$length2; i++) {
            let edu = each_array_3[i];
            $$renderer2.push(`<div class="cv-line svelte-1axzal8">`);
            push_element($$renderer2, "div", 118, 14);
            $$renderer2.push(`<p class="cv-line-main svelte-1axzal8">`);
            push_element($$renderer2, "p", 123, 16);
            if (edu.institution) {
              $$renderer2.push(`<!--[0--><strong class="svelte-1axzal8">`);
              push_element($$renderer2, "strong", 124, 39);
              $$renderer2.push(`${escape_html(edu.institution)}</strong>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            if (edu.institution && edu.qualification) {
              $$renderer2.push(`<!--[0--><span class="cv-dash svelte-1axzal8">`);
              push_element($$renderer2, "span", 125, 60);
              $$renderer2.push(`•</span>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            if (edu.qualification) {
              $$renderer2.push(`<!--[0--><span class="cv-sub svelte-1axzal8">`);
              push_element($$renderer2, "span", 126, 41);
              $$renderer2.push(`${escape_html(edu.qualification)}</span>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--></p>`);
            pop_element();
            $$renderer2.push(` <span class="cv-date svelte-1axzal8">`);
            push_element($$renderer2, "span", 128, 16);
            $$renderer2.push(`${escape_html(edu.date)}</span>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
        } else if (sec.type === "skills") {
          $$renderer2.push(`<!--[3--><ul class="cv-skills svelte-1axzal8">`);
          push_element($$renderer2, "ul", 133, 10);
          $$renderer2.push(`<!--[-->`);
          const each_array_4 = ensure_array_like(data.skills);
          for (let i = 0, $$length2 = each_array_4.length; i < $$length2; i++) {
            let skill = each_array_4[i];
            $$renderer2.push(`<li class="cv-skill svelte-1axzal8">`);
            push_element($$renderer2, "li", 135, 14);
            if (skill.icon) {
              $$renderer2.push(`<!--[0--><span class="cv-skill-icon svelte-1axzal8">`);
              push_element($$renderer2, "span", 137, 18);
              $$renderer2.push(`${html(skill.icon)}</span>`);
              pop_element();
            } else {
              $$renderer2.push(`<!--[-1--><span class="cv-skill-dot svelte-1axzal8">`);
              push_element($$renderer2, "span", 139, 18);
              $$renderer2.push(`</span>`);
              pop_element();
            }
            $$renderer2.push(`<!--]--> ${escape_html(skill.name)}</li>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></ul>`);
          pop_element();
        } else if (sec.type === "projects") {
          $$renderer2.push(`<!--[4--><div class="cv-projects svelte-1axzal8">`);
          push_element($$renderer2, "div", 146, 10);
          $$renderer2.push(`<!--[-->`);
          const each_array_5 = ensure_array_like(data.projects);
          for (let i = 0, $$length2 = each_array_5.length; i < $$length2; i++) {
            let project = each_array_5[i];
            const $$tag = project.link ? "a" : "div";
            validate_dynamic_element_tag(() => $$tag);
            validate_void_dynamic_element(() => $$tag);
            push_element($$renderer2, $$tag, 148, 14);
            element(
              $$renderer2,
              $$tag,
              () => {
                $$renderer2.push(` class="cv-project svelte-1axzal8"${attr("href", project.link || void 0)}${attr("target", project.link ? "_blank" : void 0)}`);
              },
              () => {
                $$renderer2.push(`<span class="cv-project-title svelte-1axzal8">`);
                push_element($$renderer2, "span", 155, 16);
                $$renderer2.push(`${escape_html(project.name)} `);
                if (project.link) {
                  $$renderer2.push("<!--[0-->");
                  Fig_icon($$renderer2, { name: "arrow-up-right" });
                } else {
                  $$renderer2.push("<!--[-1-->");
                }
                $$renderer2.push(`<!--]--></span>`);
                pop_element();
                $$renderer2.push(` <span class="cv-project-desc svelte-1axzal8">`);
                push_element($$renderer2, "span", 159, 16);
                $$renderer2.push(`${escape_html(project.desc)}</span>`);
                pop_element();
              }
            );
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
        } else {
          $$renderer2.push(`<!--[-1--><ul class="cv-bullets cv-list svelte-1axzal8">`);
          push_element($$renderer2, "ul", 164, 10);
          $$renderer2.push(`<!--[-->`);
          const each_array_6 = ensure_array_like(filled(sec.items));
          for (let j = 0, $$length2 = each_array_6.length; j < $$length2; j++) {
            let item = each_array_6[j];
            $$renderer2.push(`<li class="svelte-1axzal8">`);
            push_element($$renderer2, "li", 166, 14);
            $$renderer2.push(`${escape_html(item)}</li>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></ul>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></section>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <footer class="cv-footer svelte-1axzal8">`);
      push_element($$renderer2, "footer", 174, 2);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 175, 4);
      $$renderer2.push(`${escape_html(footerName())}</span>`);
      pop_element();
      $$renderer2.push(` <span>`);
      push_element($$renderer2, "span", 176, 4);
      $$renderer2.push(`A4 • ${escape_html(paper.pages)} ${escape_html("page")}</span>`);
      pop_element();
      $$renderer2.push(`</footer>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
    },
    Default
  );
}
Default.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Minimal[FILENAME] = "src/lib/templates/minimal.svelte";
function Minimal($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      const filled = (items) => items.filter((i) => i.trim());
      const shown = derived(() => layout.sections.filter((s) => !s.hidden && !(s.type === "projects" && data.projects.length === 0) && !(s.type === "list" && filled(s.items).length === 0)));
      const allHidden = derived(() => layout.sections.every((s) => s.hidden));
      $$renderer2.push(`<div class="min svelte-kh1mbi" style="zoom: var(--fs, 1);">`);
      push_element($$renderer2, "div", 19, 0);
      $$renderer2.push(`<h1 class="text-4xl">`);
      push_element($$renderer2, "h1", 20, 2);
      $$renderer2.push(`${escape_html(data.details.name)}</h1>`);
      pop_element();
      $$renderer2.push(` <div class="frow mt--1">`);
      push_element($$renderer2, "div", 22, 2);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 23, 4);
      $$renderer2.push(`${escape_html(data.details.email)}</span>`);
      pop_element();
      $$renderer2.push(`| <span>`);
      push_element($$renderer2, "span", 24, 4);
      $$renderer2.push(`${escape_html(data.details.phone)}</span>`);
      pop_element();
      $$renderer2.push(`| <a${attr("href", data.details.website)} target="_blank">`);
      push_element($$renderer2, "a", 25, 4);
      $$renderer2.push(`${escape_html(formatUrl(data.details.website))}</a>`);
      pop_element();
      $$renderer2.push(` <a${attr("href", `https://github.com/${data.details.github}`)} target="_blank">`);
      push_element($$renderer2, "a", 29, 4);
      $$renderer2.push(`Github: @${escape_html(data.details.github)}</a>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (allHidden()) {
        $$renderer2.push("<!--[0-->");
        Empty_preview($$renderer2);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <!--[-->`);
      const each_array = ensure_array_like(shown());
      for (let $$index_5 = 0, $$length = each_array.length; $$index_5 < $$length; $$index_5++) {
        let sec = each_array[$$index_5];
        const title = resumeTitle(sec, "minimal");
        $$renderer2.push(`<section class="min-section svelte-kh1mbi"${attr("data-section", sec.id)}${attr("data-section-title", title)}${attr("data-page-break", sec.pageBreak ? "true" : void 0)}>`);
        push_element($$renderer2, "section", 40, 4);
        $$renderer2.push(`<h2>`);
        push_element($$renderer2, "h2", 48, 6);
        $$renderer2.push(`${escape_html(title)}</h2>`);
        pop_element();
        $$renderer2.push(` <hr class="brd-fg mt--2"/>`);
        push_element($$renderer2, "hr", 49, 6);
        pop_element();
        $$renderer2.push(` `);
        if (sec.type === "summary") {
          $$renderer2.push(`<!--[0--><p>`);
          push_element($$renderer2, "p", 52, 8);
          $$renderer2.push(`${escape_html(data.details.about)}</p>`);
          pop_element();
        } else if (sec.type === "experience") {
          $$renderer2.push(`<!--[1--><div class="min-body svelte-kh1mbi">`);
          push_element($$renderer2, "div", 54, 8);
          $$renderer2.push(`<!--[-->`);
          const each_array_1 = ensure_array_like(data.workExp);
          for (let i = 0, $$length2 = each_array_1.length; i < $$length2; i++) {
            let work = each_array_1[i];
            $$renderer2.push(`<div>`);
            push_element($$renderer2, "div", 56, 12);
            $$renderer2.push(`<div class="frow justify-between">`);
            push_element($$renderer2, "div", 60, 14);
            $$renderer2.push(`<h3 class="text-xl font-semibold">`);
            push_element($$renderer2, "h3", 61, 16);
            $$renderer2.push(`${escape_html(work.title)}</h3>`);
            pop_element();
            $$renderer2.push(` <span>`);
            push_element($$renderer2, "span", 62, 16);
            $$renderer2.push(`${escape_html(work.date)}</span>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(` <p class="text-lg">`);
            push_element($$renderer2, "p", 64, 14);
            $$renderer2.push(`${escape_html(work.company)}</p>`);
            pop_element();
            $$renderer2.push(` <ul class="list-disc ml5 min-bullets svelte-kh1mbi">`);
            push_element($$renderer2, "ul", 66, 14);
            $$renderer2.push(`<!--[-->`);
            const each_array_2 = ensure_array_like(textAreaFormat(work.desc ?? ""));
            for (let j = 0, $$length3 = each_array_2.length; j < $$length3; j++) {
              let line = each_array_2[j];
              $$renderer2.push(`<li>`);
              push_element($$renderer2, "li", 68, 18);
              $$renderer2.push(`${escape_html(line)}</li>`);
              pop_element();
            }
            $$renderer2.push(`<!--]--></ul>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
        } else if (sec.type === "education") {
          $$renderer2.push(`<!--[2--><div class="min-body svelte-kh1mbi">`);
          push_element($$renderer2, "div", 75, 8);
          $$renderer2.push(`<!--[-->`);
          const each_array_3 = ensure_array_like(data.education);
          for (let i = 0, $$length2 = each_array_3.length; i < $$length2; i++) {
            let edu = each_array_3[i];
            $$renderer2.push(`<div class="education-entry svelte-kh1mbi">`);
            push_element($$renderer2, "div", 77, 12);
            $$renderer2.push(`<div>`);
            push_element($$renderer2, "div", 82, 14);
            if (edu.institution) {
              $$renderer2.push(`<!--[0--><h3 class="text-xl font-semibold">`);
              push_element($$renderer2, "h3", 84, 18);
              $$renderer2.push(`${escape_html(edu.institution)}</h3>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            if (edu.qualification) {
              $$renderer2.push(`<!--[0--><p class="text-lg">`);
              push_element($$renderer2, "p", 87, 18);
              $$renderer2.push(`${escape_html(edu.qualification)}</p>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--></div>`);
            pop_element();
            $$renderer2.push(` <span class="education-date svelte-kh1mbi">`);
            push_element($$renderer2, "span", 90, 14);
            $$renderer2.push(`${escape_html(edu.date)}</span>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
        } else if (sec.type === "skills") {
          $$renderer2.push(`<!--[3--><p>`);
          push_element($$renderer2, "p", 95, 8);
          $$renderer2.push(`${escape_html(data.skills.map((s) => s.name).join(", "))}</p>`);
          pop_element();
        } else if (sec.type === "projects") {
          $$renderer2.push(`<!--[4--><div class="min-body svelte-kh1mbi">`);
          push_element($$renderer2, "div", 97, 8);
          $$renderer2.push(`<!--[-->`);
          const each_array_4 = ensure_array_like(data.projects);
          for (let i = 0, $$length2 = each_array_4.length; i < $$length2; i++) {
            let x = each_array_4[i];
            $$renderer2.push(`<div>`);
            push_element($$renderer2, "div", 99, 12);
            $$renderer2.push(`<h4 class="frow">`);
            push_element($$renderer2, "h4", 103, 14);
            $$renderer2.push(`${escape_html(x.name)} <a class="ml-auto"${attr("href", x.link)} target="_blank">`);
            push_element($$renderer2, "a", 104, 25);
            $$renderer2.push(`Link</a>`);
            pop_element();
            $$renderer2.push(`</h4>`);
            pop_element();
            $$renderer2.push(` <p>`);
            push_element($$renderer2, "p", 106, 14);
            $$renderer2.push(`${escape_html(x.desc)}</p>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
        } else {
          $$renderer2.push(`<!--[-1--><ul class="list-disc ml5 min-bullets svelte-kh1mbi">`);
          push_element($$renderer2, "ul", 111, 8);
          $$renderer2.push(`<!--[-->`);
          const each_array_5 = ensure_array_like(filled(sec.items));
          for (let j = 0, $$length2 = each_array_5.length; j < $$length2; j++) {
            let item = each_array_5[j];
            $$renderer2.push(`<li>`);
            push_element($$renderer2, "li", 113, 12);
            $$renderer2.push(`${escape_html(item)}</li>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></ul>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></section>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
    },
    Minimal
  );
}
Minimal.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Tile[FILENAME] = "src/lib/templates/tile.svelte";
function Tile($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      const extra = derived(() => layout.sections.filter((s) => s.type === "list" && !s.hidden && s.items.some((i) => i.trim())));
      $$renderer2.push(`<div class="tile svelte-1sx7e5z" style="zoom: var(--fs, 1);">`);
      push_element($$renderer2, "div", 13, 0);
      $$renderer2.push(`<div class="text-center border-y border-fg py-6 -mt-3">`);
      push_element($$renderer2, "div", 15, 0);
      $$renderer2.push(`<h1 class="text-4xl tracking-wide">`);
      push_element($$renderer2, "h1", 16, 2);
      $$renderer2.push(`${escape_html(data.details.name)}</h1>`);
      pop_element();
      $$renderer2.push(` <p class="uppercase tracking-widest mt2">`);
      push_element($$renderer2, "p", 17, 2);
      $$renderer2.push(`${escape_html(data.details.role)}</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="mt--3 [&amp;>section]:p3 [&amp;>section]:pb5 [&amp;>section]:pl0 grid grid-cols-[.3fr_1fr] rid-rows-4">`);
      push_element($$renderer2, "div", 22, 0);
      $$renderer2.push(`<section class="grid gap1 border-b border-r border-fg">`);
      push_element($$renderer2, "section", 25, 2);
      $$renderer2.push(`<h3 class="uppercase font-bold">`);
      push_element($$renderer2, "h3", 26, 4);
      $$renderer2.push(`Contact</h3>`);
      pop_element();
      $$renderer2.push(` <span class="frow">`);
      push_element($$renderer2, "span", 28, 4);
      $$renderer2.push(`${html(icons.phone)} ${escape_html(data.details.phone)}</span>`);
      pop_element();
      $$renderer2.push(` <span class="frow">`);
      push_element($$renderer2, "span", 29, 4);
      $$renderer2.push(`${html(icons.mail)} ${escape_html(data.details.email)}</span>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.details.website) {
        $$renderer2.push(`<!--[0--><a class="frow"${attr("href", data.details.website)} target="_blank">`);
        push_element($$renderer2, "a", 32, 6);
        $$renderer2.push(`${html(icons.globe)} ${escape_html(formatUrl(data.details.website))}</a>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <a class="frow"${attr("href", `https://github.com/${data.details.github}`)} target="_blank">`);
      push_element($$renderer2, "a", 37, 4);
      $$renderer2.push(`${html(icons.github)} @${escape_html(data.details.github)}</a>`);
      pop_element();
      $$renderer2.push(`</section>`);
      pop_element();
      $$renderer2.push(` <section class="border-b border-fg !pl5">`);
      push_element($$renderer2, "section", 45, 2);
      $$renderer2.push(`<h3 class="uppercase font-bold">`);
      push_element($$renderer2, "h3", 46, 4);
      $$renderer2.push(`Summary</h3>`);
      pop_element();
      $$renderer2.push(` <p class="mt-2 text-sm">`);
      push_element($$renderer2, "p", 47, 4);
      $$renderer2.push(`${escape_html(data.details.about)}</p>`);
      pop_element();
      $$renderer2.push(`</section>`);
      pop_element();
      $$renderer2.push(` <section class="grid gap1 border-b border-r border-fg">`);
      push_element($$renderer2, "section", 50, 2);
      $$renderer2.push(`<h3 class="uppercase font-bold">`);
      push_element($$renderer2, "h3", 51, 4);
      $$renderer2.push(`Education</h3>`);
      pop_element();
      $$renderer2.push(` <div class="space-y-4">`);
      push_element($$renderer2, "div", 53, 4);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(data.education);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let edu = each_array[$$index];
        $$renderer2.push(`<div>`);
        push_element($$renderer2, "div", 55, 8);
        $$renderer2.push(`<p class="font-semibold">`);
        push_element($$renderer2, "p", 56, 10);
        $$renderer2.push(`${escape_html(edu.institution)}</p>`);
        pop_element();
        $$renderer2.push(` <p class="text-sm">`);
        push_element($$renderer2, "p", 57, 10);
        $$renderer2.push(`${escape_html(edu.qualification)}</p>`);
        pop_element();
        $$renderer2.push(` <p class="text-xs text-muted-fg">`);
        push_element($$renderer2, "p", 58, 10);
        $$renderer2.push(`${escape_html(edu.date)}</p>`);
        pop_element();
        $$renderer2.push(` `);
        if (edu.gpa) {
          $$renderer2.push(`<!--[0--><p class="text-xs">`);
          push_element($$renderer2, "p", 60, 12);
          $$renderer2.push(`GPA: ${escape_html(edu.gpa)}</p>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</section>`);
      pop_element();
      $$renderer2.push(` <section class="row-span-2 !pl5 flex flex-col gap3">`);
      push_element($$renderer2, "section", 67, 2);
      $$renderer2.push(`<h3 class="uppercase font-bold -mb-2">`);
      push_element($$renderer2, "h3", 68, 4);
      $$renderer2.push(`Work Experience</h3>`);
      pop_element();
      $$renderer2.push(` <!--[-->`);
      const each_array_1 = ensure_array_like(data.workExp);
      for (let $$index_2 = 0, $$length = each_array_1.length; $$index_2 < $$length; $$index_2++) {
        let work = each_array_1[$$index_2];
        $$renderer2.push(`<div>`);
        push_element($$renderer2, "div", 70, 6);
        $$renderer2.push(`<div class="flex justify-between">`);
        push_element($$renderer2, "div", 71, 8);
        $$renderer2.push(`<span class="font-semibold text-lg">`);
        push_element($$renderer2, "span", 72, 10);
        $$renderer2.push(`${escape_html(work.title)}</span>`);
        pop_element();
        $$renderer2.push(` <span class="text-sm text-muted-fg">`);
        push_element($$renderer2, "span", 73, 10);
        $$renderer2.push(`${escape_html(work.date)}</span>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <p class="mb2">`);
        push_element($$renderer2, "p", 75, 8);
        $$renderer2.push(`${escape_html(work.company)}</p>`);
        pop_element();
        $$renderer2.push(` <ul class="list-disc ml-5 text-sm space-y-1">`);
        push_element($$renderer2, "ul", 76, 8);
        $$renderer2.push(`<!--[-->`);
        const each_array_2 = ensure_array_like(textAreaFormat(work.desc));
        for (let $$index_1 = 0, $$length2 = each_array_2.length; $$index_1 < $$length2; $$index_1++) {
          let line = each_array_2[$$index_1];
          $$renderer2.push(`<li>`);
          push_element($$renderer2, "li", 78, 12);
          $$renderer2.push(`${escape_html(line)}</li>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></ul>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></section>`);
      pop_element();
      $$renderer2.push(` <section class="flex flex-col gap3 border-r border-fg">`);
      push_element($$renderer2, "section", 85, 2);
      $$renderer2.push(`<h3 class="uppercase font-bold">`);
      push_element($$renderer2, "h3", 86, 4);
      $$renderer2.push(`Skills</h3>`);
      pop_element();
      $$renderer2.push(` <ul class="frow flex-wrap">`);
      push_element($$renderer2, "ul", 88, 4);
      $$renderer2.push(`<!--[-->`);
      const each_array_3 = ensure_array_like(data.skills);
      for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
        let x = each_array_3[$$index_3];
        $$renderer2.push(`<span class="badge-outline brd-fg">`);
        push_element($$renderer2, "span", 90, 8);
        $$renderer2.push(`${escape_html(x.name)}</span>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></ul>`);
      pop_element();
      $$renderer2.push(`</section>`);
      pop_element();
      $$renderer2.push(` <hr class="border-fg col-span-full"/>`);
      push_element($$renderer2, "hr", 95, 2);
      pop_element();
      $$renderer2.push(` `);
      if (data.projects.length > 0) {
        $$renderer2.push(`<!--[0--><section class="col-span-full pl5">`);
        push_element($$renderer2, "section", 99, 4);
        $$renderer2.push(`<h3 class="uppercase font-bold mb3">`);
        push_element($$renderer2, "h3", 100, 6);
        $$renderer2.push(`Projects</h3>`);
        pop_element();
        $$renderer2.push(` <!--[-->`);
        const each_array_4 = ensure_array_like(data.projects);
        for (let $$index_4 = 0, $$length = each_array_4.length; $$index_4 < $$length; $$index_4++) {
          let x = each_array_4[$$index_4];
          $$renderer2.push(`<div class="brd-fg p3 flex-col flex gap1">`);
          push_element($$renderer2, "div", 102, 8);
          $$renderer2.push(`<div class="flex justify-between items-center">`);
          push_element($$renderer2, "div", 103, 10);
          $$renderer2.push(`<p class="font-semibold">`);
          push_element($$renderer2, "p", 104, 12);
          $$renderer2.push(`${escape_html(x.name)}</p>`);
          pop_element();
          $$renderer2.push(` <a${attr("href", x.link)} target="_blank">`);
          push_element($$renderer2, "a", 105, 12);
          $$renderer2.push(`Link</a>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(` <p class="text-sm">`);
          push_element($$renderer2, "p", 107, 10);
          $$renderer2.push(`${escape_html(x.desc)}</p>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></section>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <!--[-->`);
      const each_array_5 = ensure_array_like(extra());
      for (let $$index_6 = 0, $$length = each_array_5.length; $$index_6 < $$length; $$index_6++) {
        let sec = each_array_5[$$index_6];
        $$renderer2.push(`<section class="pl5"${attr("data-page-break", sec.pageBreak ? "true" : void 0)}>`);
        push_element($$renderer2, "section", 115, 4);
        $$renderer2.push(`<h3 class="uppercase font-bold mb3">`);
        push_element($$renderer2, "h3", 116, 6);
        $$renderer2.push(`${escape_html(sec.title ?? sec.defaultTitle)}</h3>`);
        pop_element();
        $$renderer2.push(` <ul class="list-disc ml-5 text-sm tile-bullets svelte-1sx7e5z">`);
        push_element($$renderer2, "ul", 117, 6);
        $$renderer2.push(`<!--[-->`);
        const each_array_6 = ensure_array_like(sec.items.filter((i) => i.trim()));
        for (let $$index_5 = 0, $$length2 = each_array_6.length; $$index_5 < $$length2; $$index_5++) {
          let item = each_array_6[$$index_5];
          $$renderer2.push(`<li>`);
          push_element($$renderer2, "li", 119, 10);
          $$renderer2.push(`${escape_html(item)}</li>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></ul>`);
        pop_element();
        $$renderer2.push(`</section>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
    },
    Tile
  );
}
Tile.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
export {
  Default as D,
  Minimal as M,
  Tile as T,
  html as h,
  paper as p
};
