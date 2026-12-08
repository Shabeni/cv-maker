import { j as hash, F as FILENAME, e as escape_html, a as ensure_array_like, b as attr, k as element, d as derived, c as attr_class, i as attr_style, s as stringify } from "./index.js";
import { j as data, t as normalizeContact, h as isStructuredLanguages, v as cardId, F as Fig_icon, w as resumeTitle, l as layout, x as icons, y as keyOf, r as renderTypeOf, z as photo, k as sectionsFor, a as activeTemplate } from "./fig-icon.js";
import "clsx";
import { p as push_element, a as pop_element, v as validate_snippet_args } from "./dev.js";
import { v as validate_dynamic_element_tag, a as validate_void_dynamic_element, p as prevent_snippet_stringification } from "./root.js";
import { r as resolveRegion } from "./registry.js";
function html(value) {
  var html2 = String(value ?? "");
  var open = `<!--${hash(html2)}-->`;
  return open + html2 + "<!---->";
}
const textAreaFormat = (x) => x?.split("\n").map((l) => l.slice(2)) ?? [];
const formatUrl = (url2) => {
  if (url2?.startsWith("https")) {
    return url2?.replace("https://", "");
  }
  return url2;
};
const contactEntries = () => {
  if (!Array.isArray(data.contact)) data.contact = normalizeContact(void 0);
  return data.contact;
};
const contactValue = (e) => ((e.kind === "custom" ? e.value : data.details[e.kind]) ?? "").trim();
const visibleContact = (only) => contactEntries().filter((e) => !e.hidden && contactValue(e) && (!only || e.kind === "custom" || only.includes(e.kind))).map((e) => ({
  id: e.id,
  kind: e.kind,
  label: (e.label ?? "").trim(),
  value: contactValue(e)
}));
const removeContact = (id) => {
  const list = contactEntries();
  const i = list.findIndex((e2) => e2.id === id);
  if (i < 0) return;
  const [e] = list.splice(i, 1);
  if (e.kind !== "custom") data.details[e.kind] = null;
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
const url = (u) => /^https?:\/\//i.test(u) ? u : `https://${u}`;
function contactItems() {
  return visibleContact().map((c) => {
    const v = c.value;
    const blockId = `contact:${c.id}`;
    switch (c.kind) {
      case "website":
        return { blockId, text: formatUrl(v), href: url(v) };
      case "email":
        return { blockId, text: v, href: `mailto:${v}` };
      case "phone":
        return { blockId, text: v, href: `tel:${v.replace(/\s+/g, "")}` };
      case "github":
        return { blockId, text: `@${v}`, href: `https://github.com/${v}` };
      case "linkedin":
        return { blockId, text: formatUrl(v), href: url(v) };
      case "custom": {
        const text = c.label ? `${c.label}: ${v}` : v;
        return /^https?:\/\//i.test(v) ? { blockId, text, href: v } : { blockId, text };
      }
      default:
        return { blockId, text: v };
    }
  });
}
function itemsOf(sec) {
  if (sec.type === "contact") return contactItems();
  if (sec.type === "skills") {
    return data.skills.map((s, i) => ({ blockId: `skill:${cardId(s, i)}`, text: s.name ?? "" })).filter((item) => item.text.trim());
  }
  if (sec.preset === "languages" && sec.entries) {
    return sec.entries.map((entry) => ({
      blockId: `item:${sec.id}:${entry.id}`,
      text: [entry.title?.trim(), entry.level?.trim()].filter(Boolean).join(" — ")
    })).filter((item) => item.text);
  }
  return sec.items.map((text, i) => ({ blockId: `item:${sec.id}:${sec.itemIds?.[i] ?? i}`, text })).filter((item) => item.text?.trim());
}
function textOf(sec, comma) {
  if (sec.type === "summary") return data.details.about ?? "";
  if (comma) return itemsOf(sec).map((i) => i.text).join(", ");
  return sec.items[0] ?? "";
}
const bulletLines = (desc) => (textAreaFormat(desc ?? "") ?? []).filter((l) => l?.trim());
function entryLink(value) {
  const text = value?.trim();
  if (!text) return;
  try {
    const parsed = new URL(url(text));
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return { text: text.replace(/^https?:\/\//i, ""), href: parsed.href };
    }
  } catch {
  }
}
function presetEntriesOf(sec) {
  return (sec.entries ?? []).map((entry) => ({
    id: entry.id,
    title: entry.title?.trim() ?? "",
    org: entry.org?.trim() ?? "",
    meta: sec.showDate === false ? "" : entry.date?.trim() ?? "",
    text: [entry.description, entry.contact, entry.relationship].map((field) => field?.trim()).filter(Boolean).join("\n"),
    bullets: (entry.bullets ?? "").split(/\r?\n/).map((line) => line.trim().replace(/^[-–—•*]\s+/, "")).filter(Boolean),
    link: entryLink(entry.link)
  })).filter((row) => row.title || row.org || row.meta || row.text || row.bullets.length || row.link);
}
function entriesOf(sec) {
  switch (sec.type) {
    case "experience":
      return data.workExp.map((w, i) => ({
        id: cardId(w, i),
        title: w.title ?? "",
        org: w.company ?? "",
        meta: w.date ?? "",
        bullets: bulletLines(w.desc),
        text: ""
      }));
    case "education":
      return data.education.map((e, i) => ({
        id: cardId(e, i),
        title: e.qualification ?? "",
        org: e.institution ?? "",
        meta: e.date ?? "",
        bullets: [],
        text: ""
      }));
    case "projects":
      return data.projects.map((p, i) => ({
        id: cardId(p, i),
        title: p.name ?? "",
        org: p.link ? formatUrl(p.link) : "",
        meta: "",
        bullets: [],
        text: p.desc ?? "",
        href: p.link ? url(p.link) : void 0
      }));
    default:
      return presetEntriesOf(sec);
  }
}
function hasContent(sec, type, comma) {
  if (type === "divider") return true;
  if (type === "photo") return false;
  switch (sec.type) {
    case "summary":
      return !!textOf(sec, false).trim();
    case "experience":
      return data.workExp.length > 0;
    case "education":
      return data.education.length > 0;
    case "projects":
      return data.projects.length > 0;
    case "contact":
    case "skills":
      return itemsOf(sec).length > 0;
    default:
      if (type === "entry") return presetEntriesOf(sec).length > 0;
      return type === "text" ? !!textOf(sec, comma).trim() : itemsOf(sec).length > 0;
  }
}
const hasLegacyListContent = (sec) => sec.contentType === "entry" ? presetEntriesOf(sec).length > 0 : itemsOf(sec).length > 0;
const usesLegacyChips = (sec) => sec.contentType === "chips" && (sec.preset === "interests" || isStructuredLanguages(sec) && sec.display !== "bullets");
Default[FILENAME] = "src/lib/templates/default.svelte";
function Default($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      const bullets = (desc) => (textAreaFormat(desc ?? "") ?? []).filter((line) => line?.trim());
      const footerName = derived(() => [data.details.name, "CV"].filter(Boolean).join(" • "));
      const contact = derived(() => visibleContact(["phone", "email", "location", "github", "website"]));
      const shown = derived(() => layout.sections.filter((s) => !s.hidden && s.type !== "contact" && !(s.type === "projects" && data.projects.length === 0) && (s.type !== "list" || hasLegacyListContent(s))));
      const allHidden = derived(() => layout.sections.filter((s) => s.type !== "contact").every((s) => s.hidden));
      $$renderer2.push(`<div class="cv svelte-1axzal8">`);
      push_element($$renderer2, "div", 29, 0);
      $$renderer2.push(`<header class="cv-header svelte-1axzal8">`);
      push_element($$renderer2, "header", 31, 2);
      $$renderer2.push(`<div class="cv-titlebar svelte-1axzal8">`);
      push_element($$renderer2, "div", 32, 4);
      $$renderer2.push(`<h1 class="cv-name svelte-1axzal8">`);
      push_element($$renderer2, "h1", 33, 6);
      $$renderer2.push(`${escape_html(data.details.name)}</h1>`);
      pop_element();
      $$renderer2.push(` <span class="cv-kicker svelte-1axzal8">`);
      push_element($$renderer2, "span", 34, 6);
      $$renderer2.push(`Curriculum Vitae</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.details.role) {
        $$renderer2.push(`<!--[0--><p class="cv-role svelte-1axzal8">`);
        push_element($$renderer2, "p", 38, 6);
        $$renderer2.push(`${escape_html(data.details.role)}</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (contact().length) {
        $$renderer2.push(`<!--[0--><ul class="cv-contact svelte-1axzal8">`);
        push_element($$renderer2, "ul", 42, 6);
        $$renderer2.push(`<!--[-->`);
        const each_array = ensure_array_like(contact());
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let c = each_array[$$index];
          if (c.kind === "github") {
            $$renderer2.push(`<!--[0--><li class="svelte-1axzal8">`);
            push_element($$renderer2, "li", 45, 12);
            $$renderer2.push(`<a${attr("href", `https://github.com/${c.value}`)} target="_blank" class="svelte-1axzal8">`);
            push_element($$renderer2, "a", 46, 14);
            Fig_icon($$renderer2, { name: "card" });
            $$renderer2.push(`<!---->@${escape_html(c.value)}</a>`);
            pop_element();
            $$renderer2.push(`</li>`);
            pop_element();
          } else if (c.kind === "website") {
            $$renderer2.push(`<!--[1--><li class="svelte-1axzal8">`);
            push_element($$renderer2, "li", 51, 12);
            $$renderer2.push(`<a${attr("href", c.value)} target="_blank" class="svelte-1axzal8">`);
            push_element($$renderer2, "a", 52, 14);
            Fig_icon($$renderer2, { name: "globe" });
            $$renderer2.push(`<!---->${escape_html(formatUrl(c.value))}</a>`);
            pop_element();
            $$renderer2.push(`</li>`);
            pop_element();
          } else if (c.kind === "custom") {
            $$renderer2.push(`<!--[2--><li class="svelte-1axzal8">`);
            push_element($$renderer2, "li", 57, 12);
            $$renderer2.push(`${escape_html(c.label ? `${c.label}: ` : "")}${escape_html(c.value)}</li>`);
            pop_element();
          } else {
            $$renderer2.push(`<!--[-1--><li class="svelte-1axzal8">`);
            push_element($$renderer2, "li", 59, 12);
            Fig_icon($$renderer2, {
              name: c.kind === "email" ? "mail" : c.kind === "location" ? "pin" : "phone"
            });
            $$renderer2.push(`<!---->${escape_html(c.value)}</li>`);
            pop_element();
          }
          $$renderer2.push(`<!--]-->`);
        }
        $$renderer2.push(`<!--]--></ul>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></header>`);
      pop_element();
      $$renderer2.push(` <div class="cv-sections svelte-1axzal8">`);
      push_element($$renderer2, "div", 67, 2);
      if (allHidden()) {
        $$renderer2.push("<!--[0-->");
        Empty_preview($$renderer2);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <!--[-->`);
      const each_array_1 = ensure_array_like(shown());
      for (let $$index_10 = 0, $$length = each_array_1.length; $$index_10 < $$length; $$index_10++) {
        let sec = each_array_1[$$index_10];
        const title = resumeTitle(sec, "default");
        $$renderer2.push(`<section class="cv-section svelte-1axzal8"${attr("data-section", sec.id)}${attr("data-section-title", title)}${attr("data-page-break", sec.pageBreak ? "true" : void 0)}>`);
        push_element($$renderer2, "section", 74, 6);
        $$renderer2.push(`<h2 class="cv-h svelte-1axzal8">`);
        push_element($$renderer2, "h2", 82, 8);
        $$renderer2.push(`<span>`);
        push_element($$renderer2, "span", 83, 10);
        $$renderer2.push(`${escape_html(title)}</span>`);
        pop_element();
        $$renderer2.push(` `);
        if (sec.type === "summary") {
          $$renderer2.push(`<!--[0--><small class="svelte-1axzal8">`);
          push_element($$renderer2, "small", 84, 38);
          $$renderer2.push(`Profile overview</small>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (sec.type === "experience") {
          $$renderer2.push(`<!--[0--><small class="svelte-1axzal8">`);
          push_element($$renderer2, "small", 85, 41);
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
          push_element($$renderer2, "p", 89, 10);
          $$renderer2.push(`${escape_html(data.details.about)}</p>`);
          pop_element();
        } else if (sec.type === "experience") {
          $$renderer2.push(`<!--[1--><div class="cv-body svelte-1axzal8">`);
          push_element($$renderer2, "div", 91, 10);
          $$renderer2.push(`<!--[-->`);
          const each_array_2 = ensure_array_like(data.workExp);
          for (let i = 0, $$length2 = each_array_2.length; i < $$length2; i++) {
            let work = each_array_2[i];
            cardId(work, i);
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
            const each_array_3 = ensure_array_like(bullets(work.desc));
            for (let j = 0, $$length3 = each_array_3.length; j < $$length3; j++) {
              let line = each_array_3[j];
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
          const each_array_4 = ensure_array_like(data.education);
          for (let i = 0, $$length2 = each_array_4.length; i < $$length2; i++) {
            let edu = each_array_4[i];
            cardId(edu, i);
            $$renderer2.push(`<div class="cv-line svelte-1axzal8">`);
            push_element($$renderer2, "div", 119, 14);
            $$renderer2.push(`<p class="cv-line-main svelte-1axzal8">`);
            push_element($$renderer2, "p", 124, 16);
            if (edu.institution) {
              $$renderer2.push(`<!--[0--><strong class="svelte-1axzal8">`);
              push_element($$renderer2, "strong", 125, 39);
              $$renderer2.push(`${escape_html(edu.institution)}</strong>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            if (edu.institution && edu.qualification) {
              $$renderer2.push(`<!--[0--><span class="cv-dash svelte-1axzal8">`);
              push_element($$renderer2, "span", 126, 60);
              $$renderer2.push(`•</span>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            if (edu.qualification) {
              $$renderer2.push(`<!--[0--><span class="cv-sub svelte-1axzal8">`);
              push_element($$renderer2, "span", 127, 41);
              $$renderer2.push(`${escape_html(edu.qualification)}</span>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--></p>`);
            pop_element();
            $$renderer2.push(` <span class="cv-date svelte-1axzal8">`);
            push_element($$renderer2, "span", 129, 16);
            $$renderer2.push(`${escape_html(edu.date)}</span>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
        } else if (sec.type === "skills") {
          $$renderer2.push(`<!--[3--><ul class="cv-skills svelte-1axzal8">`);
          push_element($$renderer2, "ul", 134, 10);
          $$renderer2.push(`<!--[-->`);
          const each_array_5 = ensure_array_like(data.skills);
          for (let i = 0, $$length2 = each_array_5.length; i < $$length2; i++) {
            let skill = each_array_5[i];
            $$renderer2.push(`<li class="cv-skill svelte-1axzal8">`);
            push_element($$renderer2, "li", 136, 14);
            if (skill.icon) {
              $$renderer2.push(`<!--[0--><span class="cv-skill-icon svelte-1axzal8">`);
              push_element($$renderer2, "span", 138, 18);
              $$renderer2.push(`${html(skill.icon)}</span>`);
              pop_element();
            } else {
              $$renderer2.push(`<!--[-1--><span class="cv-skill-dot svelte-1axzal8">`);
              push_element($$renderer2, "span", 140, 18);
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
          push_element($$renderer2, "div", 147, 10);
          $$renderer2.push(`<!--[-->`);
          const each_array_6 = ensure_array_like(data.projects);
          for (let i = 0, $$length2 = each_array_6.length; i < $$length2; i++) {
            let project = each_array_6[i];
            cardId(project, i);
            const $$tag = project.link ? "a" : "div";
            validate_dynamic_element_tag(() => $$tag);
            validate_void_dynamic_element(() => $$tag);
            push_element($$renderer2, $$tag, 150, 14);
            element(
              $$renderer2,
              $$tag,
              () => {
                $$renderer2.push(` class="cv-project svelte-1axzal8"${attr("href", project.link || void 0)}${attr("target", project.link ? "_blank" : void 0)}`);
              },
              () => {
                $$renderer2.push(`<span class="cv-project-title svelte-1axzal8">`);
                push_element($$renderer2, "span", 157, 16);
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
                push_element($$renderer2, "span", 161, 16);
                $$renderer2.push(`${escape_html(project.desc)}</span>`);
                pop_element();
              }
            );
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
        } else if (sec.contentType === "entry") {
          $$renderer2.push(`<!--[5--><div class="cv-body svelte-1axzal8">`);
          push_element($$renderer2, "div", 166, 10);
          $$renderer2.push(`<!--[-->`);
          const each_array_7 = ensure_array_like(presetEntriesOf(sec));
          for (let $$index_7 = 0, $$length2 = each_array_7.length; $$index_7 < $$length2; $$index_7++) {
            let row = each_array_7[$$index_7];
            $$renderer2.push(`<div class="cv-entry svelte-1axzal8"${attr("data-preset-entry", row.id)}>`);
            push_element($$renderer2, "div", 168, 14);
            if (row.title || row.org || row.meta) {
              $$renderer2.push(`<!--[0--><div class="cv-line svelte-1axzal8">`);
              push_element($$renderer2, "div", 173, 18);
              if (row.title || row.org) {
                $$renderer2.push(`<!--[0--><p class="cv-line-main svelte-1axzal8">`);
                push_element($$renderer2, "p", 175, 22);
                if (row.title) {
                  $$renderer2.push(`<!--[0--><strong class="svelte-1axzal8">`);
                  push_element($$renderer2, "strong", 176, 39);
                  $$renderer2.push(`${escape_html(row.title)}</strong>`);
                  pop_element();
                } else {
                  $$renderer2.push("<!--[-1-->");
                }
                $$renderer2.push(`<!--]--> `);
                if (row.title && row.org) {
                  $$renderer2.push(`<!--[0--><span class="cv-dash svelte-1axzal8">`);
                  push_element($$renderer2, "span", 177, 50);
                  $$renderer2.push(`—</span>`);
                  pop_element();
                } else {
                  $$renderer2.push("<!--[-1-->");
                }
                $$renderer2.push(`<!--]--> `);
                if (row.org) {
                  $$renderer2.push(`<!--[0--><span class="cv-sub svelte-1axzal8">`);
                  push_element($$renderer2, "span", 178, 37);
                  $$renderer2.push(`${escape_html(row.org)}</span>`);
                  pop_element();
                } else {
                  $$renderer2.push("<!--[-1-->");
                }
                $$renderer2.push(`<!--]--></p>`);
                pop_element();
              } else {
                $$renderer2.push("<!--[-1-->");
              }
              $$renderer2.push(`<!--]--> `);
              if (row.meta) {
                $$renderer2.push(`<!--[0--><span class="cv-date svelte-1axzal8">`);
                push_element($$renderer2, "span", 181, 34);
                $$renderer2.push(`${escape_html(row.meta)}</span>`);
                pop_element();
              } else {
                $$renderer2.push("<!--[-1-->");
              }
              $$renderer2.push(`<!--]--></div>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            if (row.bullets.length) {
              $$renderer2.push(`<!--[0--><ul class="cv-bullets svelte-1axzal8">`);
              push_element($$renderer2, "ul", 185, 18);
              $$renderer2.push(`<!--[-->`);
              const each_array_8 = ensure_array_like(row.bullets);
              for (let j = 0, $$length3 = each_array_8.length; j < $$length3; j++) {
                let line = each_array_8[j];
                $$renderer2.push(`<li>`);
                push_element($$renderer2, "li", 187, 22);
                $$renderer2.push(`${escape_html(line)}</li>`);
                pop_element();
              }
              $$renderer2.push(`<!--]--></ul>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            if (row.text) {
              $$renderer2.push(`<!--[0--><p class="cv-summary preset-entry-detail svelte-1axzal8">`);
              push_element($$renderer2, "p", 191, 30);
              $$renderer2.push(`${escape_html(row.text)}</p>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            if (row.link) {
              $$renderer2.push(`<!--[0--><a class="cv-sub preset-entry-link svelte-1axzal8"${attr("href", row.link.href)} target="_blank" rel="noopener noreferrer">`);
              push_element($$renderer2, "a", 193, 18);
              $$renderer2.push(`${escape_html(row.link.text)}</a>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--></div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
        } else if (usesLegacyChips(sec)) {
          $$renderer2.push(`<!--[6--><ul class="cv-skills preset-chips svelte-1axzal8">`);
          push_element($$renderer2, "ul", 199, 10);
          $$renderer2.push(`<!--[-->`);
          const each_array_9 = ensure_array_like(itemsOf(sec));
          for (let $$index_8 = 0, $$length2 = each_array_9.length; $$index_8 < $$length2; $$index_8++) {
            let item = each_array_9[$$index_8];
            $$renderer2.push(`<li class="cv-skill svelte-1axzal8">`);
            push_element($$renderer2, "li", 201, 14);
            $$renderer2.push(`${escape_html(item.text)}</li>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></ul>`);
          pop_element();
        } else {
          $$renderer2.push(`<!--[-1--><ul class="cv-bullets cv-list svelte-1axzal8">`);
          push_element($$renderer2, "ul", 205, 10);
          $$renderer2.push(`<!--[-->`);
          const each_array_10 = ensure_array_like(itemsOf(sec));
          for (let $$index_9 = 0, $$length2 = each_array_10.length; $$index_9 < $$length2; $$index_9++) {
            let item = each_array_10[$$index_9];
            $$renderer2.push(`<li class="svelte-1axzal8">`);
            push_element($$renderer2, "li", 207, 14);
            $$renderer2.push(`${escape_html(item.text)}</li>`);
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
      push_element($$renderer2, "footer", 215, 2);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 216, 4);
      $$renderer2.push(`${escape_html(footerName())}</span>`);
      pop_element();
      $$renderer2.push(` <span>`);
      push_element($$renderer2, "span", 217, 4);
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
      const contact = derived(() => visibleContact(["email", "phone", "website", "github"]));
      const shown = derived(() => layout.sections.filter((s) => !s.hidden && s.type !== "contact" && !(s.type === "projects" && data.projects.length === 0) && (s.type !== "list" || hasLegacyListContent(s))));
      const allHidden = derived(() => layout.sections.filter((s) => s.type !== "contact").every((s) => s.hidden));
      $$renderer2.push(`<div class="min svelte-kh1mbi" style="zoom: var(--fs, 1);">`);
      push_element($$renderer2, "div", 20, 0);
      $$renderer2.push(`<h1 class="text-4xl">`);
      push_element($$renderer2, "h1", 21, 2);
      $$renderer2.push(`${escape_html(data.details.name)}</h1>`);
      pop_element();
      $$renderer2.push(` `);
      if (contact().length) {
        $$renderer2.push(`<!--[0--><div class="frow mt--1">`);
        push_element($$renderer2, "div", 24, 4);
        $$renderer2.push(`<!--[-->`);
        const each_array = ensure_array_like(contact());
        for (let i = 0, $$length = each_array.length; i < $$length; i++) {
          let c = each_array[i];
          if (c.kind === "website") {
            $$renderer2.push(`<!--[0--><a${attr("href", c.value)} target="_blank">`);
            push_element($$renderer2, "a", 27, 10);
            $$renderer2.push(`${escape_html(formatUrl(c.value))}</a>`);
            pop_element();
          } else if (c.kind === "github") {
            $$renderer2.push(`<!--[1--><a${attr("href", `https://github.com/${c.value}`)} target="_blank">`);
            push_element($$renderer2, "a", 31, 10);
            $$renderer2.push(`Github: @${escape_html(c.value)}</a>`);
            pop_element();
          } else if (c.kind === "custom") {
            $$renderer2.push(`<!--[2--><span>`);
            push_element($$renderer2, "span", 35, 10);
            $$renderer2.push(`${escape_html(c.label ? `${c.label}: ` : "")}${escape_html(c.value)}</span>`);
            pop_element();
          } else {
            $$renderer2.push(`<!--[-1--><span>`);
            push_element($$renderer2, "span", 37, 10);
            $$renderer2.push(`${escape_html(c.value)}</span>`);
            pop_element();
          }
          $$renderer2.push(`<!--]-->`);
          if (i < contact().length - 1) {
            $$renderer2.push(`<!--[0-->|`);
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]-->`);
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (allHidden()) {
        $$renderer2.push("<!--[0-->");
        Empty_preview($$renderer2);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <!--[-->`);
      const each_array_1 = ensure_array_like(shown());
      for (let $$index_10 = 0, $$length = each_array_1.length; $$index_10 < $$length; $$index_10++) {
        let sec = each_array_1[$$index_10];
        const title = resumeTitle(sec, "minimal");
        $$renderer2.push(`<section class="min-section svelte-kh1mbi"${attr("data-section", sec.id)}${attr("data-section-title", title)}${attr("data-page-break", sec.pageBreak ? "true" : void 0)}>`);
        push_element($$renderer2, "section", 49, 4);
        $$renderer2.push(`<h2>`);
        push_element($$renderer2, "h2", 57, 6);
        $$renderer2.push(`${escape_html(title)}</h2>`);
        pop_element();
        $$renderer2.push(` <hr class="brd-fg mt--2"/>`);
        push_element($$renderer2, "hr", 58, 6);
        pop_element();
        $$renderer2.push(` `);
        if (sec.type === "summary") {
          $$renderer2.push(`<!--[0--><p>`);
          push_element($$renderer2, "p", 61, 8);
          $$renderer2.push(`${escape_html(data.details.about)}</p>`);
          pop_element();
        } else if (sec.type === "experience") {
          $$renderer2.push(`<!--[1--><div class="min-body svelte-kh1mbi">`);
          push_element($$renderer2, "div", 63, 8);
          $$renderer2.push(`<!--[-->`);
          const each_array_2 = ensure_array_like(data.workExp);
          for (let i = 0, $$length2 = each_array_2.length; i < $$length2; i++) {
            let work = each_array_2[i];
            cardId(work, i);
            $$renderer2.push(`<div>`);
            push_element($$renderer2, "div", 66, 12);
            $$renderer2.push(`<div class="frow justify-between">`);
            push_element($$renderer2, "div", 70, 14);
            $$renderer2.push(`<h3 class="text-xl font-semibold">`);
            push_element($$renderer2, "h3", 71, 16);
            $$renderer2.push(`${escape_html(work.title)}</h3>`);
            pop_element();
            $$renderer2.push(` <span>`);
            push_element($$renderer2, "span", 72, 16);
            $$renderer2.push(`${escape_html(work.date)}</span>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(` <p class="text-lg">`);
            push_element($$renderer2, "p", 74, 14);
            $$renderer2.push(`${escape_html(work.company)}</p>`);
            pop_element();
            $$renderer2.push(` <ul class="list-disc ml5 min-bullets svelte-kh1mbi">`);
            push_element($$renderer2, "ul", 76, 14);
            $$renderer2.push(`<!--[-->`);
            const each_array_3 = ensure_array_like(textAreaFormat(work.desc ?? ""));
            for (let j = 0, $$length3 = each_array_3.length; j < $$length3; j++) {
              let line = each_array_3[j];
              $$renderer2.push(`<li>`);
              push_element($$renderer2, "li", 78, 18);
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
          push_element($$renderer2, "div", 85, 8);
          $$renderer2.push(`<!--[-->`);
          const each_array_4 = ensure_array_like(data.education);
          for (let i = 0, $$length2 = each_array_4.length; i < $$length2; i++) {
            let edu = each_array_4[i];
            cardId(edu, i);
            $$renderer2.push(`<div class="education-entry svelte-kh1mbi">`);
            push_element($$renderer2, "div", 88, 12);
            $$renderer2.push(`<div>`);
            push_element($$renderer2, "div", 93, 14);
            if (edu.institution) {
              $$renderer2.push(`<!--[0--><h3 class="text-xl font-semibold">`);
              push_element($$renderer2, "h3", 95, 18);
              $$renderer2.push(`${escape_html(edu.institution)}</h3>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            if (edu.qualification) {
              $$renderer2.push(`<!--[0--><p class="text-lg">`);
              push_element($$renderer2, "p", 98, 18);
              $$renderer2.push(`${escape_html(edu.qualification)}</p>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--></div>`);
            pop_element();
            $$renderer2.push(` <span class="education-date svelte-kh1mbi">`);
            push_element($$renderer2, "span", 101, 14);
            $$renderer2.push(`${escape_html(edu.date)}</span>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
        } else if (sec.type === "skills") {
          $$renderer2.push(`<!--[3--><p>`);
          push_element($$renderer2, "p", 106, 8);
          $$renderer2.push(`<!--[-->`);
          const each_array_5 = ensure_array_like(data.skills);
          for (let i = 0, $$length2 = each_array_5.length; i < $$length2; i++) {
            let skill = each_array_5[i];
            $$renderer2.push(`<span>`);
            push_element($$renderer2, "span", 106, 42);
            $$renderer2.push(`${escape_html((skill.name ?? "") + (i < data.skills.length - 1 ? ", " : ""))}</span>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></p>`);
          pop_element();
        } else if (sec.type === "projects") {
          $$renderer2.push(`<!--[4--><div class="min-body svelte-kh1mbi">`);
          push_element($$renderer2, "div", 108, 8);
          $$renderer2.push(`<!--[-->`);
          const each_array_6 = ensure_array_like(data.projects);
          for (let i = 0, $$length2 = each_array_6.length; i < $$length2; i++) {
            let x = each_array_6[i];
            cardId(x, i);
            $$renderer2.push(`<div>`);
            push_element($$renderer2, "div", 111, 12);
            $$renderer2.push(`<h4 class="frow">`);
            push_element($$renderer2, "h4", 115, 14);
            $$renderer2.push(`<span>`);
            push_element($$renderer2, "span", 116, 16);
            $$renderer2.push(`${escape_html(x.name)}</span>`);
            pop_element();
            $$renderer2.push(` <a class="ml-auto"${attr("href", x.link)} target="_blank">`);
            push_element($$renderer2, "a", 116, 95);
            $$renderer2.push(`Link</a>`);
            pop_element();
            $$renderer2.push(`</h4>`);
            pop_element();
            $$renderer2.push(` <p>`);
            push_element($$renderer2, "p", 118, 14);
            $$renderer2.push(`${escape_html(x.desc)}</p>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
        } else if (sec.contentType === "entry") {
          $$renderer2.push(`<!--[5--><div class="min-body svelte-kh1mbi">`);
          push_element($$renderer2, "div", 123, 8);
          $$renderer2.push(`<!--[-->`);
          const each_array_7 = ensure_array_like(presetEntriesOf(sec));
          for (let $$index_7 = 0, $$length2 = each_array_7.length; $$index_7 < $$length2; $$index_7++) {
            let row = each_array_7[$$index_7];
            $$renderer2.push(`<div${attr("data-preset-entry", row.id)}>`);
            push_element($$renderer2, "div", 125, 12);
            if (row.title || row.meta) {
              $$renderer2.push(`<!--[0--><div class="frow justify-between flex-wrap">`);
              push_element($$renderer2, "div", 130, 16);
              if (row.title) {
                $$renderer2.push(`<!--[0--><h3 class="text-xl font-semibold">`);
                push_element($$renderer2, "h3", 131, 33);
                $$renderer2.push(`${escape_html(row.title)}</h3>`);
                pop_element();
              } else {
                $$renderer2.push("<!--[-1-->");
              }
              $$renderer2.push(`<!--]--> `);
              if (row.meta) {
                $$renderer2.push(`<!--[0--><span class="ml-auto text-right">`);
                push_element($$renderer2, "span", 132, 32);
                $$renderer2.push(`${escape_html(row.meta)}</span>`);
                pop_element();
              } else {
                $$renderer2.push("<!--[-1-->");
              }
              $$renderer2.push(`<!--]--></div>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            if (row.org) {
              $$renderer2.push(`<!--[0--><p class="text-lg">`);
              push_element($$renderer2, "p", 135, 27);
              $$renderer2.push(`${escape_html(row.org)}</p>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            if (row.bullets.length) {
              $$renderer2.push(`<!--[0--><ul class="list-disc ml5 min-bullets svelte-kh1mbi">`);
              push_element($$renderer2, "ul", 137, 16);
              $$renderer2.push(`<!--[-->`);
              const each_array_8 = ensure_array_like(row.bullets);
              for (let j = 0, $$length3 = each_array_8.length; j < $$length3; j++) {
                let line = each_array_8[j];
                $$renderer2.push(`<li>`);
                push_element($$renderer2, "li", 139, 20);
                $$renderer2.push(`${escape_html(line)}</li>`);
                pop_element();
              }
              $$renderer2.push(`<!--]--></ul>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            if (row.text) {
              $$renderer2.push(`<!--[0--><p class="preset-entry-detail">`);
              push_element($$renderer2, "p", 143, 28);
              $$renderer2.push(`${escape_html(row.text)}</p>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            if (row.link) {
              $$renderer2.push(`<!--[0--><a${attr("href", row.link.href)} target="_blank" rel="noopener noreferrer">`);
              push_element($$renderer2, "a", 144, 28);
              $$renderer2.push(`${escape_html(row.link.text)}</a>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--></div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
        } else if (usesLegacyChips(sec)) {
          $$renderer2.push(`<!--[6--><ul class="frow flex-wrap preset-chips">`);
          push_element($$renderer2, "ul", 149, 8);
          $$renderer2.push(`<!--[-->`);
          const each_array_9 = ensure_array_like(itemsOf(sec));
          for (let $$index_8 = 0, $$length2 = each_array_9.length; $$index_8 < $$length2; $$index_8++) {
            let item = each_array_9[$$index_8];
            $$renderer2.push(`<li class="border brd-fg px-2">`);
            push_element($$renderer2, "li", 151, 12);
            $$renderer2.push(`${escape_html(item.text)}</li>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></ul>`);
          pop_element();
        } else {
          $$renderer2.push(`<!--[-1--><ul class="list-disc ml5 min-bullets svelte-kh1mbi">`);
          push_element($$renderer2, "ul", 155, 8);
          $$renderer2.push(`<!--[-->`);
          const each_array_10 = ensure_array_like(itemsOf(sec));
          for (let $$index_9 = 0, $$length2 = each_array_10.length; $$index_9 < $$length2; $$index_9++) {
            let item = each_array_10[$$index_9];
            $$renderer2.push(`<li>`);
            push_element($$renderer2, "li", 157, 12);
            $$renderer2.push(`${escape_html(item.text)}</li>`);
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
      const contact = derived(() => visibleContact(["phone", "email", "website", "github"]));
      const extra = derived(() => layout.sections.filter((s) => s.type === "list" && !s.hidden && hasLegacyListContent(s)));
      $$renderer2.push(`<div class="tile svelte-1sx7e5z" style="zoom: var(--fs, 1);">`);
      push_element($$renderer2, "div", 18, 0);
      $$renderer2.push(`<div class="text-center border-y border-fg py-6 -mt-3">`);
      push_element($$renderer2, "div", 20, 0);
      $$renderer2.push(`<h1 class="text-4xl tracking-wide">`);
      push_element($$renderer2, "h1", 21, 2);
      $$renderer2.push(`${escape_html(data.details.name)}</h1>`);
      pop_element();
      $$renderer2.push(` <p class="uppercase tracking-widest mt2">`);
      push_element($$renderer2, "p", 22, 2);
      $$renderer2.push(`${escape_html(data.details.role)}</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="mt--3 [&amp;>section]:p3 [&amp;>section]:pb5 [&amp;>section]:pl0 grid grid-cols-[.3fr_1fr] rid-rows-4">`);
      push_element($$renderer2, "div", 27, 0);
      $$renderer2.push(`<section class="grid gap1 border-b border-r border-fg">`);
      push_element($$renderer2, "section", 30, 2);
      if (contact().length) {
        $$renderer2.push(`<!--[0--><h3 class="uppercase font-bold">`);
        push_element($$renderer2, "h3", 33, 6);
        $$renderer2.push(`Contact</h3>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <!--[-->`);
      const each_array = ensure_array_like(contact());
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let c = each_array[$$index];
        if (c.kind === "website") {
          $$renderer2.push(`<!--[0--><a class="frow"${attr("href", c.value)} target="_blank">`);
          push_element($$renderer2, "a", 38, 8);
          $$renderer2.push(`${html(icons.globe)} ${escape_html(formatUrl(c.value))}</a>`);
          pop_element();
        } else if (c.kind === "github") {
          $$renderer2.push(`<!--[1--><a class="frow"${attr("href", `https://github.com/${c.value}`)} target="_blank">`);
          push_element($$renderer2, "a", 42, 8);
          $$renderer2.push(`${html(icons.github)} @${escape_html(c.value)}</a>`);
          pop_element();
        } else if (c.kind === "custom") {
          $$renderer2.push(`<!--[2--><span class="frow">`);
          push_element($$renderer2, "span", 46, 8);
          $$renderer2.push(`${escape_html(c.label ? `${c.label}: ` : "")}${escape_html(c.value)}</span>`);
          pop_element();
        } else {
          $$renderer2.push(`<!--[-1--><span class="frow">`);
          push_element($$renderer2, "span", 48, 8);
          $$renderer2.push(`${html(c.kind === "email" ? icons.mail : icons.phone)} ${escape_html(c.value)}</span>`);
          pop_element();
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]--></section>`);
      pop_element();
      $$renderer2.push(` <section class="border-b border-fg !pl5">`);
      push_element($$renderer2, "section", 53, 2);
      $$renderer2.push(`<h3 class="uppercase font-bold">`);
      push_element($$renderer2, "h3", 54, 4);
      $$renderer2.push(`Summary</h3>`);
      pop_element();
      $$renderer2.push(` <p class="mt-2 text-sm">`);
      push_element($$renderer2, "p", 55, 4);
      $$renderer2.push(`${escape_html(data.details.about)}</p>`);
      pop_element();
      $$renderer2.push(`</section>`);
      pop_element();
      $$renderer2.push(` <section class="grid gap1 border-b border-r border-fg">`);
      push_element($$renderer2, "section", 58, 2);
      $$renderer2.push(`<h3 class="uppercase font-bold">`);
      push_element($$renderer2, "h3", 59, 4);
      $$renderer2.push(`Education</h3>`);
      pop_element();
      $$renderer2.push(` <div class="space-y-4">`);
      push_element($$renderer2, "div", 61, 4);
      $$renderer2.push(`<!--[-->`);
      const each_array_1 = ensure_array_like(data.education);
      for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
        let edu = each_array_1[i];
        cardId(edu, i);
        $$renderer2.push(`<div>`);
        push_element($$renderer2, "div", 64, 8);
        $$renderer2.push(`<p class="font-semibold">`);
        push_element($$renderer2, "p", 65, 10);
        $$renderer2.push(`${escape_html(edu.institution)}</p>`);
        pop_element();
        $$renderer2.push(` <p class="text-sm">`);
        push_element($$renderer2, "p", 66, 10);
        $$renderer2.push(`${escape_html(edu.qualification)}</p>`);
        pop_element();
        $$renderer2.push(` <p class="text-xs text-muted-fg">`);
        push_element($$renderer2, "p", 67, 10);
        $$renderer2.push(`${escape_html(edu.date)}</p>`);
        pop_element();
        $$renderer2.push(` `);
        if (edu.gpa) {
          $$renderer2.push(`<!--[0--><p class="text-xs">`);
          push_element($$renderer2, "p", 69, 12);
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
      push_element($$renderer2, "section", 76, 2);
      $$renderer2.push(`<h3 class="uppercase font-bold -mb-2">`);
      push_element($$renderer2, "h3", 77, 4);
      $$renderer2.push(`Work Experience</h3>`);
      pop_element();
      $$renderer2.push(` <!--[-->`);
      const each_array_2 = ensure_array_like(data.workExp);
      for (let i = 0, $$length = each_array_2.length; i < $$length; i++) {
        let work = each_array_2[i];
        cardId(work, i);
        $$renderer2.push(`<div>`);
        push_element($$renderer2, "div", 80, 6);
        $$renderer2.push(`<div class="flex justify-between">`);
        push_element($$renderer2, "div", 81, 8);
        $$renderer2.push(`<span class="font-semibold text-lg">`);
        push_element($$renderer2, "span", 82, 10);
        $$renderer2.push(`${escape_html(work.title)}</span>`);
        pop_element();
        $$renderer2.push(` <span class="text-sm text-muted-fg">`);
        push_element($$renderer2, "span", 83, 10);
        $$renderer2.push(`${escape_html(work.date)}</span>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <p class="mb2">`);
        push_element($$renderer2, "p", 85, 8);
        $$renderer2.push(`${escape_html(work.company)}</p>`);
        pop_element();
        $$renderer2.push(` <ul class="list-disc ml-5 text-sm space-y-1">`);
        push_element($$renderer2, "ul", 86, 8);
        $$renderer2.push(`<!--[-->`);
        const each_array_3 = ensure_array_like(textAreaFormat(work.desc));
        for (let j = 0, $$length2 = each_array_3.length; j < $$length2; j++) {
          let line = each_array_3[j];
          $$renderer2.push(`<li>`);
          push_element($$renderer2, "li", 88, 12);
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
      push_element($$renderer2, "section", 95, 2);
      $$renderer2.push(`<h3 class="uppercase font-bold">`);
      push_element($$renderer2, "h3", 96, 4);
      $$renderer2.push(`Skills</h3>`);
      pop_element();
      $$renderer2.push(` <ul class="frow flex-wrap">`);
      push_element($$renderer2, "ul", 98, 4);
      $$renderer2.push(`<!--[-->`);
      const each_array_4 = ensure_array_like(data.skills);
      for (let i = 0, $$length = each_array_4.length; i < $$length; i++) {
        let x = each_array_4[i];
        $$renderer2.push(`<span class="badge-outline brd-fg">`);
        push_element($$renderer2, "span", 100, 8);
        $$renderer2.push(`${escape_html(x.name)}</span>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></ul>`);
      pop_element();
      $$renderer2.push(`</section>`);
      pop_element();
      $$renderer2.push(` <hr class="border-fg col-span-full"/>`);
      push_element($$renderer2, "hr", 105, 2);
      pop_element();
      $$renderer2.push(` `);
      if (data.projects.length > 0) {
        $$renderer2.push(`<!--[0--><section class="col-span-full pl5">`);
        push_element($$renderer2, "section", 109, 4);
        $$renderer2.push(`<h3 class="uppercase font-bold mb3">`);
        push_element($$renderer2, "h3", 110, 6);
        $$renderer2.push(`Projects</h3>`);
        pop_element();
        $$renderer2.push(` <!--[-->`);
        const each_array_5 = ensure_array_like(data.projects);
        for (let i = 0, $$length = each_array_5.length; i < $$length; i++) {
          let x = each_array_5[i];
          cardId(x, i);
          $$renderer2.push(`<div class="brd-fg p3 flex-col flex gap1">`);
          push_element($$renderer2, "div", 113, 8);
          $$renderer2.push(`<div class="flex justify-between items-center">`);
          push_element($$renderer2, "div", 114, 10);
          $$renderer2.push(`<p class="font-semibold">`);
          push_element($$renderer2, "p", 115, 12);
          $$renderer2.push(`${escape_html(x.name)}</p>`);
          pop_element();
          $$renderer2.push(` <a${attr("href", x.link)} target="_blank">`);
          push_element($$renderer2, "a", 116, 12);
          $$renderer2.push(`Link</a>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(` <p class="text-sm">`);
          push_element($$renderer2, "p", 118, 10);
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
      const each_array_6 = ensure_array_like(extra());
      for (let $$index_10 = 0, $$length = each_array_6.length; $$index_10 < $$length; $$index_10++) {
        let sec = each_array_6[$$index_10];
        const title = sec.title ?? sec.defaultTitle;
        $$renderer2.push(`<section class="pl5"${attr("data-section", sec.id)}${attr("data-section-title", title)}${attr("data-page-break", sec.pageBreak ? "true" : void 0)}>`);
        push_element($$renderer2, "section", 127, 4);
        $$renderer2.push(`<h3 class="uppercase font-bold mb3">`);
        push_element($$renderer2, "h3", 131, 6);
        $$renderer2.push(`${escape_html(title)}</h3>`);
        pop_element();
        $$renderer2.push(` `);
        if (sec.contentType === "entry") {
          $$renderer2.push(`<!--[0--><div class="tile-entries svelte-1sx7e5z">`);
          push_element($$renderer2, "div", 133, 8);
          $$renderer2.push(`<!--[-->`);
          const each_array_7 = ensure_array_like(presetEntriesOf(sec));
          for (let $$index_7 = 0, $$length2 = each_array_7.length; $$index_7 < $$length2; $$index_7++) {
            let row = each_array_7[$$index_7];
            $$renderer2.push(`<div${attr("data-preset-entry", row.id)}>`);
            push_element($$renderer2, "div", 135, 12);
            if (row.title || row.meta) {
              $$renderer2.push(`<!--[0--><div class="flex justify-between flex-wrap gap-x-3">`);
              push_element($$renderer2, "div", 140, 16);
              if (row.title) {
                $$renderer2.push(`<!--[0--><span class="font-semibold text-lg">`);
                push_element($$renderer2, "span", 141, 33);
                $$renderer2.push(`${escape_html(row.title)}</span>`);
                pop_element();
              } else {
                $$renderer2.push("<!--[-1-->");
              }
              $$renderer2.push(`<!--]--> `);
              if (row.meta) {
                $$renderer2.push(`<!--[0--><span class="text-sm text-muted-fg ml-auto">`);
                push_element($$renderer2, "span", 142, 32);
                $$renderer2.push(`${escape_html(row.meta)}</span>`);
                pop_element();
              } else {
                $$renderer2.push("<!--[-1-->");
              }
              $$renderer2.push(`<!--]--></div>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            if (row.org) {
              $$renderer2.push(`<!--[0--><p${attr_class("", void 0, { "mb2": row.bullets.length > 0 })}>`);
              push_element($$renderer2, "p", 145, 27);
              $$renderer2.push(`${escape_html(row.org)}</p>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            if (row.bullets.length) {
              $$renderer2.push(`<!--[0--><ul class="list-disc ml-5 text-sm tile-bullets svelte-1sx7e5z">`);
              push_element($$renderer2, "ul", 147, 16);
              $$renderer2.push(`<!--[-->`);
              const each_array_8 = ensure_array_like(row.bullets);
              for (let j = 0, $$length3 = each_array_8.length; j < $$length3; j++) {
                let line = each_array_8[j];
                $$renderer2.push(`<li>`);
                push_element($$renderer2, "li", 149, 20);
                $$renderer2.push(`${escape_html(line)}</li>`);
                pop_element();
              }
              $$renderer2.push(`<!--]--></ul>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            if (row.text) {
              $$renderer2.push(`<!--[0--><p class="text-sm preset-entry-detail">`);
              push_element($$renderer2, "p", 153, 28);
              $$renderer2.push(`${escape_html(row.text)}</p>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            if (row.link) {
              $$renderer2.push(`<!--[0--><a${attr("href", row.link.href)} target="_blank" rel="noopener noreferrer">`);
              push_element($$renderer2, "a", 154, 28);
              $$renderer2.push(`${escape_html(row.link.text)}</a>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--></div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
        } else if (usesLegacyChips(sec)) {
          $$renderer2.push(`<!--[1--><ul class="frow flex-wrap preset-chips">`);
          push_element($$renderer2, "ul", 159, 8);
          $$renderer2.push(`<!--[-->`);
          const each_array_9 = ensure_array_like(itemsOf(sec));
          for (let $$index_8 = 0, $$length2 = each_array_9.length; $$index_8 < $$length2; $$index_8++) {
            let item = each_array_9[$$index_8];
            $$renderer2.push(`<li class="badge-outline brd-fg">`);
            push_element($$renderer2, "li", 161, 12);
            $$renderer2.push(`${escape_html(item.text)}</li>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></ul>`);
          pop_element();
        } else {
          $$renderer2.push(`<!--[-1--><ul class="list-disc ml-5 text-sm tile-bullets svelte-1sx7e5z">`);
          push_element($$renderer2, "ul", 165, 8);
          $$renderer2.push(`<!--[-->`);
          const each_array_10 = ensure_array_like(itemsOf(sec));
          for (let $$index_9 = 0, $$length2 = each_array_10.length; $$index_9 < $$length2; $$index_9++) {
            let item = each_array_10[$$index_9];
            $$renderer2.push(`<li>`);
            push_element($$renderer2, "li", 167, 12);
            $$renderer2.push(`${escape_html(item.text)}</li>`);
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
    Tile
  );
}
Tile.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
const LEGACY_COMPONENTS = {
  default: Default,
  minimal: Minimal,
  tile: Tile
};
const sz = (pt2) => `calc(${pt2}pt * var(--fs, 1))`;
const lh = (pt2) => `calc(${pt2}pt * var(--fs, 1) * var(--lh, 1.5) / 1.5)`;
const gap = (pt2, v, normalPx) => `calc(${pt2}pt + (var(${v}, ${normalPx}px) - ${normalPx}px))`;
const WEIGHT = { body: 400, italic: 400, semibold: 600, bold: 700 };
const color = (r, token) => r[token];
const MARKER = {
  disc: "disc",
  dash: '"\\2013  "',
  none: "none",
  decimal: "decimal"
};
function font(t, role) {
  return {
    ff: `var(--doc-font-user, ${t.fonts[role]})`,
    fw: String(WEIGHT[role]),
    fs: role === "italic" ? "italic" : "normal"
  };
}
function textVars(t, r, s) {
  const f = font(t, s.font);
  return {
    "--tx-size": sz(s.size),
    "--tx-lh": lh(s.lh),
    "--tx-color": color(r, s.color),
    "--tx-ff": f.ff,
    "--tx-fw": f.fw,
    "--tx-fs": f.fs
  };
}
function listVars(t, r, s, prefix) {
  const f = font(t, s.font);
  return {
    [`--${prefix}-size`]: sz(s.size),
    [`--${prefix}-lh`]: lh(s.lh),
    [`--${prefix}-color`]: color(r, s.color),
    [`--${prefix}-ff`]: f.ff,
    [`--${prefix}-fw`]: f.fw,
    [`--${prefix}-fs`]: f.fs,
    [`--${prefix}-marker`]: MARKER[s.marker],
    [`--${prefix}-indent`]: `${s.indent}pt`,
    [`--${prefix}-gap`]: gap(s.gap, "--gap-bullet", 4),
    [`--${prefix}-link`]: s.underlineLinks ? "underline" : "none",
    [`--${prefix}-tf`]: s.uppercase ? "uppercase" : "none"
  };
}
const toCss = (o) => Object.entries(o).map(([k, v]) => `${k}:${v}`).join(";");
function entryStyle({ entry, text, bullets, sectionTitle }) {
  return entry ?? {
    titleSize: text.size,
    titleColor: sectionTitle.color,
    titleFont: sectionTitle.font,
    separator: " — ",
    separatorColor: "muted",
    separatorFont: text.font,
    orgSize: text.size,
    orgColor: text.color,
    orgFont: text.font,
    metaSize: Math.min(text.size, bullets.size),
    metaColor: "muted",
    metaFont: text.font,
    metaOpacity: 1,
    metaUppercase: false,
    metaTracking: 0,
    headerGap: bullets.gap,
    innerGap: bullets.gap,
    textSize: text.size,
    textLh: text.lh,
    textColor: text.color
  };
}
function rootVars(t) {
  const st = t.styles;
  const e = entryStyle(st);
  const heading = `var(--doc-font-heading, ${t.fonts.heading})`;
  const title = font(t, st.sectionTitle.font);
  return toCss({
    "--tpl-paper": t.paper,
    "--ff-heading": heading,
    "--g-section": gap(t.spacing.section, "--gap-section", 24),
    "--g-entry": gap(t.spacing.entry, "--gap-entry", 12),
    "--g-title": gap(t.spacing.title, "--gap-title", 12),
    "--nm-size": sz(st.name.size),
    "--nm-lh": String(st.name.lh),
    "--ro-size": sz(st.role.size),
    "--ro-lh": String(st.role.lh),
    "--ro-ff": font(t, st.role.font).ff,
    "--st-size": sz(st.sectionTitle.size),
    "--st-ff": title.ff,
    "--st-fw": title.fw,
    "--st-tf": st.sectionTitle.uppercase ? "uppercase" : "none",
    "--st-tracking": `${st.sectionTitle.tracking ?? 0}pt`,
    "--dv-width": `${st.divider.width}pt`,
    "--ph-size": `${st.photo.size}pt`,
    "--ph-radius": `${st.photo.radius}pt`,
    "--ch-size": sz(st.chips.size),
    "--ch-lh": lh(st.chips.lh),
    "--ch-radius": `${st.chips.radius}pt`,
    "--ch-padx": `${st.chips.padX}pt`,
    "--ch-pady": `${st.chips.padY}pt`,
    "--ch-gap": `${st.chips.gap}pt`,
    "--ch-ff": font(t, st.chips.font).ff,
    "--ch-fw": font(t, st.chips.font).fw,
    "--tb-size": sz(st.table.size),
    "--tb-lh": lh(st.table.lh),
    "--tb-gap": `${st.table.rowGap}pt`,
    "--en-title-size": sz(e.titleSize),
    "--en-org-size": sz(e.orgSize),
    "--en-meta-size": sz(e.metaSize),
    "--en-text-size": sz(e.textSize),
    "--en-text-lh": lh(e.textLh),
    "--en-header-gap": `${e.headerGap}pt`,
    "--en-inner-gap": `${e.innerGap}pt`,
    "--en-meta-opacity": String(e.metaOpacity),
    "--en-meta-tf": e.metaUppercase ? "uppercase" : "none",
    "--en-meta-tracking": `${e.metaTracking}pt`,
    "--en-sep": JSON.stringify(e.separator),
    "--en-meta-order": e.metaFirst ? "-1" : "0",
    "--en-line-dir": e.stack ? "column" : "row",
    "--en-sep-display": e.stack ? "none" : "inline",
    "--tb-align": st.table.valueAlign ?? "left",
    "--tb-rule-w": st.table.rules === false ? "0" : "0.5pt",
    "--tb-label-fw": st.table.labelBold === false ? "400" : "600",
    ...st.sectionTitle.rule ? { "--st-rule-w": `${st.sectionTitle.rule.width}pt`, "--st-rule-gap": `${st.sectionTitle.rule.gap}pt` } : {}
  });
}
function regionVars(t, r) {
  const st = t.styles;
  const e = entryStyle(st);
  const title = font(t, st.sectionTitle.font);
  const out = {
    "--r-bg": r.background,
    "--r-text": r.text,
    "--r-body": r.body,
    "--r-muted": r.muted,
    "--r-accent": r.accent,
    "--nm-color": color(r, st.name.color),
    "--ro-color": color(r, st.role.color),
    "--st-color": color(r, st.sectionTitle.color),
    "--st-fw": title.fw,
    "--dv-color": color(r, st.divider.color),
    ...st.sectionTitle.rule ? { "--st-rule-color": color(r, st.sectionTitle.rule.color) } : {},
    "--ch-color": color(r, st.chips.color),
    "--ch-border": color(r, st.chips.border),
    "--tb-color": color(r, st.table.color),
    "--tb-label": color(r, st.table.labelColor),
    "--tb-rule": color(r, st.table.rule),
    "--en-title-color": color(r, e.titleColor),
    "--en-title-ff": font(t, e.titleFont).ff,
    "--en-title-fw": font(t, e.titleFont).fw,
    "--en-sep-color": color(r, e.separatorColor),
    "--en-sep-ff": font(t, e.separatorFont).ff,
    "--en-sep-fw": font(t, e.separatorFont).fw,
    "--en-org-color": color(r, e.orgColor),
    "--en-org-ff": font(t, e.orgFont).ff,
    "--en-org-fw": font(t, e.orgFont).fw,
    "--en-meta-color": color(r, e.metaColor),
    "--en-meta-ff": font(t, e.metaFont).ff,
    "--en-meta-fw": font(t, e.metaFont).fw,
    "--en-meta-fs": e.metaFont === "italic" ? "italic" : "normal",
    "--en-text-color": color(r, e.textColor),
    "--en-text-ff": font(t, "body").ff,
    ...textVars(t, r, st.text),
    ...listVars(t, r, st.bullets, "li"),
    ...listVars(t, r, st.numbered, "ol")
  };
  return toCss(out);
}
function kindVars(t, r, key) {
  const o = t.styles.kinds?.[key];
  if (!o) return "";
  return toCss({
    ...textVars(t, r, { ...t.styles.text, ...o }),
    ...listVars(t, r, { ...t.styles.bullets, ...o }, "li"),
    ...listVars(t, r, { ...t.styles.numbered, ...o }, "ol")
  });
}
Text_block[FILENAME] = "src/lib/templates/blocks/text-block.svelte";
function Text_block($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { text, secId, items } = $$props;
      $$renderer2.push(`<p class="b-text svelte-1rgncmn">`);
      push_element($$renderer2, "p", 7, 0);
      if (items) {
        $$renderer2.push(`<!--[0--><!--[-->`);
        const each_array = ensure_array_like(items);
        for (let i = 0, $$length = each_array.length; i < $$length; i++) {
          let item = each_array[i];
          $$renderer2.push(`<span>`);
          push_element($$renderer2, "span", 7, 149);
          $$renderer2.push(`${escape_html(item.text)}</span>`);
          pop_element();
          $$renderer2.push(`${escape_html(i < items.length - 1 ? ", " : "")}`);
        }
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push(`<!--[-1-->${escape_html(text)}`);
      }
      $$renderer2.push(`<!--]--></p>`);
      pop_element();
    },
    Text_block
  );
}
Text_block.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
List_block[FILENAME] = "src/lib/templates/blocks/list-block.svelte";
function List_block($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { items, ordered = false, secId, columns = 1 } = $$props;
      const $$tag = ordered ? "ol" : "ul";
      validate_dynamic_element_tag(() => $$tag);
      validate_void_dynamic_element(() => $$tag);
      push_element($$renderer2, $$tag, 8, 0);
      element(
        $$renderer2,
        $$tag,
        () => {
          $$renderer2.push(`${attr_class("b-list svelte-14b93bm", void 0, { "ordered": ordered, "multi": columns > 1 })}${attr_style(columns > 1 ? `--li-cols:${columns}` : void 0)}`);
        },
        () => {
          $$renderer2.push(`<!--[-->`);
          const each_array = ensure_array_like(items);
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let item = each_array[$$index];
            $$renderer2.push(`<li class="svelte-14b93bm">`);
            push_element($$renderer2, "li", 16, 4);
            if (item.href) {
              $$renderer2.push(`<!--[0--><a${attr("href", item.href)} target="_blank" class="svelte-14b93bm">`);
              push_element($$renderer2, "a", 17, 21);
              $$renderer2.push(`${escape_html(item.text)}</a>`);
              pop_element();
            } else {
              $$renderer2.push(`<!--[-1-->${escape_html(item.text)}`);
            }
            $$renderer2.push(`<!--]--></li>`);
            pop_element();
          }
          $$renderer2.push(`<!--]-->`);
        }
      );
      pop_element();
    },
    List_block
  );
}
List_block.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Chips_block[FILENAME] = "src/lib/templates/blocks/chips-block.svelte";
function Chips_block($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { items, secId } = $$props;
      $$renderer2.push(`<ul class="b-chips svelte-1f2ow6p">`);
      push_element($$renderer2, "ul", 7, 0);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(items);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let item = each_array[$$index];
        $$renderer2.push(`<li class="svelte-1f2ow6p">`);
        push_element($$renderer2, "li", 9, 4);
        $$renderer2.push(`${escape_html(item.text)}</li>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></ul>`);
      pop_element();
    },
    Chips_block
  );
}
Chips_block.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Table_block[FILENAME] = "src/lib/templates/blocks/table-block.svelte";
function Table_block($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { items, secId } = $$props;
      const split = (text) => {
        const m = text.match(/^(.*?)\s*(?:—|–|\||:)\s+(.*)$/);
        return m && m[1] && m[2] ? [m[1], m[2]] : [text, null];
      };
      $$renderer2.push(`<div class="b-table svelte-15bxbp2" role="table">`);
      push_element($$renderer2, "div", 13, 0);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(items);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let item = each_array[$$index];
        const [label, value] = split(item.text);
        $$renderer2.push(`<div class="row svelte-15bxbp2" role="row" data-print-keep="">`);
        push_element($$renderer2, "div", 16, 4);
        if (value !== null) {
          $$renderer2.push(`<!--[0--><span class="label svelte-15bxbp2" role="cell">`);
          push_element($$renderer2, "span", 18, 8);
          $$renderer2.push(`${escape_html(label)}</span>`);
          pop_element();
          $$renderer2.push(` <span class="value svelte-15bxbp2" role="cell">`);
          push_element($$renderer2, "span", 19, 8);
          $$renderer2.push(`${escape_html(value)}</span>`);
          pop_element();
        } else {
          $$renderer2.push(`<!--[-1--><span class="label span svelte-15bxbp2" role="cell">`);
          push_element($$renderer2, "span", 21, 8);
          $$renderer2.push(`${escape_html(label)}</span>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
    },
    Table_block
  );
}
Table_block.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Entry_block[FILENAME] = "src/lib/templates/blocks/entry-block.svelte";
function Entry_block($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { sec, offset = 0 } = $$props;
      const rows = derived(() => entriesOf(sec));
      const structured = derived(() => sec.type === "list");
      $$renderer2.push(`<div class="b-entries svelte-1rmgnw2">`);
      push_element($$renderer2, "div", 10, 0);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(rows());
      for (let $$index_1 = 0, $$length = each_array.length; $$index_1 < $$length; $$index_1++) {
        let row = each_array[$$index_1];
        $$renderer2.push(`<div class="en svelte-1rmgnw2"${attr("data-preset-entry", structured() ? row.id : void 0)}>`);
        push_element($$renderer2, "div", 12, 4);
        if (!structured() || row.title || row.org || row.meta) {
          $$renderer2.push(`<!--[0--><div class="head svelte-1rmgnw2">`);
          push_element($$renderer2, "div", 19, 8);
          if (!structured() || row.title || row.org) {
            $$renderer2.push(`<!--[0--><p class="line svelte-1rmgnw2">`);
            push_element($$renderer2, "p", 21, 12);
            if (row.title) {
              $$renderer2.push(`<!--[0--><span class="title svelte-1rmgnw2">`);
              push_element($$renderer2, "span", 22, 29);
              $$renderer2.push(`${escape_html(row.title)}</span>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            if (row.title && row.org) {
              $$renderer2.push(`<!--[0--><span class="sep svelte-1rmgnw2" aria-hidden="true">`);
              push_element($$renderer2, "span", 23, 40);
              $$renderer2.push(`</span>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            if (row.org) {
              $$renderer2.push("<!--[0-->");
              if (row.href) {
                $$renderer2.push(`<!--[0--><a class="org svelte-1rmgnw2"${attr("href", row.href)} target="_blank">`);
                push_element($$renderer2, "a", 25, 30);
                $$renderer2.push(`${escape_html(row.org)}</a>`);
                pop_element();
              } else {
                $$renderer2.push(`<!--[-1--><span class="org svelte-1rmgnw2">`);
                push_element($$renderer2, "span", 25, 159);
                $$renderer2.push(`${escape_html(row.org)}</span>`);
                pop_element();
              }
              $$renderer2.push(`<!--]-->`);
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--></p>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> `);
          if (row.meta) {
            $$renderer2.push(`<!--[0--><p class="meta svelte-1rmgnw2">`);
            push_element($$renderer2, "p", 29, 24);
            $$renderer2.push(`${escape_html(row.meta)}</p>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (row.bullets.length) {
          $$renderer2.push(`<!--[0--><ul class="bul svelte-1rmgnw2">`);
          push_element($$renderer2, "ul", 33, 8);
          $$renderer2.push(`<!--[-->`);
          const each_array_1 = ensure_array_like(row.bullets);
          for (let j = 0, $$length2 = each_array_1.length; j < $$length2; j++) {
            let line = each_array_1[j];
            $$renderer2.push(`<li class="svelte-1rmgnw2">`);
            push_element($$renderer2, "li", 35, 12);
            $$renderer2.push(`${escape_html(line)}</li>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></ul>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (row.text) {
          $$renderer2.push(`<!--[0--><p class="desc svelte-1rmgnw2">`);
          push_element($$renderer2, "p", 39, 20);
          $$renderer2.push(`${escape_html(row.text)}</p>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (row.link) {
          $$renderer2.push(`<!--[0--><a class="org svelte-1rmgnw2"${attr("href", row.link.href)} target="_blank" rel="noopener noreferrer">`);
          push_element($$renderer2, "a", 40, 20);
          $$renderer2.push(`${escape_html(row.link.text)}</a>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
    },
    Entry_block
  );
}
Entry_block.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Photo_block[FILENAME] = "src/lib/templates/blocks/photo-block.svelte";
function Photo_block($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    },
    Photo_block
  );
}
Photo_block.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Divider_block[FILENAME] = "src/lib/templates/blocks/divider-block.svelte";
function Divider_block($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      $$renderer2.push(`<hr class="b-divider svelte-1xt4hz7"/>`);
      push_element($$renderer2, "hr", 1, 0);
      pop_element();
    },
    Divider_block
  );
}
Divider_block.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Section_block[FILENAME] = "src/lib/templates/blocks/section-block.svelte";
function Section_block($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { sec, tpl, region, sectionOffset, entryOffset, number } = $$props;
      const resolved = derived(() => renderTypeOf(sec, tpl));
      const type = derived(() => resolved().type);
      const title = derived(() => resumeTitle(sec, tpl.id));
      const showTitle = derived(() => !tpl.hideTitleFor?.includes(keyOf(sec)) && type() !== "divider");
      const items = derived(() => itemsOf(sec));
      const titleRule = derived(() => !!tpl.styles.sectionTitle.rule);
      const numbered = derived(() => !!tpl.styles.sectionTitle.numbered && number !== void 0);
      const columns = derived(() => tpl.styles.kinds?.[keyOf(sec)]?.columns ?? 1);
      $$renderer2.push(`<section${attr_class("sec svelte-fn7nw9", void 0, {
        "preset-chips": sec.type === "list" && !!sec.preset && type() === "chips"
      })}${attr("data-section", sec.id)}${attr("data-section-title", title())}${attr("data-page-break", sec.pageBreak ? "true" : void 0)}${attr_style(kindVars(tpl, region, keyOf(sec)))}>`);
      push_element($$renderer2, "section", 36, 0);
      if (showTitle()) {
        $$renderer2.push(`<!--[0--><h2${attr_class("sec-title svelte-fn7nw9", void 0, { "ruled": titleRule(), "numbered": numbered() })}>`);
        push_element($$renderer2, "h2", 47, 4);
        $$renderer2.push(`<span>`);
        push_element($$renderer2, "span", 48, 6);
        $$renderer2.push(`${escape_html(title())}</span>`);
        pop_element();
        $$renderer2.push(` `);
        if (numbered()) {
          $$renderer2.push(`<!--[0--><span class="no" aria-hidden="true">`);
          push_element($$renderer2, "span", 49, 20);
          $$renderer2.push(`${escape_html(String(number).padStart(2, "0"))}</span>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></h2>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (type() === "entry") {
        $$renderer2.push("<!--[0-->");
        Entry_block($$renderer2, { sec, offset: entryOffset });
      } else if (type() === "bullets") {
        $$renderer2.push("<!--[1-->");
        List_block($$renderer2, { items: items(), secId: sec.id, columns: columns() });
      } else if (type() === "numbered") {
        $$renderer2.push("<!--[2-->");
        List_block($$renderer2, {
          items: items(),
          ordered: true,
          secId: sec.id,
          columns: columns()
        });
      } else if (type() === "chips") {
        $$renderer2.push("<!--[3-->");
        Chips_block($$renderer2, { items: items(), secId: sec.id });
      } else if (type() === "table") {
        $$renderer2.push("<!--[4-->");
        Table_block($$renderer2, { items: items(), secId: sec.id });
      } else if (type() === "photo") {
        $$renderer2.push("<!--[5-->");
        Photo_block($$renderer2);
      } else if (type() === "divider") {
        $$renderer2.push("<!--[6-->");
        Divider_block($$renderer2);
      } else if (resolved().comma) {
        $$renderer2.push("<!--[7-->");
        Text_block($$renderer2, { text: "", secId: sec.id, items: items() });
      } else {
        $$renderer2.push("<!--[-1-->");
        Text_block($$renderer2, {
          text: textOf(sec, resolved().comma) || items().map((i) => i.text).join(", "),
          secId: sec.id
        });
      }
      $$renderer2.push(`<!--]--></section>`);
      pop_element();
    },
    Section_block
  );
}
Section_block.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Renderer[FILENAME] = "src/lib/templates/renderer.svelte";
function Renderer($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { config } = $$props;
      const PX_PER_PT = 96 / 72;
      const sectionOffset = derived(() => config.spacing.section * PX_PER_PT - 24);
      const entryOffset = derived(() => config.spacing.entry * PX_PER_PT - 12);
      const nestHeader = derived(() => config.regions.find((r) => r.position === "top" && r.besideColumn));
      const top = derived(() => config.regions.filter((r) => r.position === "top" && r !== nestHeader()));
      const columns = derived(() => config.regions.filter((r) => r.position !== "top"));
      const beside = derived(() => nestHeader() ? columns().find((r) => r.id === nestHeader().besideColumn) : void 0);
      const rest = derived(() => beside() ? columns().filter((r) => r !== beside()) : []);
      const restTotal = derived(() => rest().reduce((n, r) => n + (r.width ?? 0), 0));
      const all = derived(() => sectionsFor(config));
      const allHidden = derived(() => all().every((s) => s.hidden));
      const inRegion = (id) => all().filter((s) => {
        if (s.hidden || resolveRegion(s, config) !== id) return false;
        const r = renderTypeOf(s, config);
        return hasContent(s, r.type, r.comma);
      });
      const eff = (side, pts) => `calc(${pts}pt + var(--pad-${side}, 12mm) - 12mm)`;
      const numbers = derived(() => {
        const map = {};
        if (!config.styles.sectionTitle.numbered) return map;
        let n = 0;
        for (const r of config.regions) {
          if (r.accepts === false) continue;
          for (const s of inRegion(r.id)) {
            if (renderTypeOf(s, config).type === "divider" || config.hideTitleFor?.includes(keyOf(s))) continue;
            map[s.id] = ++n;
          }
        }
        return map;
      });
      const rootStyle = derived(() => [
        rootVars(config),
        `--tpl-mt:${eff("t", config.margin[0])}`,
        `--tpl-mr:${eff("r", config.margin[1])}`,
        `--tpl-mb:${eff("b", config.margin[2])}`,
        `--tpl-ml:${eff("l", config.margin[3])}`,
        config.bleed ? "--page-h:calc(297mm - 1mm)" : "--page-h:calc(297mm - var(--tpl-mt) - var(--tpl-mb) - 1mm)",
        // Bleed: cancel the sheet padding so regions touch the paper edge. Otherwise: margins only.
        config.bleed ? "margin:calc(-1 * var(--pad-t, 12mm)) calc(-1 * var(--pad-r, 12mm)) calc(-1 * var(--pad-b, 12mm)) calc(-1 * var(--pad-l, 12mm))" : "margin:calc(var(--tpl-mt) - var(--pad-t, 12mm)) calc(var(--tpl-mr) - var(--pad-r, 12mm)) calc(var(--tpl-mb) - var(--pad-b, 12mm)) calc(var(--tpl-ml) - var(--pad-l, 12mm))"
      ].join(";"));
      function padding(r) {
        const [pt_, pr, pb, pl] = r.padding;
        const edge = { t: false, r: false, b: false, l: false };
        if (config.bleed) {
          const firstTop = top()[0];
          const lastTop = top()[top().length - 1];
          if (r === nestHeader()) {
            edge.t = !top().length;
            edge.r = true;
          } else if (r.position === "top") {
            edge.t = r === firstTop;
            edge.l = edge.r = true;
            edge.b = !columns().length && r === lastTop;
          } else {
            edge.t = !top().length && !rest().includes(r);
            edge.b = true;
            edge.l = r === columns()[0];
            edge.r = r === columns()[columns().length - 1];
          }
        }
        const v = (n, e, side, m) => e ? `calc(${n}pt + ${eff(side, m)})` : `${n}pt`;
        return [
          v(pt_, edge.t, "t", config.margin[0]),
          v(pr, edge.r, "r", config.margin[1]),
          v(pb, edge.b, "b", config.margin[2]),
          v(pl, edge.l, "l", config.margin[3])
        ].join(" ");
      }
      const bgLayers = derived(() => {
        let left = 0;
        return columns().map((r) => {
          const layer = { r, left, width: r.width ?? 0 };
          left += r.width ?? 0;
          return layer;
        }).filter(({ r }) => r.background !== "transparent" || r.divider);
      });
      function layerStyle(l) {
        const parts = [
          `--bg-left:${l.left}%`,
          `--bg-w:${l.width}%`,
          `background:${l.r.background}`
        ];
        if (l.r.divider) parts.push(`border-${l.r.divider.side}:${l.r.divider.width}pt solid ${l.r.divider.color}`);
        return parts.join(";");
      }
      const opaqueTop = derived(() => columns().some((c) => c.background !== "transparent" || c.divider));
      function regionStyle(r, basis) {
        const bg = r.position === "top" && r.background === "transparent" && opaqueTop() ? config.paper : r.background;
        const parts = [
          regionVars(config, r),
          `background:${bg}`,
          `color:${r.text}`,
          `padding:${padding(r)}`
        ];
        if (r.position !== "top") parts.push(`flex:0 0 ${basis ?? r.width}%`);
        if (r.divider) parts.push(`border-${r.divider.side}:${r.divider.width}pt solid ${r.divider.color}`);
        return parts.join(";");
      }
      prevent_snippet_stringification(body);
      function body($$renderer3, r) {
        validate_snippet_args($$renderer3);
        if (r.identity) {
          $$renderer3.push(`<!--[0--><div class="id svelte-1jzp6t4">`);
          push_element($$renderer3, "div", 138, 6);
          if (config.features.photo && photo.src) ;
          else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]--> `);
          if (config.styles.name.inlineRole) {
            $$renderer3.push(`<!--[0--><h1 class="nm svelte-1jzp6t4">`);
            push_element($$renderer3, "h1", 141, 10);
            $$renderer3.push(`<span>`);
            push_element($$renderer3, "span", 142, 12);
            $$renderer3.push(`${escape_html(data.details.name)}</span>`);
            pop_element();
            if (data.details.role) {
              $$renderer3.push(`<!--[0--><span>`);
              push_element($$renderer3, "span", 142, 97);
              $$renderer3.push(`, ${escape_html(data.details.role)}</span>`);
              pop_element();
            } else {
              $$renderer3.push("<!--[-1-->");
            }
            $$renderer3.push(`<!--]--></h1>`);
            pop_element();
          } else {
            $$renderer3.push(`<!--[-1--><h1 class="nm svelte-1jzp6t4">`);
            push_element($$renderer3, "h1", 145, 10);
            $$renderer3.push(`${escape_html(data.details.name)}</h1>`);
            pop_element();
            $$renderer3.push(` `);
            if (data.details.role) {
              $$renderer3.push(`<!--[0--><p class="ro svelte-1jzp6t4">`);
              push_element($$renderer3, "p", 147, 12);
              $$renderer3.push(`${escape_html(data.details.role)}</p>`);
              pop_element();
            } else {
              $$renderer3.push("<!--[-1-->");
            }
            $$renderer3.push(`<!--]-->`);
          }
          $$renderer3.push(`<!--]--></div>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (r.accepts !== false) {
          $$renderer3.push(`<!--[0--><div class="stack svelte-1jzp6t4">`);
          push_element($$renderer3, "div", 153, 6);
          $$renderer3.push(`<!--[-->`);
          const each_array = ensure_array_like(inRegion(r.id));
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let sec = each_array[$$index];
            Section_block($$renderer3, {
              sec,
              tpl: config,
              region: r,
              sectionOffset: sectionOffset(),
              entryOffset: entryOffset(),
              number: numbers()[sec.id]
            });
          }
          $$renderer3.push(`<!--]--></div>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]-->`);
      }
      $$renderer2.push(`<div${attr_class("tpl svelte-1jzp6t4", void 0, { "bleed": config.bleed })}${attr("data-template", config.id)}${attr_style(rootStyle())}>`);
      push_element($$renderer2, "div", 130, 0);
      if (config.bleed) {
        $$renderer2.push(`<!--[0--><div class="paper-bg svelte-1jzp6t4" aria-hidden="true">`);
        push_element($$renderer2, "div", 163, 4);
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <!--[-->`);
      const each_array_1 = ensure_array_like(top());
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let r = each_array_1[$$index_1];
        $$renderer2.push(`<div class="rg top svelte-1jzp6t4"${attr("data-region", r.id)}${attr_style(regionStyle(r))}>`);
        push_element($$renderer2, "div", 167, 4);
        body($$renderer2, r);
        $$renderer2.push(`<!----></div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--> `);
      if (columns().length) {
        $$renderer2.push(`<!--[0--><div class="cols svelte-1jzp6t4">`);
        push_element($$renderer2, "div", 171, 4);
        $$renderer2.push(`<!--[-->`);
        const each_array_2 = ensure_array_like(bgLayers());
        for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
          let l = each_array_2[$$index_2];
          $$renderer2.push(`<div class="rg-bg svelte-1jzp6t4" aria-hidden="true"${attr_style(layerStyle(l))}>`);
          push_element($$renderer2, "div", 173, 8);
          $$renderer2.push(`</div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--> `);
        if (beside() && nestHeader()) {
          $$renderer2.push(`<!--[0--><div class="rg col svelte-1jzp6t4"${attr("data-region", beside().id)}${attr_style(regionStyle(beside()))}>`);
          push_element($$renderer2, "div", 176, 8);
          body($$renderer2, beside());
          $$renderer2.push(`<!----></div>`);
          pop_element();
          $$renderer2.push(` <div class="rest svelte-1jzp6t4"${attr_style(`flex:0 0 ${stringify(restTotal())}%`)}>`);
          push_element($$renderer2, "div", 177, 8);
          $$renderer2.push(`<div class="rg top svelte-1jzp6t4"${attr("data-region", nestHeader().id)}${attr_style(regionStyle(nestHeader()))}>`);
          push_element($$renderer2, "div", 178, 10);
          body($$renderer2, nestHeader());
          $$renderer2.push(`<!----></div>`);
          pop_element();
          $$renderer2.push(` <div class="cols svelte-1jzp6t4">`);
          push_element($$renderer2, "div", 179, 10);
          $$renderer2.push(`<!--[-->`);
          const each_array_3 = ensure_array_like(rest());
          for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
            let r = each_array_3[$$index_3];
            $$renderer2.push(`<div class="rg col svelte-1jzp6t4"${attr("data-region", r.id)}${attr_style(regionStyle(r, (r.width ?? 0) / restTotal() * 100))}>`);
            push_element($$renderer2, "div", 181, 14);
            body($$renderer2, r);
            $$renderer2.push(`<!----></div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        } else {
          $$renderer2.push(`<!--[-1--><!--[-->`);
          const each_array_4 = ensure_array_like(columns());
          for (let $$index_4 = 0, $$length = each_array_4.length; $$index_4 < $$length; $$index_4++) {
            let r = each_array_4[$$index_4];
            $$renderer2.push(`<div class="rg col svelte-1jzp6t4"${attr("data-region", r.id)}${attr_style(regionStyle(r))}>`);
            push_element($$renderer2, "div", 187, 10);
            body($$renderer2, r);
            $$renderer2.push(`<!----></div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]-->`);
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (allHidden()) {
        $$renderer2.push("<!--[0-->");
        Empty_preview($$renderer2);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
    },
    Renderer
  );
}
Renderer.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Resume[FILENAME] = "src/lib/templates/resume.svelte";
function Resume($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      const tpl = derived(activeTemplate);
      const Legacy = derived(() => tpl().kind === "legacy" ? LEGACY_COMPONENTS[tpl().id] : null);
      if (tpl().kind === "config") {
        $$renderer2.push("<!--[0-->");
        Renderer($$renderer2, { config: tpl() });
      } else if (Legacy()) {
        $$renderer2.push("<!--[1-->");
        if (Legacy()) {
          $$renderer2.push("<!--[-->");
          Legacy()($$renderer2, {});
          $$renderer2.push("<!--]-->");
        } else {
          $$renderer2.push("<!--[!-->");
          $$renderer2.push("<!--]-->");
        }
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    },
    Resume
  );
}
Resume.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
export {
  Resume as R,
  contactEntries as c,
  html as h,
  paper as p,
  removeContact as r,
  visibleContact as v
};
