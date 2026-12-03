import { c as hash, F as FILENAME, e as escape_html, a as ensure_array_like, b as attr, f as element, d as derived, g as attr_class, i as attr_style, s as stringify, j as clsx, k as bind_props, p as props_id } from "../../chunks/index.js";
import { b as data, n as normalizeContact, i as isStructuredLanguages, c as cardId, F as Fig_icon, r as resumeTitle, l as layout, e as icons, k as keyOf, f as renderTypeOf, p as photo, g as sectionsFor, h as setSectionRegion, j as setSectionDisplay, m as deleteSection, o as sectionById, q as editorTitle, t as isDisplayable, D as DISPLAY_OPTIONS, a as activeTemplate, C as CONTACT_META, u as ui, S as SPACING_LIMITS, v as FONT_FAMILIES, P as PRESETS, w as activePreset, s as session, x as resetBlocks, y as canNudge, z as docStyle } from "../../chunks/active.svelte.js";
import "clsx";
import { p as push_element, a as pop_element, v as validate_snippet_args } from "../../chunks/dev.js";
import { v as validate_dynamic_element_tag, a as validate_void_dynamic_element, p as prevent_snippet_stringification } from "../../chunks/root.js";
import { r as resolveRegion, a as acceptingRegions } from "../../chunks/registry.js";
import { p as page } from "../../chunks/index2.js";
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
const SECTION_PRESETS = [
  { key: "languages", title: "Languages", type: "chips", fields: [
    { key: "title", label: "Language", placeholder: "English" },
    { key: "level", label: "Level (optional)", placeholder: "Fluent" }
  ] },
  { key: "certifications", title: "Certifications", type: "entry", fields: [
    { key: "title", label: "Name" },
    { key: "org", label: "Issuer" },
    { key: "link", label: "Link (optional)", placeholder: "https://…" }
  ] },
  { key: "awards", title: "Awards", type: "entry", fields: [
    { key: "title", label: "Title" },
    { key: "org", label: "Issuer (optional)" },
    { key: "description", label: "Description (optional)", multiline: true }
  ] },
  { key: "volunteering", title: "Volunteering", type: "entry", fields: [
    { key: "title", label: "Role" },
    { key: "org", label: "Organization" },
    { key: "bullets", label: "Bullet points", placeholder: "One point per line", multiline: true }
  ] },
  { key: "publications", title: "Publications", type: "entry", fields: [
    { key: "title", label: "Title" },
    { key: "org", label: "Publisher" },
    { key: "link", label: "Link (optional)", placeholder: "https://…" }
  ] },
  { key: "references", title: "References", type: "entry", fields: [
    { key: "title", label: "Name" },
    { key: "org", label: "Job title and company" },
    { key: "contact", label: "Email or phone (optional)" },
    { key: "relationship", label: "Relationship (optional)" }
  ] },
  { key: "interests", title: "Interests", type: "chips" }
];
const sectionPreset = (key) => SECTION_PRESETS.find((p) => p.key === key);
function hexColor(value) {
  if (typeof value !== "string") return;
  const hex = value.trim().toLowerCase();
  if (/^#[0-9a-f]{6}$/.test(hex)) return hex;
  if (/^#[0-9a-f]{3}$/.test(hex)) return `#${[...hex.slice(1)].map((c) => c + c).join("")}`;
}
const rgb = (color2) => color2.match(/[\d.]+/g)?.slice(0, 3).map(Number) ?? [];
function computedHex(color2) {
  const channels = rgb(color2);
  return hexColor(color2) ?? (channels.length === 3 ? `#${channels.map((n) => Math.round(n).toString(16).padStart(2, "0")).join("")}` : "#000000");
}
function contrastRatio(color2, background) {
  const luminance = (v) => {
    const h = computedHex(v);
    return [0.2126, 0.7152, 0.0722].reduce((sum, weight, i) => {
      const c = parseInt(h.slice(1 + i * 2, 3 + i * 2), 16) / 255;
      return sum + weight * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    }, 0);
  };
  const a = luminance(color2), b = luminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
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
Confirm_dialog[FILENAME] = "src/lib/editor/confirm-dialog.svelte";
function Confirm_dialog($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let {
        open,
        title,
        message,
        confirmLabel = "Delete",
        onconfirm,
        oncancel
      } = $$props;
      if (open) {
        $$renderer2.push(`<!--[0--><div class="cv-dialog-scrim">`);
        push_element($$renderer2, "div", 21, 2);
        $$renderer2.push(`<div class="cv-dialog" role="alertdialog" aria-modal="true" aria-labelledby="dlg-title" aria-describedby="dlg-msg" tabindex="-1">`);
        push_element($$renderer2, "div", 22, 4);
        $$renderer2.push(`<h3 id="dlg-title">`);
        push_element($$renderer2, "h3", 31, 6);
        $$renderer2.push(`${escape_html(title)}</h3>`);
        pop_element();
        $$renderer2.push(` <p id="dlg-msg">`);
        push_element($$renderer2, "p", 32, 6);
        $$renderer2.push(`${escape_html(message)}</p>`);
        pop_element();
        $$renderer2.push(` <div class="cv-dialog-actions">`);
        push_element($$renderer2, "div", 33, 6);
        $$renderer2.push(`<button type="button" class="chip">`);
        push_element($$renderer2, "button", 34, 8);
        $$renderer2.push(`Cancel</button>`);
        pop_element();
        $$renderer2.push(` <button type="button" class="btn-danger">`);
        push_element($$renderer2, "button", 35, 8);
        $$renderer2.push(`${escape_html(confirmLabel)}</button>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    },
    Confirm_dialog
  );
}
Confirm_dialog.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
CollapsibleSection[FILENAME] = "src/lib/editor/CollapsibleSection.svelte";
function CollapsibleSection($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let {
        sectionId,
        title = "",
        icon,
        count,
        unit,
        defaultOpen = true,
        children
      } = $$props;
      let open = true;
      const sec = derived(() => sectionId ? sectionById(sectionId) : void 0);
      const shownTitle = derived(() => sec() ? editorTitle(sec()) : title);
      const tpl = derived(activeTemplate);
      const regions = derived(() => acceptingRegions(tpl()));
      const showRegion = derived(() => !!sec() && regions().length > 1);
      const showDisplay = derived(() => !!sec() && isDisplayable(sec(), tpl()));
      const displayOptions = derived(() => sec() && isStructuredLanguages(sec()) ? DISPLAY_OPTIONS.filter((o) => o.value === "chips" || o.value === "bullets") : DISPLAY_OPTIONS);
      const regionValue = derived(() => sec() ? resolveRegion(sec(), tpl()) : "");
      const displayValue = derived(() => sec() ? renderTypeOf(sec(), tpl()) : null);
      const displayCurrent = derived(() => !displayValue() ? "" : displayValue().comma ? "comma" : displayValue().type);
      const countLabel = derived(() => typeof count !== "number" ? "" : `${count} ${unit ? unit[count === 1 ? 0 : 1] : count === 1 ? "item" : "items"}`);
      let menuOpen = false;
      let confirmOpen = false;
      let dragging = false;
      let dragOver = false;
      $$renderer2.push(`<section${attr_class("ed-section", void 0, {
        "is-hidden": sec()?.hidden,
        "is-dragging": dragging,
        "is-dragover": dragOver
      })}${attr("id", sec() ? `sec-${sec().id}` : void 0)}>`);
      push_element($$renderer2, "section", 158, 0);
      $$renderer2.push(`<div class="ed-section-head">`);
      push_element($$renderer2, "div", 169, 2);
      $$renderer2.push(`<div class="ed-head-left ed-section-title">`);
      push_element($$renderer2, "div", 170, 4);
      if (sec()) {
        $$renderer2.push(`<!--[0--><button type="button" class="grip" draggable="true"${attr("aria-label", `Reorder ${stringify(shownTitle())}. Drag, or use the up and down arrow keys.`)}>`);
        push_element($$renderer2, "button", 172, 8);
        Fig_icon($$renderer2, { name: "grip" });
        $$renderer2.push(`<!----></button>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <span class="ed-section-icon">`);
      push_element($$renderer2, "span", 185, 6);
      Fig_icon($$renderer2, { name: icon });
      $$renderer2.push(`<!----></span>`);
      pop_element();
      $$renderer2.push(` `);
      if (sec()) {
        $$renderer2.push(`<!--[1--><button type="button" class="title-btn" title="Click to rename">`);
        push_element($$renderer2, "button", 201, 8);
        $$renderer2.push(`<span>`);
        push_element($$renderer2, "span", 202, 10);
        $$renderer2.push(`${escape_html(shownTitle())}</span>`);
        pop_element();
        $$renderer2.push(` <i class="i-tabler:pencil pencil" aria-hidden="true">`);
        push_element($$renderer2, "i", 203, 10);
        $$renderer2.push(`</i>`);
        pop_element();
        $$renderer2.push(`</button>`);
        pop_element();
      } else {
        $$renderer2.push(`<!--[-1--><span style="padding: 2px 6px;">`);
        push_element($$renderer2, "span", 206, 8);
        $$renderer2.push(`${escape_html(shownTitle())}</span>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--> `);
      if (countLabel()) {
        $$renderer2.push(`<!--[0--><span class="tag tag-sm">`);
        push_element($$renderer2, "span", 209, 22);
        $$renderer2.push(`${escape_html(countLabel())}</span>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (sec()?.hidden) {
        $$renderer2.push(`<!--[0--><span class="hidden-tag">`);
        push_element($$renderer2, "span", 210, 23);
        $$renderer2.push(`Hidden</span>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <button type="button" class="ed-head-toggle"${attr("aria-expanded", open)}${attr("aria-label", `${"Collapse"} ${stringify(shownTitle())}`)}>`);
      push_element($$renderer2, "button", 213, 4);
      $$renderer2.push(`</button>`);
      pop_element();
      $$renderer2.push(` `);
      if (sec()) {
        $$renderer2.push(`<!--[0--><button type="button" class="icon-btn"${attr("aria-pressed", sec().hidden)}${attr("aria-label", sec().hidden ? `Show ${shownTitle()} on the resume` : `Hide ${shownTitle()} from the resume`)}${attr("title", sec().hidden ? "Show section" : "Hide section")}>`);
        push_element($$renderer2, "button", 222, 6);
        $$renderer2.push(`<i${attr_class(clsx(sec().hidden ? "i-tabler:eye-off" : "i-tabler:eye"))}>`);
        push_element($$renderer2, "i", 230, 8);
        $$renderer2.push(`</i>`);
        pop_element();
        $$renderer2.push(`</button>`);
        pop_element();
        $$renderer2.push(` <div class="menu-wrap">`);
        push_element($$renderer2, "div", 233, 6);
        $$renderer2.push(`<button type="button" class="icon-btn" aria-haspopup="menu"${attr("aria-expanded", menuOpen)}${attr("aria-label", `${stringify(shownTitle())} options`)}>`);
        push_element($$renderer2, "button", 234, 8);
        $$renderer2.push(`<i class="i-tabler:dots">`);
        push_element($$renderer2, "i", 242, 10);
        $$renderer2.push(`</i>`);
        pop_element();
        $$renderer2.push(`</button>`);
        pop_element();
        $$renderer2.push(` `);
        {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <button type="button" class="icon-btn" tabindex="-1" aria-hidden="true">`);
      push_element($$renderer2, "button", 283, 4);
      Fig_icon($$renderer2, {
        name: "chevron-up",
        class: "ed-chevron"
      });
      $$renderer2.push(`<!----></button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      {
        $$renderer2.push(`<!--[0--><div class="ed-section-body">`);
        push_element($$renderer2, "div", 289, 4);
        if (sec() && (showRegion() || showDisplay())) {
          $$renderer2.push(`<!--[0--><div class="ed-options">`);
          push_element($$renderer2, "div", 291, 8);
          if (showRegion()) {
            $$renderer2.push(`<!--[0--><label class="ed-option">`);
            push_element($$renderer2, "label", 293, 12);
            $$renderer2.push(`<span>`);
            push_element($$renderer2, "span", 294, 14);
            $$renderer2.push(`Region</span>`);
            pop_element();
            $$renderer2.push(` `);
            $$renderer2.select(
              {
                class: "input",
                value: regionValue(),
                onchange: (e) => setSectionRegion(sec().id, e.currentTarget.value)
              },
              ($$renderer3) => {
                $$renderer3.push(`<!--[-->`);
                const each_array = ensure_array_like(regions());
                for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
                  let r = each_array[$$index];
                  $$renderer3.option({ value: r.id }, ($$renderer4) => {
                    push_element($$renderer4, "option", 300, 36);
                    $$renderer4.push(`${escape_html(r.label)}`);
                    pop_element();
                  });
                }
                $$renderer3.push(`<!--]-->`);
              }
            );
            $$renderer2.push(`</label>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> `);
          if (showDisplay()) {
            $$renderer2.push(`<!--[0--><label class="ed-option">`);
            push_element($$renderer2, "label", 305, 12);
            $$renderer2.push(`<span>`);
            push_element($$renderer2, "span", 306, 14);
            $$renderer2.push(`Display as</span>`);
            pop_element();
            $$renderer2.push(` `);
            $$renderer2.select(
              {
                class: "input",
                value: displayCurrent(),
                onchange: (e) => setSectionDisplay(sec().id, e.currentTarget.value)
              },
              ($$renderer3) => {
                $$renderer3.push(`<!--[-->`);
                const each_array_1 = ensure_array_like(displayOptions());
                for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
                  let o = each_array_1[$$index_1];
                  $$renderer3.option({ value: o.value }, ($$renderer4) => {
                    push_element($$renderer4, "option", 312, 43);
                    $$renderer4.push(`${escape_html(o.label)}`);
                    pop_element();
                  });
                }
                $$renderer3.push(`<!--]-->`);
              }
            );
            $$renderer2.push(`</label>`);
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
        children($$renderer2);
        $$renderer2.push(`<!----></div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></section>`);
      pop_element();
      $$renderer2.push(` `);
      if (sec()) {
        $$renderer2.push("<!--[0-->");
        Confirm_dialog($$renderer2, {
          open: confirmOpen,
          title: `Delete “${stringify(shownTitle())}”?`,
          message: sec().items.filter((i) => i.trim()).length ? `This permanently removes the section and its ${sec().items.filter((i) => i.trim()).length} bullet point(s).` : "This permanently removes the section.",
          onconfirm: () => {
            confirmOpen = false;
            deleteSection(sec().id);
          },
          oncancel: () => confirmOpen = false
        });
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    },
    CollapsibleSection
  );
}
CollapsibleSection.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Field[FILENAME] = "src/lib/editor/field.svelte";
function Field($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let {
        id,
        label,
        value = void 0,
        type = "text",
        placeholder = "",
        icon,
        multiline = false,
        rows = 4
      } = $$props;
      $$renderer2.push(`<div class="ed-field">`);
      push_element($$renderer2, "div", 28, 0);
      $$renderer2.push(`<label class="ed-label"${attr("for", id)}>`);
      push_element($$renderer2, "label", 29, 2);
      $$renderer2.push(`${escape_html(label)}</label>`);
      pop_element();
      $$renderer2.push(` <div${attr_class("ed-input-wrap", void 0, { "has-icon": !!icon, "is-multiline": multiline })}>`);
      push_element($$renderer2, "div", 30, 2);
      if (icon) {
        $$renderer2.push("<!--[0-->");
        Fig_icon($$renderer2, { name: icon, class: "ed-input-icon" });
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (multiline) {
        $$renderer2.push(`<!--[0--><textarea${attr("id", id)}${attr("rows", rows)}${attr("placeholder", placeholder)} class="input">`);
        push_element($$renderer2, "textarea", 33, 6);
        const $$body = escape_html(value);
        if ($$body) {
          $$renderer2.push(`${$$body}`);
        }
        $$renderer2.push(`</textarea>`);
        pop_element();
      } else {
        $$renderer2.push(`<!--[-1--><input${attr("id", id)}${attr("type", type)}${attr("placeholder", placeholder)} class="input"${attr("value", value)}/>`);
        push_element($$renderer2, "input", 35, 6);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      bind_props($$props, { value });
    },
    Field
  );
}
Field.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Contact[FILENAME] = "src/lib/editor/contact.svelte";
function Contact($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { sectionId } = $$props;
      const entries = derived(contactEntries);
      const shown = derived(() => visibleContact().length);
      const nameOf = (e) => e.kind === "custom" ? e.label?.trim() || "custom item" : CONTACT_META[e.kind].label;
      let menuOpen = false;
      let confirmId = null;
      const confirming = derived(() => entries().find((e) => e.id === confirmId));
      let dragId = null;
      let overId = null;
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        CollapsibleSection($$renderer3, {
          sectionId,
          title: "Contact",
          icon: "id-card",
          count: shown(),
          unit: ["item", "items"],
          defaultOpen: true,
          children: prevent_snippet_stringification(($$renderer4) => {
            if (entries().length === 0) {
              $$renderer4.push(`<!--[0--><p class="ed-empty">`);
              push_element($$renderer4, "p", 85, 4);
              $$renderer4.push(`No contact items. Add one below.</p>`);
              pop_element();
            } else {
              $$renderer4.push(`<!--[-1--><div class="ed-stack" style="margin-bottom: 12px;">`);
              push_element($$renderer4, "div", 87, 4);
              $$renderer4.push(`<!--[-->`);
              const each_array = ensure_array_like(entries());
              for (let i = 0, $$length = each_array.length; i < $$length; i++) {
                let e = each_array[i];
                const empty = e.kind === "custom" ? !(e.value ?? "").trim() : !(data.details[e.kind] ?? "").trim();
                $$renderer4.push(`<div${attr_class("contact-row svelte-pcv1kx", void 0, {
                  "is-hidden": e.hidden,
                  "is-dragging": dragId === e.id,
                  "is-dragover": overId === e.id && dragId !== e.id
                })}>`);
                push_element($$renderer4, "div", 91, 8);
                $$renderer4.push(`<button type="button" class="grip" draggable="true"${attr("aria-label", `Reorder ${stringify(nameOf(e))}. Drag, or use the up and down arrow keys.`)}>`);
                push_element($$renderer4, "button", 101, 10);
                Fig_icon($$renderer4, { name: "grip" });
                $$renderer4.push(`<!----></button>`);
                pop_element();
                $$renderer4.push(` <div class="contact-field svelte-pcv1kx">`);
                push_element($$renderer4, "div", 113, 10);
                if (e.kind === "custom") {
                  $$renderer4.push(`<!--[0--><div class="ed-grid">`);
                  push_element($$renderer4, "div", 115, 14);
                  Field($$renderer4, {
                    id: `contact-${stringify(e.id)}`,
                    label: "Label",
                    placeholder: "e.g. Telegram",
                    get value() {
                      return e.label;
                    },
                    set value($$value) {
                      e.label = $$value;
                      $$settled = false;
                    }
                  });
                  $$renderer4.push(`<!----> `);
                  Field($$renderer4, {
                    id: `contact-${stringify(e.id)}-value`,
                    label: "Value",
                    placeholder: "@handle",
                    get value() {
                      return e.value;
                    },
                    set value($$value) {
                      e.value = $$value;
                      $$settled = false;
                    }
                  });
                  $$renderer4.push(`<!----></div>`);
                  pop_element();
                } else {
                  $$renderer4.push("<!--[-1-->");
                  const m = CONTACT_META[e.kind];
                  Field($$renderer4, {
                    id: e.kind,
                    label: m.label,
                    type: m.type,
                    placeholder: m.placeholder,
                    icon: m.icon,
                    get value() {
                      return data.details[e.kind];
                    },
                    set value($$value) {
                      data.details[e.kind] = $$value;
                      $$settled = false;
                    }
                  });
                }
                $$renderer4.push(`<!--]--></div>`);
                pop_element();
                $$renderer4.push(` <button type="button" class="icon-btn"${attr("aria-pressed", e.hidden)}${attr("aria-label", e.hidden ? `Show ${nameOf(e)} on the resume` : `Hide ${nameOf(e)} from the resume`)}${attr("title", e.hidden ? "Show" : "Hide")}>`);
                push_element($$renderer4, "button", 132, 10);
                $$renderer4.push(`<i${attr_class(clsx(e.hidden ? "i-tabler:eye-off" : "i-tabler:eye"))}>`);
                push_element($$renderer4, "i", 140, 12);
                $$renderer4.push(`</i>`);
                pop_element();
                $$renderer4.push(`</button>`);
                pop_element();
                $$renderer4.push(` <button type="button" class="icon-btn is-danger"${attr("aria-label", `Delete ${stringify(nameOf(e))}`)} title="Delete">`);
                push_element($$renderer4, "button", 142, 10);
                $$renderer4.push(`<i class="i-mi:delete">`);
                push_element($$renderer4, "i", 149, 12);
                $$renderer4.push(`</i>`);
                pop_element();
                $$renderer4.push(`</button>`);
                pop_element();
                $$renderer4.push(` `);
                if (e.hidden && !empty) {
                  $$renderer4.push(`<!--[0--><span class="sr-only">`);
                  push_element($$renderer4, "span", 151, 34);
                  $$renderer4.push(`Hidden from the resume</span>`);
                  pop_element();
                } else {
                  $$renderer4.push("<!--[-1-->");
                }
                $$renderer4.push(`<!--]--></div>`);
                pop_element();
              }
              $$renderer4.push(`<!--]--></div>`);
              pop_element();
            }
            $$renderer4.push(`<!--]--> <div class="menu-wrap" style="display: flex;">`);
            push_element($$renderer4, "div", 157, 2);
            $$renderer4.push(`<button type="button" class="ed-add" aria-haspopup="menu"${attr("aria-expanded", menuOpen)}>`);
            push_element($$renderer4, "button", 158, 4);
            Fig_icon($$renderer4, { name: "plus-sm" });
            $$renderer4.push(`<!----> Add contact item</button>`);
            pop_element();
            $$renderer4.push(` `);
            {
              $$renderer4.push("<!--[-1-->");
            }
            $$renderer4.push(`<!--]--></div>`);
            pop_element();
          })
        });
        $$renderer3.push(`<!----> `);
        Confirm_dialog($$renderer3, {
          open: !!confirming(),
          title: `Delete “${stringify(confirming() ? nameOf(confirming()) : "")}”?`,
          message: "This removes the item and its value. You can add it back with “Add contact item”.",
          onconfirm: () => {
            if (confirmId) removeContact(confirmId);
            confirmId = null;
          },
          oncancel: () => confirmId = null
        });
        $$renderer3.push(`<!---->`);
      }
      do {
        $$settled = true;
        $$inner_renderer = $$renderer2.copy();
        $$render_inner($$inner_renderer);
      } while (!$$settled);
      $$renderer2.subsume($$inner_renderer);
    },
    Contact
  );
}
Contact.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Details[FILENAME] = "src/lib/editor/details.svelte";
function Details($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      const hasPhoto = derived(() => !!activeTemplate().features.photo);
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        CollapsibleSection($$renderer3, {
          title: "Personal Info",
          icon: "id-card",
          defaultOpen: true,
          children: prevent_snippet_stringification(($$renderer4) => {
            $$renderer4.push(`<div class="ed-grid">`);
            push_element($$renderer4, "div", 21, 2);
            Field($$renderer4, {
              id: "name",
              label: "Full name",
              placeholder: "Your full name",
              get value() {
                return data.details.name;
              },
              set value($$value) {
                data.details.name = $$value;
                $$settled = false;
              }
            });
            $$renderer4.push(`<!----> `);
            Field($$renderer4, {
              id: "role",
              label: "Role / title",
              placeholder: "e.g. Software Engineer",
              get value() {
                return data.details.role;
              },
              set value($$value) {
                data.details.role = $$value;
                $$settled = false;
              }
            });
            $$renderer4.push(`<!----> `);
            if (hasPhoto()) {
              $$renderer4.push(`<!--[0--><div class="ed-span-2" style="display: flex; align-items: center; gap: 8px;">`);
              push_element($$renderer4, "div", 26, 6);
              $$renderer4.push(`<label class="ed-add" style="cursor: pointer;">`);
              push_element($$renderer4, "label", 27, 8);
              $$renderer4.push(`Upload photo <input type="file" accept="image/*" class="sr-only"/>`);
              push_element($$renderer4, "input", 29, 10);
              pop_element();
              $$renderer4.push(`</label>`);
              pop_element();
              $$renderer4.push(` `);
              {
                $$renderer4.push("<!--[-1-->");
              }
              $$renderer4.push(`<!--]--></div>`);
              pop_element();
            } else {
              $$renderer4.push("<!--[-1-->");
            }
            $$renderer4.push(`<!--]--></div>`);
            pop_element();
          })
        });
      }
      do {
        $$settled = true;
        $$inner_renderer = $$renderer2.copy();
        $$render_inner($$inner_renderer);
      } while (!$$settled);
      $$renderer2.subsume($$inner_renderer);
    },
    Details
  );
}
Details.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
About[FILENAME] = "src/lib/editor/about.svelte";
function About($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        CollapsibleSection($$renderer3, {
          sectionId: "summary",
          icon: "about",
          defaultOpen: true,
          children: prevent_snippet_stringification(($$renderer4) => {
            Field($$renderer4, {
              id: "about",
              label: "Professional summary",
              multiline: true,
              rows: 4,
              placeholder: "Short summary about yourself",
              get value() {
                return data.details.about;
              },
              set value($$value) {
                data.details.about = $$value;
                $$settled = false;
              }
            });
          })
        });
      }
      do {
        $$settled = true;
        $$inner_renderer = $$renderer2.copy();
        $$render_inner($$inner_renderer);
      } while (!$$settled);
      $$renderer2.subsume($$inner_renderer);
    },
    About
  );
}
About.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Delete[FILENAME] = "src/lib/editor/delete.svelte";
function Delete($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { index, type } = $$props;
      $$renderer2.push(`<button type="button" class="icon-btn is-danger" aria-label="Remove item" title="Remove item">`);
      push_element($$renderer2, "button", 13, 0);
      $$renderer2.push(`<i class="i-mi:delete">`);
      push_element($$renderer2, "i", 20, 2);
      $$renderer2.push(`</i>`);
      pop_element();
      $$renderer2.push(`</button>`);
      pop_element();
    },
    Delete
  );
}
Delete.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Workexp[FILENAME] = "src/lib/editor/workexp.svelte";
function Workexp($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        CollapsibleSection($$renderer3, {
          sectionId: "experience",
          icon: "briefcase",
          count: data.workExp.length,
          unit: ["role", "roles"],
          children: prevent_snippet_stringification(($$renderer4) => {
            if (data.workExp.length === 0) {
              $$renderer4.push(`<!--[0--><p class="ed-empty">`);
              push_element($$renderer4, "p", 13, 4);
              $$renderer4.push(`No work experience added yet.</p>`);
              pop_element();
            } else {
              $$renderer4.push(`<!--[-1--><div class="ed-stack" style="margin-bottom: 12px;">`);
              push_element($$renderer4, "div", 15, 4);
              $$renderer4.push(`<!--[-->`);
              const each_array = ensure_array_like(data.workExp);
              for (let index = 0, $$length = each_array.length; index < $$length; index++) {
                each_array[index];
                $$renderer4.push(`<div class="ed-card">`);
                push_element($$renderer4, "div", 17, 8);
                $$renderer4.push(`<div class="ed-card-head">`);
                push_element($$renderer4, "div", 18, 10);
                $$renderer4.push(`<input class="ed-inline ed-inline-title" type="text" placeholder="Job title" aria-label="Job title"${attr("value", data.workExp[index].title)}/>`);
                push_element($$renderer4, "input", 19, 12);
                pop_element();
                $$renderer4.push(` <div class="ed-card-tools">`);
                push_element($$renderer4, "div", 26, 12);
                $$renderer4.push(`<input class="ed-inline ed-inline-meta ed-inline-date" type="text" placeholder="Jun 2022 – Present" aria-label="Date range"${attr("value", data.workExp[index].date)}/>`);
                push_element($$renderer4, "input", 27, 14);
                pop_element();
                $$renderer4.push(` `);
                Delete($$renderer4, { index, type: "workExp" });
                $$renderer4.push(`<!----></div>`);
                pop_element();
                $$renderer4.push(`</div>`);
                pop_element();
                $$renderer4.push(` <input class="ed-inline ed-inline-meta" type="text" placeholder="Company" aria-label="Company"${attr("value", data.workExp[index].company)}/>`);
                push_element($$renderer4, "input", 37, 10);
                pop_element();
                $$renderer4.push(` <div style="padding-top: 4px;">`);
                push_element($$renderer4, "div", 44, 10);
                Field($$renderer4, {
                  id: `we-desc-${stringify(index)}`,
                  label: "Highlights",
                  multiline: true,
                  rows: 4,
                  placeholder: "– Led a team of 4 engineers\n– Shipped feature X",
                  get value() {
                    return data.workExp[index].desc;
                  },
                  set value($$value) {
                    data.workExp[index].desc = $$value;
                    $$settled = false;
                  }
                });
                $$renderer4.push(`<!----> <p class="ed-hint">`);
                push_element($$renderer4, "p", 53, 12);
                $$renderer4.push(`One per line, each starting with “– ” or “- ”.</p>`);
                pop_element();
                $$renderer4.push(`</div>`);
                pop_element();
                $$renderer4.push(`</div>`);
                pop_element();
              }
              $$renderer4.push(`<!--]--></div>`);
              pop_element();
            }
            $$renderer4.push(`<!--]--> <button type="button" class="ed-add">`);
            push_element($$renderer4, "button", 60, 2);
            Fig_icon($$renderer4, { name: "plus-xs" });
            $$renderer4.push(`<!----> Add Experience</button>`);
            pop_element();
          })
        });
      }
      do {
        $$settled = true;
        $$inner_renderer = $$renderer2.copy();
        $$render_inner($$inner_renderer);
      } while (!$$settled);
      $$renderer2.subsume($$inner_renderer);
    },
    Workexp
  );
}
Workexp.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Project[FILENAME] = "src/lib/editor/project.svelte";
function Project($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        CollapsibleSection($$renderer3, {
          sectionId: "projects",
          icon: "folder",
          count: data.projects.length,
          children: prevent_snippet_stringification(($$renderer4) => {
            if (data.projects.length === 0) {
              $$renderer4.push(`<!--[0--><p class="ed-empty">`);
              push_element($$renderer4, "p", 13, 4);
              $$renderer4.push(`No projects added yet.</p>`);
              pop_element();
            } else {
              $$renderer4.push(`<!--[-1--><div class="ed-stack" style="margin-bottom: 12px;">`);
              push_element($$renderer4, "div", 15, 4);
              $$renderer4.push(`<!--[-->`);
              const each_array = ensure_array_like(data.projects);
              for (let index = 0, $$length = each_array.length; index < $$length; index++) {
                each_array[index];
                $$renderer4.push(`<div class="ed-card">`);
                push_element($$renderer4, "div", 17, 8);
                $$renderer4.push(`<div class="ed-card-head">`);
                push_element($$renderer4, "div", 18, 10);
                $$renderer4.push(`<input class="ed-inline ed-inline-title" type="text" placeholder="Project name" aria-label="Project name"${attr("value", data.projects[index].name)}/>`);
                push_element($$renderer4, "input", 19, 12);
                pop_element();
                $$renderer4.push(` `);
                Delete($$renderer4, { index, type: "projects" });
                $$renderer4.push(`<!----></div>`);
                pop_element();
                $$renderer4.push(` <div class="ed-grid" style="grid-template-columns: 1fr;">`);
                push_element($$renderer4, "div", 28, 10);
                Field($$renderer4, {
                  id: `project-link-${stringify(index)}`,
                  label: "Link",
                  type: "url",
                  placeholder: "https://github.com/...",
                  icon: "link-lg",
                  get value() {
                    return data.projects[index].link;
                  },
                  set value($$value) {
                    data.projects[index].link = $$value;
                    $$settled = false;
                  }
                });
                $$renderer4.push(`<!----> `);
                Field($$renderer4, {
                  id: `project-desc-${stringify(index)}`,
                  label: "Description",
                  multiline: true,
                  rows: 2,
                  placeholder: "Short summary of what it does and your impact",
                  get value() {
                    return data.projects[index].desc;
                  },
                  set value($$value) {
                    data.projects[index].desc = $$value;
                    $$settled = false;
                  }
                });
                $$renderer4.push(`<!----></div>`);
                pop_element();
                $$renderer4.push(`</div>`);
                pop_element();
              }
              $$renderer4.push(`<!--]--></div>`);
              pop_element();
            }
            $$renderer4.push(`<!--]--> <button type="button" class="ed-add">`);
            push_element($$renderer4, "button", 51, 2);
            Fig_icon($$renderer4, { name: "plus-xs" });
            $$renderer4.push(`<!----> Add project</button>`);
            pop_element();
          })
        });
      }
      do {
        $$settled = true;
        $$inner_renderer = $$renderer2.copy();
        $$render_inner($$inner_renderer);
      } while (!$$settled);
      $$renderer2.subsume($$inner_renderer);
    },
    Project
  );
}
Project.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Edu[FILENAME] = "src/lib/editor/edu.svelte";
function Edu($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      CollapsibleSection($$renderer2, {
        sectionId: "education",
        icon: "mortarboard",
        count: data.education.length,
        unit: ["school", "schools"],
        children: prevent_snippet_stringification(($$renderer3) => {
          if (data.education.length === 0) {
            $$renderer3.push(`<!--[0--><p class="ed-empty">`);
            push_element($$renderer3, "p", 12, 4);
            $$renderer3.push(`No education added yet.</p>`);
            pop_element();
          } else {
            $$renderer3.push(`<!--[-1--><div class="ed-stack" style="margin-bottom: 12px;">`);
            push_element($$renderer3, "div", 14, 4);
            $$renderer3.push(`<!--[-->`);
            const each_array = ensure_array_like(data.education);
            for (let index = 0, $$length = each_array.length; index < $$length; index++) {
              each_array[index];
              $$renderer3.push(`<div class="ed-card">`);
              push_element($$renderer3, "div", 16, 8);
              $$renderer3.push(`<div class="ed-card-head">`);
              push_element($$renderer3, "div", 17, 10);
              $$renderer3.push(`<input class="ed-inline ed-inline-title" type="text" placeholder="Institution" aria-label="Institution"${attr("value", data.education[index].institution)}/>`);
              push_element($$renderer3, "input", 18, 12);
              pop_element();
              $$renderer3.push(` <div class="ed-card-tools">`);
              push_element($$renderer3, "div", 25, 12);
              $$renderer3.push(`<input class="ed-inline ed-inline-meta ed-inline-date" type="text" placeholder="May 2018" aria-label="Date"${attr("value", data.education[index].date)}/>`);
              push_element($$renderer3, "input", 26, 14);
              pop_element();
              $$renderer3.push(` `);
              Delete($$renderer3, { index, type: "education" });
              $$renderer3.push(`<!----></div>`);
              pop_element();
              $$renderer3.push(`</div>`);
              pop_element();
              $$renderer3.push(` <input class="ed-inline ed-inline-meta" type="text" placeholder="Qualification" aria-label="Qualification"${attr("value", data.education[index].qualification)}/>`);
              push_element($$renderer3, "input", 36, 10);
              pop_element();
              $$renderer3.push(`</div>`);
              pop_element();
            }
            $$renderer3.push(`<!--]--></div>`);
            pop_element();
          }
          $$renderer3.push(`<!--]--> <button type="button" class="ed-add">`);
          push_element($$renderer3, "button", 48, 2);
          Fig_icon($$renderer3, { name: "plus-xs" });
          $$renderer3.push(`<!----> Add education</button>`);
          pop_element();
        })
      });
    },
    Edu
  );
}
Edu.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Skills[FILENAME] = "src/lib/editor/skills.svelte";
function Skills($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let editing = null;
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        CollapsibleSection($$renderer3, {
          sectionId: "skills",
          icon: "code",
          count: data.skills.length,
          children: prevent_snippet_stringification(($$renderer4) => {
            if (data.skills.length === 0) {
              $$renderer4.push(`<!--[0--><p class="ed-empty">`);
              push_element($$renderer4, "p", 22, 4);
              $$renderer4.push(`No skills added yet.</p>`);
              pop_element();
            } else {
              $$renderer4.push(`<!--[-1--><ul class="skill-chips">`);
              push_element($$renderer4, "ul", 24, 4);
              $$renderer4.push(`<!--[-->`);
              const each_array = ensure_array_like(data.skills);
              for (let index = 0, $$length = each_array.length; index < $$length; index++) {
                each_array[index];
                $$renderer4.push(`<li${attr_class("skill-chip", void 0, { "is-editing": editing === index })}>`);
                push_element($$renderer4, "li", 26, 8);
                $$renderer4.push(`<button type="button" class="skill-chip-icon"${attr("aria-label", `Edit SVG icon for ${stringify(data.skills[index].name || "this skill")}`)}${attr("aria-expanded", editing === index)}>`);
                push_element($$renderer4, "button", 27, 10);
                if (data.skills[index].icon) {
                  $$renderer4.push(`<!--[0--><span class="svg">`);
                  push_element($$renderer4, "span", 35, 14);
                  $$renderer4.push(`${html(data.skills[index].icon)}</span>`);
                  pop_element();
                } else {
                  $$renderer4.push(`<!--[-1--><span class="dot">`);
                  push_element($$renderer4, "span", 37, 14);
                  $$renderer4.push(`</span>`);
                  pop_element();
                }
                $$renderer4.push(`<!--]--></button>`);
                pop_element();
                $$renderer4.push(` <input class="skill-chip-name" type="text" placeholder="Skill" aria-label="Skill name"${attr_style(`width: ${stringify(Math.max(3, (data.skills[index].name?.length ?? 0) + 1))}ch;`)}${attr("value", data.skills[index].name)}/>`);
                push_element($$renderer4, "input", 40, 10);
                pop_element();
                $$renderer4.push(` <button type="button" class="skill-chip-x"${attr("aria-label", `Remove ${stringify(data.skills[index].name || "skill")}`)}>`);
                push_element($$renderer4, "button", 48, 10);
                Fig_icon($$renderer4, { name: "close" });
                $$renderer4.push(`<!----></button>`);
                pop_element();
                $$renderer4.push(`</li>`);
                pop_element();
              }
              $$renderer4.push(`<!--]--></ul>`);
              pop_element();
              $$renderer4.push(` `);
              {
                $$renderer4.push(`<!--[-1--><p class="ed-hint" style="margin: -4px 0 12px;">`);
                push_element($$renderer4, "p", 70, 6);
                $$renderer4.push(`Click a dot to set a custom SVG icon.</p>`);
                pop_element();
              }
              $$renderer4.push(`<!--]-->`);
            }
            $$renderer4.push(`<!--]--> <button type="button" class="ed-add">`);
            push_element($$renderer4, "button", 74, 2);
            Fig_icon($$renderer4, { name: "plus-md" });
            $$renderer4.push(`<!----> Add skill</button>`);
            pop_element();
          })
        });
      }
      do {
        $$settled = true;
        $$inner_renderer = $$renderer2.copy();
        $$render_inner($$inner_renderer);
      } while (!$$settled);
      $$renderer2.subsume($$inner_renderer);
    },
    Skills
  );
}
Skills.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Preset_entries[FILENAME] = "src/lib/editor/preset-entries.svelte";
function Preset_entries($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { sec, preset } = $$props;
      const dated = derived(() => preset.type === "entry");
      const noun = derived(() => preset.key === "languages" ? "language" : "entry");
      const fieldId = (id, key) => `${sec.id}-${id}-${key}`;
      let dragId = null;
      let overId = null;
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        $$renderer3.push(`<div class="ed-stack">`);
        push_element($$renderer3, "div", 56, 0);
        if (dated()) {
          $$renderer3.push(`<!--[0--><div class="toggle-row">`);
          push_element($$renderer3, "div", 58, 4);
          $$renderer3.push(`<span>`);
          push_element($$renderer3, "span", 59, 6);
          $$renderer3.push(`Show date</span>`);
          pop_element();
          $$renderer3.push(` <button type="button" class="switch" role="switch" aria-label="Show date"${attr("aria-checked", sec.showDate !== false)}>`);
          push_element($$renderer3, "button", 60, 6);
          $$renderer3.push(`</button>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> <!--[-->`);
        const each_array = ensure_array_like(sec.entries ?? []);
        for (let i = 0, $$length = each_array.length; i < $$length; i++) {
          let entry = each_array[i];
          $$renderer3.push(`<div${attr_class("ed-card svelte-83qe1n", void 0, {
            "dragging": dragId === entry.id,
            "dragover": overId === entry.id && dragId !== entry.id
          })}>`);
          push_element($$renderer3, "div", 73, 4);
          $$renderer3.push(`<div class="ed-card-head">`);
          push_element($$renderer3, "div", 83, 6);
          $$renderer3.push(`<div class="ed-card-tools">`);
          push_element($$renderer3, "div", 84, 8);
          $$renderer3.push(`<button type="button" class="grip" draggable="true"${attr("aria-label", `Reorder ${noun()} ${stringify(i + 1)}. Drag, or use the up and down arrow keys.`)}>`);
          push_element($$renderer3, "button", 85, 10);
          Fig_icon($$renderer3, { name: "grip" });
          $$renderer3.push(`<!----></button>`);
          pop_element();
          $$renderer3.push(` <span class="ed-label">`);
          push_element($$renderer3, "span", 98, 10);
          $$renderer3.push(`${escape_html(noun())} ${escape_html(i + 1)}</span>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
          $$renderer3.push(` <button type="button" class="icon-btn is-danger"${attr("aria-label", `Remove ${noun()} ${stringify(i + 1)}`)}>`);
          push_element($$renderer3, "button", 100, 8);
          $$renderer3.push(`<i class="i-mi:delete">`);
          push_element($$renderer3, "i", 103, 9);
          $$renderer3.push(`</i>`);
          pop_element();
          $$renderer3.push(`</button>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
          $$renderer3.push(` <!--[-->`);
          const each_array_1 = ensure_array_like(preset.fields ?? []);
          for (let $$index = 0, $$length2 = each_array_1.length; $$index < $$length2; $$index++) {
            let field = each_array_1[$$index];
            Field($$renderer3, {
              id: fieldId(entry.id, field.key),
              label: field.label,
              placeholder: field.placeholder,
              multiline: field.multiline,
              rows: 3,
              get value() {
                return entry[field.key];
              },
              set value($$value) {
                entry[field.key] = $$value;
                $$settled = false;
              }
            });
          }
          $$renderer3.push(`<!--]--> `);
          if (dated()) {
            $$renderer3.push("<!--[0-->");
            Field($$renderer3, {
              id: fieldId(entry.id, "date"),
              label: preset.key === "volunteering" ? "Date range (optional)" : "Date (optional)",
              placeholder: preset.key === "volunteering" ? "2022 - 2024" : "Jun 2023",
              get value() {
                return entry.date;
              },
              set value($$value) {
                entry.date = $$value;
                $$settled = false;
              }
            });
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]--></div>`);
          pop_element();
        }
        $$renderer3.push(`<!--]--> <button type="button" class="ed-add">`);
        push_element($$renderer3, "button", 126, 2);
        Fig_icon($$renderer3, { name: "plus-sm" });
        $$renderer3.push(`<!----> Add ${escape_html(noun())}</button>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
      }
      do {
        $$settled = true;
        $$inner_renderer = $$renderer2.copy();
        $$render_inner($$inner_renderer);
      } while (!$$settled);
      $$renderer2.subsume($$inner_renderer);
    },
    Preset_entries
  );
}
Preset_entries.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
List_section[FILENAME] = "src/lib/editor/list-section.svelte";
function List_section($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { sectionId } = $$props;
      const sec = derived(() => sectionById(sectionId));
      const type = derived(() => sec()?.contentType ?? "text");
      const preset = derived(() => sectionPreset(sec()?.preset));
      const isRows = derived(() => !["text", "divider", "photo"].includes(type()));
      const filled = derived(() => sec() ? sec().items.filter((i) => i.trim()).length : 0);
      const WORDS = {
        bullets: {
          one: "point",
          many: "points",
          placeholder: "Bullet point",
          add: "Add bullet point"
        },
        numbered: {
          one: "item",
          many: "items",
          placeholder: "List item",
          add: "Add item"
        },
        chips: {
          one: "chip",
          many: "chips",
          placeholder: "e.g. English",
          add: "Add chip"
        },
        table: {
          one: "row",
          many: "rows",
          placeholder: "Label — value",
          add: "Add row"
        }
      };
      const w = derived(() => sec()?.preset === "interests" ? {
        one: "interest",
        many: "interests",
        placeholder: "e.g. Photography",
        add: "Add interest"
      } : WORDS[type()] ?? WORDS.bullets);
      if (sec()) {
        $$renderer2.push("<!--[0-->");
        CollapsibleSection($$renderer2, {
          sectionId,
          icon: "bullet-handle",
          count: sec().entries?.length ?? (isRows() ? filled() : void 0),
          unit: sec().entries ? preset()?.key === "languages" ? ["language", "languages"] : ["entry", "entries"] : isRows() ? [w().one, w().many] : void 0,
          children: prevent_snippet_stringification(($$renderer3) => {
            if (sec().entries && preset()?.fields) {
              $$renderer3.push("<!--[0-->");
              Preset_entries($$renderer3, { sec: sec(), preset: preset() });
            } else if (type() === "text") {
              $$renderer3.push(`<!--[1--><textarea class="input" rows="4" placeholder="Write a short paragraph"${attr("aria-label", `${stringify(sec().title ?? sec().defaultTitle)} text`)}>`);
              push_element($$renderer3, "textarea", 77, 6);
              const $$body = escape_html(sec().items[0]);
              if ($$body) {
                $$renderer3.push(`${$$body}`);
              }
              $$renderer3.push(`</textarea>`);
              pop_element();
            } else if (type() === "divider") {
              $$renderer3.push(`<!--[2--><p class="ed-hint" style="margin: 0;">`);
              push_element($$renderer3, "p", 86, 6);
              $$renderer3.push(`A horizontal rule. It has no content; use the eye icon to hide it.</p>`);
              pop_element();
            } else if (type() === "photo") {
              $$renderer3.push(`<!--[3--><p class="ed-hint" style="margin: 0;">`);
              push_element($$renderer3, "p", 88, 6);
              $$renderer3.push(`Shows your profile photo. Upload it from Personal Info.</p>`);
              pop_element();
            } else {
              $$renderer3.push("<!--[-1-->");
              if (sec().items.length === 0) {
                $$renderer3.push(`<!--[0--><p class="ed-empty">`);
                push_element($$renderer3, "p", 91, 8);
                $$renderer3.push(`Nothing here yet.</p>`);
                pop_element();
              } else {
                $$renderer3.push(`<!--[-1--><div class="ed-stack" style="margin-bottom: 12px;">`);
                push_element($$renderer3, "div", 93, 8);
                $$renderer3.push(`<!--[-->`);
                const each_array = ensure_array_like(sec().items);
                for (let i = 0, $$length = each_array.length; i < $$length; i++) {
                  each_array[i];
                  $$renderer3.push(`<div class="bullet-row">`);
                  push_element($$renderer3, "div", 95, 12);
                  $$renderer3.push(`<input class="input" type="text"${attr("placeholder", w().placeholder)}${attr("aria-label", `${stringify(w().placeholder)} ${stringify(i + 1)}`)}${attr("value", sec().items[i])}/>`);
                  push_element($$renderer3, "input", 96, 14);
                  pop_element();
                  $$renderer3.push(` <button type="button" class="icon-btn is-danger"${attr("aria-label", `Remove ${stringify(w().placeholder.toLowerCase())} ${stringify(i + 1)}`)}>`);
                  push_element($$renderer3, "button", 106, 14);
                  $$renderer3.push(`<i class="i-mi:delete">`);
                  push_element($$renderer3, "i", 107, 16);
                  $$renderer3.push(`</i>`);
                  pop_element();
                  $$renderer3.push(`</button>`);
                  pop_element();
                  $$renderer3.push(`</div>`);
                  pop_element();
                }
                $$renderer3.push(`<!--]--></div>`);
                pop_element();
              }
              $$renderer3.push(`<!--]--> <button type="button" class="ed-add">`);
              push_element($$renderer3, "button", 114, 6);
              Fig_icon($$renderer3, { name: "plus-sm" });
              $$renderer3.push(`<!----> ${escape_html(w().add)}</button>`);
              pop_element();
            }
            $$renderer3.push(`<!--]-->`);
          })
        });
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    },
    List_section
  );
}
List_section.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Add_section[FILENAME] = "src/lib/editor/add-section.svelte";
function Add_section($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let open = false;
      $$renderer2.push(`<div class="menu-wrap" style="display: flex;">`);
      push_element($$renderer2, "div", 83, 0);
      $$renderer2.push(`<button type="button" class="ed-add" style="height: 40px;" aria-haspopup="menu"${attr("aria-expanded", open)}>`);
      push_element($$renderer2, "button", 84, 2);
      Fig_icon($$renderer2, { name: "plus-md" });
      $$renderer2.push(`<!----> Add section</button>`);
      pop_element();
      $$renderer2.push(` `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    },
    Add_section
  );
}
Add_section.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Editor[FILENAME] = "src/lib/editor/index.svelte";
function Editor($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      const tpl = derived(activeTemplate);
      const isTile = derived(() => page.url.searchParams.get("theme") === "tile");
      $$renderer2.push(`<div class="panel-body">`);
      push_element($$renderer2, "div", 19, 0);
      Details($$renderer2);
      $$renderer2.push(`<!----> `);
      if (!tpl().features.contact) {
        $$renderer2.push("<!--[0-->");
        Contact($$renderer2, {});
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (isTile()) {
        $$renderer2.push(`<!--[0--><p class="ed-hint" style="margin: 0;">`);
        push_element($$renderer2, "p", 28, 4);
        $$renderer2.push(`Tile uses a fixed layout: built-in sections keep their position and name. Typography, spacing and added sections still apply.</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <!--[-->`);
      const each_array = ensure_array_like(sectionsFor(tpl()));
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let sec = each_array[$$index];
        if (sec.type === "contact") {
          $$renderer2.push("<!--[0-->");
          Contact($$renderer2, { sectionId: sec.id });
        } else if (sec.type === "summary") {
          $$renderer2.push("<!--[1-->");
          About($$renderer2);
        } else if (sec.type === "experience") {
          $$renderer2.push("<!--[2-->");
          Workexp($$renderer2);
        } else if (sec.type === "education") {
          $$renderer2.push("<!--[3-->");
          Edu($$renderer2);
        } else if (sec.type === "skills") {
          $$renderer2.push("<!--[4-->");
          Skills($$renderer2);
        } else if (sec.type === "projects") {
          $$renderer2.push("<!--[5-->");
          Project($$renderer2);
        } else {
          $$renderer2.push("<!--[-1-->");
          List_section($$renderer2, { sectionId: sec.id });
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]--> `);
      Add_section($$renderer2);
      $$renderer2.push(`<!----></div>`);
      pop_element();
    },
    Editor
  );
}
Editor.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Panel_header[FILENAME] = "src/lib/ui/panel-header.svelte";
function Panel_header($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      $$renderer2.push(`<header class="panel-header">`);
      push_element($$renderer2, "header", 5, 0);
      $$renderer2.push(`<h2 class="panel-title">`);
      push_element($$renderer2, "h2", 6, 2);
      Fig_icon($$renderer2, { name: "doc-lines" });
      $$renderer2.push(`<!----> <span>`);
      push_element($$renderer2, "span", 8, 4);
      $$renderer2.push(`Curriculum Vitae</span>`);
      pop_element();
      $$renderer2.push(` <span class="tag">`);
      push_element($$renderer2, "span", 9, 4);
      $$renderer2.push(`A4</span>`);
      pop_element();
      $$renderer2.push(`</h2>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
    },
    Panel_header
  );
}
Panel_header.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Status_bar[FILENAME] = "src/lib/ui/status-bar.svelte";
function Status_bar($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      $$renderer2.push(`<footer class="statusbar">`);
      push_element($$renderer2, "footer", 5, 0);
      $$renderer2.push(`<span style="display: flex; align-items: center; gap: 8px;">`);
      push_element($$renderer2, "span", 6, 2);
      $$renderer2.push(`<span class="dot" aria-hidden="true">`);
      push_element($$renderer2, "span", 7, 4);
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(` Offline · stays in your browser</span>`);
      pop_element();
      $$renderer2.push(` <span style="display: flex; align-items: center; gap: 6px;">`);
      push_element($$renderer2, "span", 10, 2);
      $$renderer2.push(`<img src="/assets/keyboard.svg" alt="Command" width="18.9014" height="14.9014" style="filter: var(--kbd-filter);"/>`);
      push_element($$renderer2, "img", 11, 4);
      pop_element();
      $$renderer2.push(` <span>`);
      push_element($$renderer2, "span", 18, 4);
      $$renderer2.push(`+</span>`);
      pop_element();
      $$renderer2.push(` <kbd class="kbd">`);
      push_element($$renderer2, "kbd", 19, 4);
      $$renderer2.push(`P</kbd>`);
      pop_element();
      $$renderer2.push(` <span style="padding-left: 4px; font-size: 10px; line-height: 15px;">`);
      push_element($$renderer2, "span", 20, 4);
      $$renderer2.push(`export PDF</span>`);
      pop_element();
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(`</footer>`);
      pop_element();
    },
    Status_bar
  );
}
Status_bar.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Canvas_controls[FILENAME] = "src/lib/ui/canvas-controls.svelte";
function Canvas_controls($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { canvas = null } = $$props;
      const MIN = 30;
      const MAX = 100;
      $$renderer2.push(`<div class="pill hide-on-mobile" role="group" aria-label="Preview controls">`);
      push_element($$renderer2, "div", 33, 0);
      $$renderer2.push(`<button type="button" class="pill-btn" aria-label="Zoom out"${attr("disabled", ui.viewScale <= MIN, true)}>`);
      push_element($$renderer2, "button", 34, 2);
      Fig_icon($$renderer2, { name: "minus" });
      $$renderer2.push(`<!----></button>`);
      pop_element();
      $$renderer2.push(` <span class="pill-value" aria-live="polite">`);
      push_element($$renderer2, "span", 37, 2);
      $$renderer2.push(`${escape_html(ui.viewScale)}%</span>`);
      pop_element();
      $$renderer2.push(` <button type="button" class="pill-btn" aria-label="Zoom in"${attr("disabled", ui.viewScale >= MAX, true)}>`);
      push_element($$renderer2, "button", 38, 2);
      Fig_icon($$renderer2, { name: "plus-xs" });
      $$renderer2.push(`<!----></button>`);
      pop_element();
      $$renderer2.push(` <span class="pill-sep" aria-hidden="true">`);
      push_element($$renderer2, "span", 41, 2);
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(` <button type="button" class="pill-btn wide">`);
      push_element($$renderer2, "button", 42, 2);
      Fig_icon($$renderer2, { name: "fit-page" });
      $$renderer2.push(`<!----> Fit Page</button>`);
      pop_element();
      $$renderer2.push(` <span class="pill-sep" aria-hidden="true">`);
      push_element($$renderer2, "span", 46, 2);
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(` <span style="padding: 0 4px;">`);
      push_element($$renderer2, "span", 47, 2);
      $$renderer2.push(`${escape_html(paper.pages)} ${escape_html("page")}</span>`);
      pop_element();
      $$renderer2.push(` <span class="pill-badge">`);
      push_element($$renderer2, "span", 48, 2);
      $$renderer2.push(`Strict Margins</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
    },
    Canvas_controls
  );
}
Canvas_controls.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Customize_drawer[FILENAME] = "src/lib/ui/customize-drawer.svelte";
function Customize_drawer($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      const tpl = derived(activeTemplate);
      const fontOn = (key) => layout.fontFamily === key || tpl().kind === "legacy" && layout.fontFamily === "template" && key === "instrument-sans";
      let advancedOpen = false;
      let confirmResetEdits = false;
      const FONT_KEYS = Object.keys(FONT_FAMILIES);
      const SIZES = [["small", "Small"], ["medium", "Medium"], ["large", "Large"]];
      const PRESET_LABELS = [
        ["compact", "Compact"],
        ["normal", "Normal"],
        ["relaxed", "Relaxed"]
      ];
      const preset = derived(activePreset);
      const overflow = derived(() => paper.pages > 1);
      const hasBlockEdits = derived(() => Object.keys(layout.blocks).length > 0 || Object.keys(layout.gaps).length > 0);
      const isBase = (k) => layout.spacing[k] === PRESETS[layout.basePreset][k];
      prevent_snippet_stringification(row);
      function row($$renderer3, label, key, unit) {
        validate_snippet_args($$renderer3);
        const [min, max, step] = SPACING_LIMITS[key];
        $$renderer3.push(`<div class="adv-row">`);
        push_element($$renderer3, "div", 43, 2);
        $$renderer3.push(`<label class="lbl"${attr("for", `adv-${stringify(key)}`)}>`);
        push_element($$renderer3, "label", 44, 4);
        $$renderer3.push(`${escape_html(label)}</label>`);
        pop_element();
        $$renderer3.push(` <span class="lbl">`);
        push_element($$renderer3, "span", 45, 4);
        $$renderer3.push(`${escape_html(unit)}</span>`);
        pop_element();
        $$renderer3.push(` <div class="adv-ctl">`);
        push_element($$renderer3, "div", 46, 4);
        $$renderer3.push(`<input type="range"${attr("min", min)}${attr("max", max)}${attr("step", step)}${attr("value", layout.spacing[key])}${attr("aria-label", `${stringify(label)} slider`)}/>`);
        push_element($$renderer3, "input", 47, 6);
        pop_element();
        $$renderer3.push(` <input${attr("id", `adv-${stringify(key)}`)} class="num" type="number"${attr("min", min)}${attr("max", max)}${attr("step", step)}${attr("value", layout.spacing[key])}/>`);
        push_element($$renderer3, "input", 54, 6);
        pop_element();
        $$renderer3.push(` <button type="button" class="icon-btn" style="width: 24px; height: 24px;"${attr("aria-label", `Reset ${stringify(label)}`)} title="Reset"${attr("disabled", isBase(key), true)}>`);
        push_element($$renderer3, "button", 62, 6);
        $$renderer3.push(`<i class="i-tabler:restore">`);
        push_element($$renderer3, "i", 71, 8);
        $$renderer3.push(`</i>`);
        pop_element();
        $$renderer3.push(`</button>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
      }
      $$renderer2.push(`<aside${attr_class("drawer edit-chrome no-print", void 0, { "is-open": session.drawer })} aria-label="Customize resume" id="customize-panel"${attr("inert", true, true)}>`);
      push_element($$renderer2, "aside", 77, 0);
      $$renderer2.push(`<header class="drawer-head">`);
      push_element($$renderer2, "header", 84, 2);
      $$renderer2.push(`<h2 class="panel-title" style="font-size: 18px;">`);
      push_element($$renderer2, "h2", 85, 4);
      Fig_icon($$renderer2, { name: "sliders" });
      $$renderer2.push(`<!----> <span>`);
      push_element($$renderer2, "span", 87, 6);
      $$renderer2.push(`Customize</span>`);
      pop_element();
      $$renderer2.push(`</h2>`);
      pop_element();
      $$renderer2.push(` <span style="display: flex; align-items: center; gap: 8px;">`);
      push_element($$renderer2, "span", 89, 4);
      if (overflow()) {
        $$renderer2.push(`<!--[0--><span class="warn-chip" role="status">`);
        push_element($$renderer2, "span", 91, 8);
        $$renderer2.push(`<i class="i-tabler:alert-triangle" aria-hidden="true">`);
        push_element($$renderer2, "i", 92, 10);
        $$renderer2.push(`</i>`);
        pop_element();
        $$renderer2.push(` Content exceeds 1 page</span>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <button type="button" class="icon-btn" aria-label="Close customize panel">`);
      push_element($$renderer2, "button", 96, 6);
      Fig_icon($$renderer2, { name: "close", scale: 1.4 });
      $$renderer2.push(`<!----></button>`);
      pop_element();
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` <div class="drawer-body scrollbar">`);
      push_element($$renderer2, "div", 108, 2);
      $$renderer2.push(`<section class="group" aria-labelledby="g-type">`);
      push_element($$renderer2, "section", 110, 4);
      $$renderer2.push(`<h3 class="group-title" id="g-type" style="margin: 0;">`);
      push_element($$renderer2, "h3", 111, 6);
      $$renderer2.push(`Typography</h3>`);
      pop_element();
      $$renderer2.push(` <div>`);
      push_element($$renderer2, "div", 113, 6);
      $$renderer2.push(`<p class="sub-label" id="lbl-font">`);
      push_element($$renderer2, "p", 114, 8);
      $$renderer2.push(`Font family</p>`);
      pop_element();
      $$renderer2.push(` <div class="font-cards" role="radiogroup" aria-labelledby="lbl-font">`);
      push_element($$renderer2, "div", 115, 8);
      if (tpl().kind === "config") {
        $$renderer2.push(`<!--[0--><button type="button" role="radio" class="font-card" style="grid-column: 1 / -1;"${attr("aria-checked", layout.fontFamily === "template")}>`);
        push_element($$renderer2, "button", 117, 12);
        $$renderer2.push(`<span class="aa"${attr_style(`font-family: ${stringify(tpl().fonts.heading)};`)} aria-hidden="true">`);
        push_element($$renderer2, "span", 125, 14);
        $$renderer2.push(`Aa</span>`);
        pop_element();
        $$renderer2.push(` <span class="nm">`);
        push_element($$renderer2, "span", 126, 14);
        $$renderer2.push(`Template default · ${escape_html(tpl().name)}</span>`);
        pop_element();
        $$renderer2.push(`</button>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <!--[-->`);
      const each_array = ensure_array_like(FONT_KEYS);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let key = each_array[$$index];
        $$renderer2.push(`<button type="button" role="radio" class="font-card"${attr("aria-checked", fontOn(key))}>`);
        push_element($$renderer2, "button", 130, 12);
        $$renderer2.push(`<span class="aa"${attr_style(`font-family: ${stringify(FONT_FAMILIES[key].css)};`)} aria-hidden="true">`);
        push_element($$renderer2, "span", 137, 14);
        $$renderer2.push(`Aa</span>`);
        pop_element();
        $$renderer2.push(` <span class="nm">`);
        push_element($$renderer2, "span", 138, 14);
        $$renderer2.push(`${escape_html(FONT_FAMILIES[key].label)}</span>`);
        pop_element();
        $$renderer2.push(`</button>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div>`);
      push_element($$renderer2, "div", 144, 6);
      $$renderer2.push(`<p class="sub-label" id="lbl-size">`);
      push_element($$renderer2, "p", 145, 8);
      $$renderer2.push(`Font size</p>`);
      pop_element();
      $$renderer2.push(` <div class="seg seg-fill" role="group" aria-labelledby="lbl-size">`);
      push_element($$renderer2, "div", 146, 8);
      $$renderer2.push(`<!--[-->`);
      const each_array_1 = ensure_array_like(SIZES);
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let [key, label] = each_array_1[$$index_1];
        $$renderer2.push(`<button type="button" class="seg-btn"${attr("aria-pressed", layout.fontSize === key)}>`);
        push_element($$renderer2, "button", 148, 12);
        $$renderer2.push(`${escape_html(label)}</button>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</section>`);
      pop_element();
      $$renderer2.push(` <section class="group" aria-labelledby="g-space">`);
      push_element($$renderer2, "section", 157, 4);
      $$renderer2.push(`<h3 class="group-title" id="g-space" style="margin: 0;">`);
      push_element($$renderer2, "h3", 158, 6);
      $$renderer2.push(`Spacing</h3>`);
      pop_element();
      $$renderer2.push(` <div>`);
      push_element($$renderer2, "div", 160, 6);
      $$renderer2.push(`<p class="sub-label" id="lbl-preset">`);
      push_element($$renderer2, "p", 161, 8);
      $$renderer2.push(`Quick presets</p>`);
      pop_element();
      $$renderer2.push(` <div class="seg seg-fill" role="group" aria-labelledby="lbl-preset">`);
      push_element($$renderer2, "div", 162, 8);
      $$renderer2.push(`<!--[-->`);
      const each_array_2 = ensure_array_like(PRESET_LABELS);
      for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
        let [key, label] = each_array_2[$$index_2];
        $$renderer2.push(`<button type="button" class="seg-btn"${attr("aria-pressed", preset() === key)}>`);
        push_element($$renderer2, "button", 164, 12);
        $$renderer2.push(`${escape_html(label)}</button>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` `);
      if (!preset()) {
        $$renderer2.push(`<!--[0--><p class="ed-hint">`);
        push_element($$renderer2, "p", 170, 10);
        $$renderer2.push(`Custom values in use.</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <div>`);
      push_element($$renderer2, "div", 174, 6);
      $$renderer2.push(`<button type="button" class="expander"${attr("aria-expanded", advancedOpen)}>`);
      push_element($$renderer2, "button", 175, 8);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 176, 10);
      $$renderer2.push(`Advanced spacing</span>`);
      pop_element();
      $$renderer2.push(` `);
      Fig_icon($$renderer2, { name: "chevron-down" });
      $$renderer2.push(`<!----></button>`);
      pop_element();
      $$renderer2.push(` `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</section>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <footer class="drawer-foot">`);
      push_element($$renderer2, "footer", 245, 2);
      $$renderer2.push(`<button type="button" class="link-btn">`);
      push_element($$renderer2, "button", 246, 4);
      $$renderer2.push(`Reset all</button>`);
      pop_element();
      $$renderer2.push(` <button type="button" class="link-btn"${attr("disabled", !hasBlockEdits(), true)}>`);
      push_element($$renderer2, "button", 247, 4);
      $$renderer2.push(`Reset all edits</button>`);
      pop_element();
      $$renderer2.push(`</footer>`);
      pop_element();
      $$renderer2.push(`</aside>`);
      pop_element();
      $$renderer2.push(` `);
      Confirm_dialog($$renderer2, {
        open: confirmResetEdits,
        title: "Reset all preview edits?",
        message: "This restores the template formatting for every block. Your CV content and spacing settings are kept.",
        confirmLabel: "Reset all edits",
        oncancel: () => confirmResetEdits = false,
        onconfirm: () => {
          resetBlocks();
          confirmResetEdits = false;
        }
      });
      $$renderer2.push(`<!---->`);
    },
    Customize_drawer
  );
}
Customize_drawer.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Text_color_picker[FILENAME] = "src/lib/ui/text-color-picker.svelte";
function Text_color_picker($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      const popupId = props_id($$renderer2);
      let {
        value,
        current,
        accent,
        muted,
        background,
        positionVersion,
        onchoose
      } = $$props;
      const swatches = [
        ["Accent", "accent"],
        ["Black", "#000000"],
        ["Gray", "muted"],
        ["White", "#ffffff"],
        ["Red", "#b42318"],
        ["Orange", "#b54708"],
        ["Green", "#087443"],
        ["Blue", "#175cd3"],
        ["Purple", "#6938b7"]
      ];
      let open = false;
      let hex = "";
      let invalid = false;
      const lowContrast = derived(() => !!value && contrastRatio(current, background) < 4.5);
      const swatchColor = (key) => key === "accent" ? accent : key === "muted" ? muted : key;
      const chosen = derived(() => swatches.find(([, key]) => key === value)?.[0] ?? (value ? "Custom color" : "Template color"));
      $$renderer2.push(`<button type="button" class="tb color-trigger svelte-bz0eqc" aria-label="Text color" title="Text color" aria-haspopup="dialog"${attr("aria-expanded", open)}${attr("aria-controls", popupId)}>`);
      push_element($$renderer2, "button", 110, 0);
      $$renderer2.push(`<span class="color-swatch svelte-bz0eqc"${attr_style("", { "--swatch": current })}>`);
      push_element($$renderer2, "span", 112, 2);
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(` <i class="i-tabler:chevron-down svelte-bz0eqc" aria-hidden="true">`);
      push_element($$renderer2, "i", 113, 2);
      $$renderer2.push(`</i>`);
      pop_element();
      $$renderer2.push(`</button>`);
      pop_element();
      $$renderer2.push(` <div class="cv-color-picker no-print svelte-bz0eqc"${attr("id", popupId)} popover="manual" role="dialog" aria-label="Text color">`);
      push_element($$renderer2, "div", 116, 0);
      $$renderer2.push(`<div class="picker-head svelte-bz0eqc">`);
      push_element($$renderer2, "div", 117, 2);
      $$renderer2.push(`<strong>`);
      push_element($$renderer2, "strong", 117, 27);
      $$renderer2.push(`Text color</strong>`);
      pop_element();
      $$renderer2.push(`<span class="svelte-bz0eqc">`);
      push_element($$renderer2, "span", 117, 54);
      $$renderer2.push(`${escape_html(chosen())}</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="palette svelte-bz0eqc" role="group" aria-label="Color palette">`);
      push_element($$renderer2, "div", 118, 2);
      $$renderer2.push(`<button type="button" aria-label="Template color" title="Template color"${attr("aria-pressed", value === void 0)} class="svelte-bz0eqc">`);
      push_element($$renderer2, "button", 119, 4);
      $$renderer2.push(`<i class="i-tabler:restore" aria-hidden="true">`);
      push_element($$renderer2, "i", 120, 6);
      $$renderer2.push(`</i>`);
      pop_element();
      $$renderer2.push(`</button>`);
      pop_element();
      $$renderer2.push(` <!--[-->`);
      const each_array = ensure_array_like(swatches);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let [label, key] = each_array[$$index];
        $$renderer2.push(`<button type="button"${attr("aria-label", label)}${attr("title", label)}${attr("aria-pressed", value === key)} class="svelte-bz0eqc">`);
        push_element($$renderer2, "button", 123, 6);
        $$renderer2.push(`<span class="color-swatch svelte-bz0eqc"${attr_style("", { "--swatch": swatchColor(key) })}>`);
        push_element($$renderer2, "span", 124, 8);
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(`</button>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <div class="custom svelte-bz0eqc">`);
      push_element($$renderer2, "div", 128, 2);
      $$renderer2.push(`<label${attr("for", `${popupId}-hex`)}>`);
      push_element($$renderer2, "label", 129, 4);
      $$renderer2.push(`Custom</label>`);
      pop_element();
      $$renderer2.push(` <input${attr("id", `${popupId}-hex`)} class="hex svelte-bz0eqc" type="text" maxlength="7" spellcheck="false" autocomplete="off" placeholder="#RRGGBB"${attr("aria-invalid", invalid)}${attr("value", hex)}/>`);
      push_element($$renderer2, "input", 130, 4);
      pop_element();
      $$renderer2.push(` <input type="color" aria-label="Custom color picker"${attr("value", computedHex(current))} class="svelte-bz0eqc"/>`);
      push_element($$renderer2, "input", 134, 4);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (lowContrast()) {
        $$renderer2.push(`<!--[1--><p class="notice svelte-bz0eqc" role="status">`);
        push_element($$renderer2, "p", 140, 4);
        $$renderer2.push(`<i class="i-tabler:alert-triangle" aria-hidden="true">`);
        push_element($$renderer2, "i", 140, 36);
        $$renderer2.push(`</i>`);
        pop_element();
        $$renderer2.push(` Low contrast against this background.</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
    },
    Text_color_picker
  );
}
Text_color_picker.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Preview_editor[FILENAME] = "src/lib/ui/preview-editor.svelte";
function Preview_editor($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { canvas, wrap, scale } = $$props;
      let tick = 0;
      const doc = () => wrap?.querySelector("#resume") ?? null;
      const q = (attr2, id) => doc()?.querySelector(`[${attr2}="${CSS.escape(id)}"]`) ?? null;
      const rel = (el) => {
        const r = el.getBoundingClientRect();
        const w = wrap.getBoundingClientRect();
        return {
          x: r.left - w.left,
          y: r.top - w.top,
          w: r.width,
          h: r.height
        };
      };
      const wrapW = derived(() => {
        return wrap?.clientWidth ?? 0;
      });
      let hoverSection = null;
      const hoverBox = derived(() => {
        return null;
      });
      const selBox = derived(() => {
        return null;
      });
      const selLabel = derived(() => {
        return "";
      });
      const metrics = derived(() => {
        return null;
      });
      const patch = (p) => {
      };
      const setFont = (v) => patch();
      const editDots = derived(() => {
        if (!wrap) return [];
        return [...doc()?.querySelectorAll("[data-block-edited]") ?? []].map((el) => ({ id: el.dataset.block, box: rel(el) })).filter(({ box }) => box.w > 0 && box.h > 0);
      });
      const usableW = derived(() => Math.max(0, wrapW() - 0));
      let barW = 0;
      let barH = 36;
      let secBarW = 0;
      const barPos = (b, h) => {
        const above = b.y - h - 8;
        return {
          left: Math.max(8, Math.min(b.x, usableW() - barW - 8)),
          top: Math.max(4, Math.min(above >= 4 ? above : b.y + b.h + 8, (wrap?.clientHeight ?? 0) - h - 4))
        };
      };
      const secId = derived(() => hoverSection);
      const secBox = derived(() => {
        if (!wrap || !secId()) return null;
        const el = q("data-section", secId());
        return el ? { box: rel(el), title: el.dataset.sectionTitle ?? "" } : null;
      });
      const showSecBar = derived(() => !!secBox() && true && true);
      const tpl = derived(activeTemplate);
      const canMoveRegion = derived(() => acceptingRegions(tpl()).length > 1);
      const dropBox = derived(() => {
        return null;
      });
      const zones = derived(() => {
        const d = doc();
        if (!d || !wrap) return [];
        const out = [];
        d.querySelectorAll("[data-gap]").forEach((el) => {
          const prev = el.previousElementSibling;
          if (!prev || prev.dataset.gapKind !== el.dataset.gapKind) return;
          const a = rel(prev);
          const b = rel(el);
          const gap2 = b.y - (a.y + a.h);
          const h = Math.max(gap2, 12);
          const zoom = parseFloat(getComputedStyle(el).zoom) || 1;
          const unit = Math.max(0.01, scale * zoom);
          out.push({
            id: el.dataset.gap,
            kind: el.dataset.gapKind,
            x: Math.min(a.x, b.x),
            w: Math.max(a.w, b.w),
            y: a.y + a.h + gap2 / 2 - h / 2,
            h,
            value: Math.max(0, Math.round(gap2 / unit)),
            unit
          });
        });
        return out;
      });
      let drag = null;
      let hoverZone = null;
      const tipFor = derived(() => zones().find((z) => z.id === hoverZone) ?? null);
      $$renderer2.push(`<div class="edit-layer edit-chrome no-print">`);
      push_element($$renderer2, "div", 371, 0);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(editDots());
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let { id, box } = each_array[$$index];
        $$renderer2.push(`<span class="edit-dot" aria-hidden="true"${attr_style("", { left: `${box.x + box.w - 3}px`, top: `${box.y - 3}px` })}>`);
        push_element($$renderer2, "span", 373, 4);
        $$renderer2.push(`</span>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--> `);
      if (hoverBox()) {
        $$renderer2.push(`<!--[0--><div class="edit-box"${attr_style(`left:${stringify(hoverBox().x)}px;top:${stringify(hoverBox().y)}px;width:${stringify(hoverBox().w)}px;height:${stringify(hoverBox().h)}px;`)}>`);
        push_element($$renderer2, "div", 377, 4);
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (selBox()) {
        $$renderer2.push(`<!--[0--><div class="edit-box is-selected"${attr_style(`left:${stringify(selBox().x)}px;top:${stringify(selBox().y)}px;width:${stringify(selBox().w)}px;height:${stringify(selBox().h)}px;`)}>`);
        push_element($$renderer2, "div", 380, 4);
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (dropBox()) {
        $$renderer2.push(`<!--[0--><div class="edit-box is-drop"${attr_style(`left:${stringify(dropBox().x)}px;top:${stringify(dropBox().y)}px;width:${stringify(dropBox().w)}px;height:${stringify(dropBox().h)}px;`)}>`);
        push_element($$renderer2, "div", 384, 4);
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (selBox() && metrics()) {
        $$renderer2.push("<!--[0-->");
        const pos = barPos(selBox(), barH);
        $$renderer2.push(`<div class="edit-bar" role="toolbar" tabindex="-1"${attr("aria-label", `Edit ${stringify(selLabel())}`)}${attr_style(`left:${stringify(pos.left)}px;top:${stringify(pos.top)}px;max-width:${stringify(Math.max(120, usableW() - 16))}px;`)}>`);
        push_element($$renderer2, "div", 391, 4);
        $$renderer2.push(`<span class="tb-tag">`);
        push_element($$renderer2, "span", 402, 6);
        $$renderer2.push(`${escape_html(selLabel())}</span>`);
        pop_element();
        $$renderer2.push(` <span class="tb-sep">`);
        push_element($$renderer2, "span", 403, 6);
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(` `);
        $$renderer2.select(
          {
            "aria-label": "Font family",
            value: metrics().font,
            onchange: (e) => setFont(e.target.value)
          },
          ($$renderer3) => {
            $$renderer3.option({ value: "" }, ($$renderer4) => {
              push_element($$renderer4, "option", 405, 8);
              $$renderer4.push(`Template font`);
              pop_element();
            });
            $$renderer3.push(`<!--[-->`);
            const each_array_1 = ensure_array_like(Object.entries(FONT_FAMILIES));
            for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
              let [key, f] = each_array_1[$$index_1];
              $$renderer3.option({ value: key }, ($$renderer4) => {
                push_element($$renderer4, "option", 407, 10);
                $$renderer4.push(`${escape_html(f.label)}`);
                pop_element();
              });
            }
            $$renderer3.push(`<!--]-->`);
          }
        );
        $$renderer2.push(` <span class="tb-sep">`);
        push_element($$renderer2, "span", 410, 6);
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(` <button type="button" class="tb" aria-label="Decrease font size"${attr("disabled", metrics().size <= 6, true)}>`);
        push_element($$renderer2, "button", 411, 6);
        $$renderer2.push(`−</button>`);
        pop_element();
        $$renderer2.push(` <span class="tb-size">`);
        push_element($$renderer2, "span", 412, 6);
        $$renderer2.push(`<input type="number" min="6" max="72" step="any" aria-label="Font size in points"${attr("value", metrics().size)}/>`);
        push_element($$renderer2, "input", 413, 8);
        pop_element();
        $$renderer2.push(` <span aria-hidden="true">`);
        push_element($$renderer2, "span", 418, 8);
        $$renderer2.push(`pt</span>`);
        pop_element();
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(` <button type="button" class="tb" aria-label="Increase font size"${attr("disabled", metrics().size >= 72, true)}>`);
        push_element($$renderer2, "button", 420, 6);
        $$renderer2.push(`+</button>`);
        pop_element();
        $$renderer2.push(` <span class="tb-sep">`);
        push_element($$renderer2, "span", 421, 6);
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(` <span${attr("title", metrics().canBold ? "Bold" : "This font has no matching weight. Choose a different font to toggle bold.")}>`);
        push_element($$renderer2, "span", 422, 6);
        $$renderer2.push(`<button type="button" class="tb" aria-label="Bold"${attr("aria-pressed", metrics().bold)}${attr("disabled", !metrics().canBold, true)}>`);
        push_element($$renderer2, "button", 423, 8);
        $$renderer2.push(`<b>`);
        push_element($$renderer2, "b", 423, 162);
        $$renderer2.push(`B</b>`);
        pop_element();
        $$renderer2.push(`</button>`);
        pop_element();
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(` <span${attr("title", metrics().canItalic ? "Italic" : "This font has no matching italic or regular face. Choose a different font to toggle italic.")}>`);
        push_element($$renderer2, "span", 425, 6);
        $$renderer2.push(`<button type="button" class="tb" aria-label="Italic"${attr("aria-pressed", metrics().italic)}${attr("disabled", !metrics().canItalic, true)}>`);
        push_element($$renderer2, "button", 426, 8);
        $$renderer2.push(`<i>`);
        push_element($$renderer2, "i", 426, 172);
        $$renderer2.push(`I</i>`);
        pop_element();
        $$renderer2.push(`</button>`);
        pop_element();
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(` <!---->`);
        {
          Text_color_picker($$renderer2, {
            value: metrics()?.color,
            current: metrics()?.currentColor ?? "#000000",
            accent: metrics()?.accent ?? "#000000",
            muted: metrics()?.muted ?? "#737373",
            background: metrics()?.background ?? "#ffffff",
            positionVersion: tick,
            onchoose: (color2) => patch()
          });
        }
        $$renderer2.push(`<!----> <span class="tb-sep">`);
        push_element($$renderer2, "span", 433, 6);
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(` <!--[-->`);
        const each_array_2 = ensure_array_like([
          ["left", "i-tabler:align-left"],
          ["center", "i-tabler:align-center"],
          ["right", "i-tabler:align-right"]
        ]);
        for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
          let [a, icon] = each_array_2[$$index_2];
          $$renderer2.push(`<button type="button" class="tb"${attr("aria-label", `Align ${stringify(a)}`)}${attr("aria-pressed", metrics().align === a)}>`);
          push_element($$renderer2, "button", 435, 8);
          $$renderer2.push(`<i${attr_class(clsx(icon))}>`);
          push_element($$renderer2, "i", 436, 10);
          $$renderer2.push(`</i>`);
          pop_element();
          $$renderer2.push(`</button>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--> <span class="tb-sep">`);
        push_element($$renderer2, "span", 439, 6);
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(` <button type="button" class="tb"${attr("disabled", !metrics().edited, true)}>`);
        push_element($$renderer2, "button", 440, 6);
        $$renderer2.push(`<i class="i-tabler:restore" style="margin-right: 4px;">`);
        push_element($$renderer2, "i", 441, 8);
        $$renderer2.push(`</i>`);
        pop_element();
        $$renderer2.push(`Reset this block</button>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (showSecBar() && secBox() && secId()) {
        $$renderer2.push(`<!--[0--><div class="edit-bar" role="toolbar" tabindex="-1"${attr("aria-label", `Section ${stringify(secBox().title)}`)}${attr_style(`left:${stringify(Math.max(8, Math.min(secBox().box.x + secBox().box.w - secBarW, usableW() - secBarW - 8)))}px;top:${stringify(Math.max(4, secBox().box.y - 36))}px;`)}>`);
        push_element($$renderer2, "div", 449, 4);
        {
          $$renderer2.push("<!--[-1-->");
          if (canMoveRegion()) {
            $$renderer2.push(`<!--[0--><button type="button" class="tb" draggable="true" aria-label="Drag to another region" title="Drag to another region" style="cursor: grab;">`);
            push_element($$renderer2, "button", 474, 10);
            $$renderer2.push(`<i class="i-tabler:grip-vertical">`);
            push_element($$renderer2, "i", 483, 11);
            $$renderer2.push(`</i>`);
            pop_element();
            $$renderer2.push(`</button>`);
            pop_element();
            $$renderer2.push(` <span class="tb-sep">`);
            push_element($$renderer2, "span", 484, 10);
            $$renderer2.push(`</span>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> <button type="button" class="tb" aria-label="Rename section" title="Rename">`);
          push_element($$renderer2, "button", 486, 8);
          $$renderer2.push(`<i class="i-tabler:pencil">`);
          push_element($$renderer2, "i", 486, 106);
          $$renderer2.push(`</i>`);
          pop_element();
          $$renderer2.push(`</button>`);
          pop_element();
          $$renderer2.push(` <button type="button" class="tb" aria-label="Hide section" title="Hide">`);
          push_element($$renderer2, "button", 487, 8);
          $$renderer2.push(`<i class="i-tabler:eye-off">`);
          push_element($$renderer2, "i", 487, 139);
          $$renderer2.push(`</i>`);
          pop_element();
          $$renderer2.push(`</button>`);
          pop_element();
          $$renderer2.push(` <span class="tb-sep">`);
          push_element($$renderer2, "span", 488, 8);
          $$renderer2.push(`</span>`);
          pop_element();
          $$renderer2.push(` <button type="button" class="tb" aria-label="Move section up" title="Move up"${attr("disabled", !canNudge(secId(), -1), true)}>`);
          push_element($$renderer2, "button", 489, 8);
          $$renderer2.push(`<i class="i-tabler:arrow-up">`);
          push_element($$renderer2, "i", 489, 158);
          $$renderer2.push(`</i>`);
          pop_element();
          $$renderer2.push(`</button>`);
          pop_element();
          $$renderer2.push(` <button type="button" class="tb" aria-label="Move section down" title="Move down"${attr("disabled", !canNudge(secId(), 1), true)}>`);
          push_element($$renderer2, "button", 490, 8);
          $$renderer2.push(`<i class="i-tabler:arrow-down">`);
          push_element($$renderer2, "i", 490, 160);
          $$renderer2.push(`</i>`);
          pop_element();
          $$renderer2.push(`</button>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <!--[-->`);
      const each_array_3 = ensure_array_like(zones());
      for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
        let z = each_array_3[$$index_3];
        $$renderer2.push(`<div${attr_class("gap-zone", void 0, { "is-dragging": drag?.id === z.id })} role="slider" tabindex="0"${attr("aria-label", z.kind === "section" ? "Space between sections" : "Space between entries")} aria-orientation="vertical" aria-valuemin="0"${attr("aria-valuenow", z.value)}${attr("aria-valuetext", `${stringify(z.value)}px`)} title="Drag to adjust · double-click to reset"${attr_style(`left:${stringify(z.x)}px;top:${stringify(z.y)}px;width:${stringify(z.w)}px;height:${stringify(z.h)}px;`)}>`);
        push_element($$renderer2, "div", 498, 4);
        $$renderer2.push(`<span class="gap-grip">`);
        push_element($$renderer2, "span", 519, 6);
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--> `);
      if (tipFor()) {
        $$renderer2.push(`<!--[0--><div class="gap-tip"${attr_style(`left:${stringify(tipFor().x + tipFor().w / 2 + 28)}px;top:${stringify(tipFor().y + tipFor().h / 2 - 11)}px;`)}>`);
        push_element($$renderer2, "div", 523, 4);
        $$renderer2.push(`${escape_html(drag?.id === tipFor().id ? drag.value : tipFor().value)}px</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
    },
    Preview_editor
  );
}
Preview_editor.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Ui[FILENAME] = "src/lib/ui/index.svelte";
function Ui($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { children } = $$props;
      let mobileTab = "edit";
      let canvasEl = null;
      let wrapEl = null;
      const effectiveMode = derived(() => ui.mode);
      prevent_snippet_stringification(
        // Sync @page margins with Customize spacing so every printed page has identical margins.
        tabs
      );
      function tabs($$renderer3, compact) {
        validate_snippet_args($$renderer3);
        $$renderer3.push(`<!--[-->`);
        const each_array = ensure_array_like([
          { id: "edit", label: "Edit" },
          { id: "preview", label: "Preview" }
        ]);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let tab = each_array[$$index];
          $$renderer3.push(`<button type="button"${attr_class("seg-btn svelte-wyi3oq", void 0, { "tab-fill": compact })}${attr("aria-pressed", mobileTab === tab.id)}>`);
          push_element($$renderer3, "button", 73, 4);
          if (tab.id === "edit") {
            $$renderer3.push(`<!--[0--><i class="i-fa-regular:edit">`);
            push_element($$renderer3, "i", 80, 29);
            $$renderer3.push(`</i>`);
            pop_element();
          } else {
            $$renderer3.push(`<!--[-1--><i class="i-fluent:eye-28-regular">`);
            push_element($$renderer3, "i", 80, 69);
            $$renderer3.push(`</i>`);
            pop_element();
          }
          $$renderer3.push(`<!--]--> ${escape_html(tab.label)}</button>`);
          pop_element();
        }
        $$renderer3.push(`<!--]-->`);
      }
      if (effectiveMode() === "split") {
        $$renderer2.push(`<!--[0--><div class="workspace-split" style="display: grid; grid-template-columns: minmax(360px, var(--panel-w)) minmax(0, 1fr); height: calc(100dvh - var(--topbar-h)); overflow: hidden;">`);
        push_element($$renderer2, "div", 88, 2);
        $$renderer2.push(`<aside class="panel" style="height: 100%;" aria-label="Editor">`);
        push_element($$renderer2, "aside", 98, 4);
        Panel_header($$renderer2);
        $$renderer2.push(`<!----> <div class="scrollbar" style="flex: 1; min-height: 0; overflow-y: auto;">`);
        push_element($$renderer2, "div", 100, 6);
        Editor($$renderer2);
        $$renderer2.push(`<!----></div>`);
        pop_element();
        $$renderer2.push(` `);
        Status_bar($$renderer2);
        $$renderer2.push(`<!----></aside>`);
        pop_element();
        $$renderer2.push(` <div${attr_class("canvas-wrap", void 0, { "drawer-open": session.drawer })}>`);
        push_element($$renderer2, "div", 107, 4);
        $$renderer2.push(`<div class="canvas scrollbar">`);
        push_element($$renderer2, "div", 108, 6);
        $$renderer2.push(`<div class="doc" id="resume"${attr("data-avoid-split", layout.avoidSplit)}${attr_style(`scale: ${stringify(ui.viewScale / 100)}; ${stringify(docStyle())}`)}>`);
        push_element($$renderer2, "div", 109, 8);
        children?.($$renderer2);
        $$renderer2.push(`<!----></div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` `);
        Preview_editor($$renderer2, { canvas: canvasEl, wrap: wrapEl, scale: ui.viewScale / 100 });
        $$renderer2.push(`<!----> `);
        Canvas_controls($$renderer2, { canvas: canvasEl });
        $$renderer2.push(`<!----></div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push(`<!--[-1--><div class="workspace-tab"${attr_style(` min-height: calc(100dvh - var(--topbar-h)); background: var(--page-bg); padding-bottom: ${"0"}; `)}>`);
        push_element($$renderer2, "div", 125, 2);
        {
          $$renderer2.push(`<!--[0--><div class="no-print" style="display: flex; justify-content: center; padding: 16px 16px 0;">`);
          push_element($$renderer2, "div", 135, 6);
          $$renderer2.push(`<div class="seg" role="group" aria-label="View">`);
          push_element($$renderer2, "div", 136, 8);
          tabs($$renderer2, false);
          $$renderer2.push(`<!----></div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--> `);
        {
          $$renderer2.push(`<!--[0--><div class="panel" style="max-width: 720px; margin: 16px auto; border: 1px solid var(--border); border-radius: var(--radius-card); overflow: clip;">`);
          push_element($$renderer2, "div", 143, 6);
          Panel_header($$renderer2);
          $$renderer2.push(`<!----> `);
          Editor($$renderer2);
          $$renderer2.push(`<!----></div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--> <div${attr_class("canvas-wrap svelte-wyi3oq", void 0, {
          "tab-hidden": mobileTab !== "preview",
          "drawer-open": session.drawer
        })}${attr_style(`min-height: calc(100dvh - var(--topbar-h) - ${"64px"}); margin-top: ${"16px"};`)}>`);
        push_element($$renderer2, "div", 149, 4);
        $$renderer2.push(`<div class="canvas scrollbar" style="padding: 16px 16px 96px;">`);
        push_element($$renderer2, "div", 156, 6);
        $$renderer2.push(`<div class="doc" id="resume"${attr("data-avoid-split", layout.avoidSplit)}${attr_style(`scale: ${stringify(ui.viewScale / 100)}; transform-origin: top center; ${stringify(docStyle())}`)}>`);
        push_element($$renderer2, "div", 157, 8);
        children?.($$renderer2);
        $$renderer2.push(`<!----></div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` `);
        {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` `);
        {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]--> `);
      {
        $$renderer2.push("<!--[0-->");
        Customize_drawer($$renderer2);
      }
      $$renderer2.push(`<!--]-->`);
    },
    Ui
  );
}
Ui.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
_page[FILENAME] = "src/routes/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      const tpl = derived(activeTemplate);
      const Legacy = derived(() => tpl().kind === "legacy" ? LEGACY_COMPONENTS[tpl().id] : null);
      Ui($$renderer2, {
        children: prevent_snippet_stringification(($$renderer3) => {
          if (tpl().kind === "config") {
            $$renderer3.push("<!--[0-->");
            Renderer($$renderer3, { config: tpl() });
          } else if (Legacy()) {
            $$renderer3.push("<!--[1-->");
            if (Legacy()) {
              $$renderer3.push("<!--[-->");
              Legacy()($$renderer3, {});
              $$renderer3.push("<!--]-->");
            } else {
              $$renderer3.push("<!--[!-->");
              $$renderer3.push("<!--]-->");
            }
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]-->`);
        })
      });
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
