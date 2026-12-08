import { e as escape_html, F as FILENAME, c as attr_class, b as attr, s as stringify, f as clsx, a as ensure_array_like, d as derived, g as bind_props, i as attr_style, p as props_id } from "../../chunks/index.js";
import "clsx";
import { p as prevent_snippet_stringification } from "../../chunks/root.js";
import { r as removeContact, c as contactEntries, v as visibleContact, h as html, p as paper, R as Resume } from "../../chunks/resume.js";
import { p as push_element, a as pop_element, v as validate_snippet_args } from "../../chunks/dev.js";
import { p as page } from "../../chunks/index2.js";
import { F as Fig_icon, b as setSectionRegion, c as setSectionDisplay, e as deleteSection, f as sectionById, g as editorTitle, i as isDisplayable, D as DISPLAY_OPTIONS, h as isStructuredLanguages, a as activeTemplate, r as renderTypeOf, j as data, C as CONTACT_META, k as sectionsFor, u as ui, S as SPACING_LIMITS, l as layout, m as FONT_FAMILIES, P as PRESETS, n as activePreset, s as session, o as resetBlocks, p as canNudge, q as docStyle } from "../../chunks/fig-icon.js";
import { r as resolveRegion, a as acceptingRegions } from "../../chunks/registry.js";
import "../../chunks/exports.js";
import "@sveltejs/kit/internal/server";
async function tick() {
}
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
const rgb = (color) => color.match(/[\d.]+/g)?.slice(0, 3).map(Number) ?? [];
function computedHex(color) {
  const channels = rgb(color);
  return hexColor(color) ?? (channels.length === 3 ? `#${channels.map((n) => Math.round(n).toString(16).padStart(2, "0")).join("")}` : "#000000");
}
function contrastRatio(color, background) {
  const luminance = (v) => {
    const h = computedHex(v);
    return [0.2126, 0.7152, 0.0722].reduce((sum, weight, i) => {
      const c = parseInt(h.slice(1 + i * 2, 3 + i * 2), 16) / 255;
      return sum + weight * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    }, 0);
  };
  const a = luminance(color), b = luminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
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
              push_element($$renderer4, "p", 105, 4);
              $$renderer4.push(`No contact items. Add one below.</p>`);
              pop_element();
            } else {
              $$renderer4.push(`<!--[-1--><div class="ed-stack" style="margin-bottom: 12px;">`);
              push_element($$renderer4, "div", 107, 4);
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
                push_element($$renderer4, "div", 111, 8);
                $$renderer4.push(`<button type="button" class="grip svelte-pcv1kx" draggable="true"${attr("aria-label", `Reorder ${stringify(nameOf(e))}. Drag, or use the up and down arrow keys.`)}>`);
                push_element($$renderer4, "button", 121, 10);
                Fig_icon($$renderer4, { name: "grip" });
                $$renderer4.push(`<!----></button>`);
                pop_element();
                $$renderer4.push(` <div class="contact-field svelte-pcv1kx">`);
                push_element($$renderer4, "div", 138, 10);
                if (e.kind === "custom") {
                  $$renderer4.push(`<!--[0--><div class="ed-grid">`);
                  push_element($$renderer4, "div", 140, 14);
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
                push_element($$renderer4, "button", 157, 10);
                $$renderer4.push(`<i${attr_class(clsx(e.hidden ? "i-tabler:eye-off" : "i-tabler:eye"))}>`);
                push_element($$renderer4, "i", 165, 12);
                $$renderer4.push(`</i>`);
                pop_element();
                $$renderer4.push(`</button>`);
                pop_element();
                $$renderer4.push(` <button type="button" class="icon-btn is-danger"${attr("aria-label", `Delete ${stringify(nameOf(e))}`)} title="Delete">`);
                push_element($$renderer4, "button", 167, 10);
                $$renderer4.push(`<i class="i-mi:delete">`);
                push_element($$renderer4, "i", 174, 12);
                $$renderer4.push(`</i>`);
                pop_element();
                $$renderer4.push(`</button>`);
                pop_element();
                $$renderer4.push(` `);
                if (e.hidden && !empty) {
                  $$renderer4.push(`<!--[0--><span class="sr-only">`);
                  push_element($$renderer4, "span", 176, 34);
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
            push_element($$renderer4, "div", 182, 2);
            $$renderer4.push(`<button type="button" class="ed-add" aria-haspopup="menu"${attr("aria-expanded", menuOpen)}>`);
            push_element($$renderer4, "button", 183, 4);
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
      let { mobile = false } = $$props;
      const tpl = derived(activeTemplate);
      const fontOn = (key) => layout.fontFamily === key || tpl().kind === "legacy" && layout.fontFamily === "template" && key === "instrument-sans";
      let advancedOpen = false;
      let confirmResetEdits = false;
      let closeBtn = null;
      const FONT_KEYS = Object.keys(FONT_FAMILIES);
      const SIZES = [["small", "Small"], ["medium", "Medium"], ["large", "Large"]];
      const PRESET_LABELS = [
        ["compact", "Compact"],
        ["normal", "Normal"],
        ["relaxed", "Relaxed"]
      ];
      const preset = derived(activePreset);
      const overflow = derived(() => paper.pages > 1);
      const hasBlockEdits = derived(() => Object.keys(layout.blocks).length > 0);
      let dragOffset = 0;
      let dragging = false;
      const restoreResetFocus = () => {
        confirmResetEdits = false;
        if (mobile) void tick().then(() => closeBtn?.focus({ preventScroll: true }));
      };
      const isBase = (k) => layout.spacing[k] === PRESETS[layout.basePreset][k];
      prevent_snippet_stringification(row);
      function row($$renderer3, label, key, unit) {
        validate_snippet_args($$renderer3);
        const [min, max, step] = SPACING_LIMITS[key];
        $$renderer3.push(`<div class="adv-row">`);
        push_element($$renderer3, "div", 76, 2);
        $$renderer3.push(`<label class="lbl"${attr("for", `adv-${stringify(key)}`)}>`);
        push_element($$renderer3, "label", 77, 4);
        $$renderer3.push(`${escape_html(label)}</label>`);
        pop_element();
        $$renderer3.push(` <span class="lbl">`);
        push_element($$renderer3, "span", 78, 4);
        $$renderer3.push(`${escape_html(unit)}</span>`);
        pop_element();
        $$renderer3.push(` <div class="adv-ctl">`);
        push_element($$renderer3, "div", 79, 4);
        $$renderer3.push(`<input type="range"${attr("min", min)}${attr("max", max)}${attr("step", step)}${attr("value", layout.spacing[key])}${attr("aria-label", `${stringify(label)} slider`)} class="svelte-tuxdq3"/>`);
        push_element($$renderer3, "input", 80, 6);
        pop_element();
        $$renderer3.push(` <input${attr("id", `adv-${stringify(key)}`)} class="num svelte-tuxdq3" type="number"${attr("min", min)}${attr("max", max)}${attr("step", step)}${attr("value", layout.spacing[key])}/>`);
        push_element($$renderer3, "input", 87, 6);
        pop_element();
        $$renderer3.push(` <button type="button" class="icon-btn svelte-tuxdq3" style="width: 24px; height: 24px;"${attr("aria-label", `Reset ${stringify(label)}`)} title="Reset"${attr("disabled", isBase(key), true)}>`);
        push_element($$renderer3, "button", 95, 6);
        $$renderer3.push(`<i class="i-tabler:restore">`);
        push_element($$renderer3, "i", 104, 8);
        $$renderer3.push(`</i>`);
        pop_element();
        $$renderer3.push(`</button>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
      }
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <aside${attr_class("drawer edit-chrome no-print svelte-tuxdq3", void 0, {
        "is-open": session.drawer,
        "is-sheet": mobile,
        "is-dragging": dragging
      })}${attr("role", mobile ? "dialog" : void 0)}${attr("aria-modal", void 0)} aria-label="Customize resume" id="customize-panel"${attr("inert", true, true)}${attr_style("", { "--sheet-drag": mobile ? `${dragOffset}px` : void 0 })}>`);
      push_element($$renderer2, "aside", 114, 0);
      if (mobile) {
        $$renderer2.push(`<!--[0--><button type="button" class="sheet-handle svelte-tuxdq3" aria-label="Dismiss Customize sheet">`);
        push_element($$renderer2, "button", 128, 4);
        $$renderer2.push(`<span class="svelte-tuxdq3">`);
        push_element($$renderer2, "span", 143, 5);
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(`</button>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <header class="drawer-head svelte-tuxdq3">`);
      push_element($$renderer2, "header", 145, 2);
      $$renderer2.push(`<h2 class="panel-title" style="font-size: 18px;">`);
      push_element($$renderer2, "h2", 146, 4);
      Fig_icon($$renderer2, { name: "sliders" });
      $$renderer2.push(`<!----> <span>`);
      push_element($$renderer2, "span", 148, 6);
      $$renderer2.push(`Customize</span>`);
      pop_element();
      $$renderer2.push(`</h2>`);
      pop_element();
      $$renderer2.push(` <span style="display: flex; align-items: center; gap: 8px;">`);
      push_element($$renderer2, "span", 150, 4);
      if (overflow()) {
        $$renderer2.push(`<!--[0--><span class="warn-chip svelte-tuxdq3" role="status">`);
        push_element($$renderer2, "span", 152, 8);
        $$renderer2.push(`<i class="i-tabler:alert-triangle" aria-hidden="true">`);
        push_element($$renderer2, "i", 153, 10);
        $$renderer2.push(`</i>`);
        pop_element();
        $$renderer2.push(` Content exceeds 1 page</span>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <button type="button" class="icon-btn svelte-tuxdq3" aria-label="Close customize panel">`);
      push_element($$renderer2, "button", 157, 6);
      Fig_icon($$renderer2, { name: "close", scale: 1.4 });
      $$renderer2.push(`<!----></button>`);
      pop_element();
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` <div class="drawer-body scrollbar svelte-tuxdq3">`);
      push_element($$renderer2, "div", 169, 2);
      $$renderer2.push(`<section class="group" aria-labelledby="g-type">`);
      push_element($$renderer2, "section", 171, 4);
      $$renderer2.push(`<h3 class="group-title" id="g-type" style="margin: 0;">`);
      push_element($$renderer2, "h3", 172, 6);
      $$renderer2.push(`Typography</h3>`);
      pop_element();
      $$renderer2.push(` <div>`);
      push_element($$renderer2, "div", 174, 6);
      $$renderer2.push(`<p class="sub-label" id="lbl-font">`);
      push_element($$renderer2, "p", 175, 8);
      $$renderer2.push(`Font family</p>`);
      pop_element();
      $$renderer2.push(` <div class="font-cards" role="radiogroup" aria-labelledby="lbl-font">`);
      push_element($$renderer2, "div", 176, 8);
      if (tpl().kind === "config") {
        $$renderer2.push(`<!--[0--><button type="button" role="radio" class="font-card svelte-tuxdq3" style="grid-column: 1 / -1;"${attr("aria-checked", layout.fontFamily === "template")}>`);
        push_element($$renderer2, "button", 178, 12);
        $$renderer2.push(`<span class="aa"${attr_style(`font-family: ${stringify(tpl().fonts.heading)};`)} aria-hidden="true">`);
        push_element($$renderer2, "span", 186, 14);
        $$renderer2.push(`Aa</span>`);
        pop_element();
        $$renderer2.push(` <span class="nm">`);
        push_element($$renderer2, "span", 187, 14);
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
        $$renderer2.push(`<button type="button" role="radio" class="font-card svelte-tuxdq3"${attr("aria-checked", fontOn(key))}>`);
        push_element($$renderer2, "button", 191, 12);
        $$renderer2.push(`<span class="aa"${attr_style(`font-family: ${stringify(FONT_FAMILIES[key].css)};`)} aria-hidden="true">`);
        push_element($$renderer2, "span", 198, 14);
        $$renderer2.push(`Aa</span>`);
        pop_element();
        $$renderer2.push(` <span class="nm">`);
        push_element($$renderer2, "span", 199, 14);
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
      push_element($$renderer2, "div", 205, 6);
      $$renderer2.push(`<p class="sub-label" id="lbl-size">`);
      push_element($$renderer2, "p", 206, 8);
      $$renderer2.push(`Font size</p>`);
      pop_element();
      $$renderer2.push(` <div class="seg seg-fill" role="group" aria-labelledby="lbl-size">`);
      push_element($$renderer2, "div", 207, 8);
      $$renderer2.push(`<!--[-->`);
      const each_array_1 = ensure_array_like(SIZES);
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let [key, label] = each_array_1[$$index_1];
        $$renderer2.push(`<button type="button" class="seg-btn svelte-tuxdq3"${attr("aria-pressed", layout.fontSize === key)}>`);
        push_element($$renderer2, "button", 209, 12);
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
      push_element($$renderer2, "section", 218, 4);
      $$renderer2.push(`<h3 class="group-title" id="g-space" style="margin: 0;">`);
      push_element($$renderer2, "h3", 219, 6);
      $$renderer2.push(`Spacing</h3>`);
      pop_element();
      $$renderer2.push(` <div>`);
      push_element($$renderer2, "div", 221, 6);
      $$renderer2.push(`<p class="sub-label" id="lbl-preset">`);
      push_element($$renderer2, "p", 222, 8);
      $$renderer2.push(`Quick presets</p>`);
      pop_element();
      $$renderer2.push(` <div class="seg seg-fill" role="group" aria-labelledby="lbl-preset">`);
      push_element($$renderer2, "div", 223, 8);
      $$renderer2.push(`<!--[-->`);
      const each_array_2 = ensure_array_like(PRESET_LABELS);
      for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
        let [key, label] = each_array_2[$$index_2];
        $$renderer2.push(`<button type="button" class="seg-btn svelte-tuxdq3"${attr("aria-pressed", preset() === key)}>`);
        push_element($$renderer2, "button", 225, 12);
        $$renderer2.push(`${escape_html(label)}</button>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` `);
      if (!preset()) {
        $$renderer2.push(`<!--[0--><p class="ed-hint">`);
        push_element($$renderer2, "p", 231, 10);
        $$renderer2.push(`Custom values in use.</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <div>`);
      push_element($$renderer2, "div", 235, 6);
      $$renderer2.push(`<button type="button" class="expander svelte-tuxdq3"${attr("aria-expanded", advancedOpen)}>`);
      push_element($$renderer2, "button", 236, 8);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 237, 10);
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
      $$renderer2.push(` <footer class="drawer-foot svelte-tuxdq3">`);
      push_element($$renderer2, "footer", 306, 2);
      $$renderer2.push(`<button type="button" class="link-btn svelte-tuxdq3">`);
      push_element($$renderer2, "button", 307, 4);
      $$renderer2.push(`Reset all</button>`);
      pop_element();
      $$renderer2.push(` <button type="button" class="link-btn svelte-tuxdq3"${attr("disabled", !hasBlockEdits(), true)}>`);
      push_element($$renderer2, "button", 308, 4);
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
        oncancel: restoreResetFocus,
        onconfirm: () => {
          resetBlocks();
          restoreResetFocus();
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
      push_element($$renderer2, "button", 117, 0);
      $$renderer2.push(`<span class="color-swatch svelte-bz0eqc"${attr_style("", { "--swatch": current })}>`);
      push_element($$renderer2, "span", 119, 2);
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(` <i class="i-tabler:chevron-down svelte-bz0eqc" aria-hidden="true">`);
      push_element($$renderer2, "i", 120, 2);
      $$renderer2.push(`</i>`);
      pop_element();
      $$renderer2.push(`</button>`);
      pop_element();
      $$renderer2.push(` <div class="cv-color-picker no-print svelte-bz0eqc"${attr("id", popupId)} popover="manual" role="dialog" aria-label="Text color">`);
      push_element($$renderer2, "div", 123, 0);
      $$renderer2.push(`<div class="picker-head svelte-bz0eqc">`);
      push_element($$renderer2, "div", 124, 2);
      $$renderer2.push(`<strong>`);
      push_element($$renderer2, "strong", 124, 27);
      $$renderer2.push(`Text color</strong>`);
      pop_element();
      $$renderer2.push(`<span class="svelte-bz0eqc">`);
      push_element($$renderer2, "span", 124, 54);
      $$renderer2.push(`${escape_html(chosen())}</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="palette svelte-bz0eqc" role="group" aria-label="Color palette">`);
      push_element($$renderer2, "div", 125, 2);
      $$renderer2.push(`<button type="button" aria-label="Template color" title="Template color"${attr("aria-pressed", value === void 0)} class="svelte-bz0eqc">`);
      push_element($$renderer2, "button", 126, 4);
      $$renderer2.push(`<i class="i-tabler:restore" aria-hidden="true">`);
      push_element($$renderer2, "i", 127, 6);
      $$renderer2.push(`</i>`);
      pop_element();
      $$renderer2.push(`</button>`);
      pop_element();
      $$renderer2.push(` <!--[-->`);
      const each_array = ensure_array_like(swatches);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let [label, key] = each_array[$$index];
        $$renderer2.push(`<button type="button"${attr("aria-label", label)}${attr("title", label)}${attr("aria-pressed", value === key)} class="svelte-bz0eqc">`);
        push_element($$renderer2, "button", 130, 6);
        $$renderer2.push(`<span class="color-swatch svelte-bz0eqc"${attr_style("", { "--swatch": swatchColor(key) })}>`);
        push_element($$renderer2, "span", 131, 8);
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(`</button>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <div class="custom svelte-bz0eqc">`);
      push_element($$renderer2, "div", 135, 2);
      $$renderer2.push(`<label${attr("for", `${popupId}-hex`)}>`);
      push_element($$renderer2, "label", 136, 4);
      $$renderer2.push(`Custom</label>`);
      pop_element();
      $$renderer2.push(` <input${attr("id", `${popupId}-hex`)} class="hex svelte-bz0eqc" type="text" maxlength="7" spellcheck="false" autocomplete="off" placeholder="#RRGGBB"${attr("aria-invalid", invalid)}${attr("value", hex)}/>`);
      push_element($$renderer2, "input", 137, 4);
      pop_element();
      $$renderer2.push(` <input type="color" aria-label="Custom color picker"${attr("value", computedHex(current))} class="svelte-bz0eqc"/>`);
      push_element($$renderer2, "input", 141, 4);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (lowContrast()) {
        $$renderer2.push(`<!--[1--><p class="notice svelte-bz0eqc" role="status">`);
        push_element($$renderer2, "p", 147, 4);
        $$renderer2.push(`<i class="i-tabler:alert-triangle" aria-hidden="true">`);
        push_element($$renderer2, "i", 147, 36);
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
      let { canvas, wrap, scale, mobile = false } = $$props;
      let tick2 = 0;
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
      const mobileBarStyle = derived(() => {
        if (!mobile) return "";
        const viewport = window.visualViewport;
        const height = viewport?.height ?? window.innerHeight;
        const bottom = Math.max(0, window.innerHeight - (height + (viewport?.offsetTop ?? 0)));
        return bottom > 60 ? `bottom:${bottom + 8}px;` : `bottom:calc(${bottom + 69}px + env(safe-area-inset-bottom));`;
      });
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
        if (!d || !wrap || mobile) return [];
        const out = [];
        d.querySelectorAll("[data-gap]").forEach((el) => {
          const prev = el.previousElementSibling;
          if (!prev || prev.dataset.gapKind !== el.dataset.gapKind) return;
          const a = rel(prev);
          const b = rel(el);
          const gap = b.y - (a.y + a.h);
          const h = Math.max(gap, 12);
          const zoom = parseFloat(getComputedStyle(el).zoom) || 1;
          const unit = Math.max(0.01, scale * zoom);
          out.push({
            id: el.dataset.gap,
            kind: el.dataset.gapKind,
            x: Math.min(a.x, b.x),
            w: Math.max(a.w, b.w),
            y: a.y + a.h + gap / 2 - h / 2,
            h,
            value: Math.max(0, Math.round(gap / unit)),
            unit
          });
        });
        return out;
      });
      let drag = null;
      let hoverZone = null;
      const tipFor = derived(() => zones().find((z) => z.id === hoverZone) ?? null);
      $$renderer2.push(`<div class="edit-layer edit-chrome no-print">`);
      push_element($$renderer2, "div", 397, 0);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(editDots());
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let { id, box } = each_array[$$index];
        $$renderer2.push(`<span class="edit-dot" aria-hidden="true"${attr_style("", { left: `${box.x + box.w - 3}px`, top: `${box.y - 3}px` })}>`);
        push_element($$renderer2, "span", 399, 4);
        $$renderer2.push(`</span>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--> `);
      if (hoverBox()) {
        $$renderer2.push(`<!--[0--><div class="edit-box"${attr_style(`left:${stringify(hoverBox().x)}px;top:${stringify(hoverBox().y)}px;width:${stringify(hoverBox().w)}px;height:${stringify(hoverBox().h)}px;`)}>`);
        push_element($$renderer2, "div", 403, 4);
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (selBox()) {
        $$renderer2.push(`<!--[0--><div class="edit-box is-selected"${attr_style(`left:${stringify(selBox().x)}px;top:${stringify(selBox().y)}px;width:${stringify(selBox().w)}px;height:${stringify(selBox().h)}px;`)}>`);
        push_element($$renderer2, "div", 406, 4);
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (dropBox()) {
        $$renderer2.push(`<!--[0--><div class="edit-box is-drop"${attr_style(`left:${stringify(dropBox().x)}px;top:${stringify(dropBox().y)}px;width:${stringify(dropBox().w)}px;height:${stringify(dropBox().h)}px;`)}>`);
        push_element($$renderer2, "div", 410, 4);
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (selBox() && metrics() && (!mobile || true)) {
        $$renderer2.push("<!--[0-->");
        const pos = barPos(selBox(), barH);
        $$renderer2.push(`<div${attr_class("edit-bar svelte-c21xyg", void 0, { "touch-toolbar": mobile })} role="toolbar" tabindex="-1"${attr("aria-label", `Edit ${stringify(selLabel())}`)}${attr_style(mobile ? mobileBarStyle() : `left:${pos.left}px;top:${pos.top}px;max-width:${Math.max(120, usableW() - 16)}px;`)}>`);
        push_element($$renderer2, "div", 417, 4);
        $$renderer2.push(`<span class="tb-tag svelte-c21xyg">`);
        push_element($$renderer2, "span", 429, 6);
        $$renderer2.push(`${escape_html(selLabel())}</span>`);
        pop_element();
        $$renderer2.push(` <span class="tb-sep svelte-c21xyg">`);
        push_element($$renderer2, "span", 430, 6);
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(` `);
        $$renderer2.select(
          {
            "aria-label": "Font family",
            value: metrics().font,
            onchange: (e) => setFont(e.target.value),
            class: ""
          },
          ($$renderer3) => {
            $$renderer3.option({ value: "" }, ($$renderer4) => {
              push_element($$renderer4, "option", 432, 8);
              $$renderer4.push(`Template font`);
              pop_element();
            });
            $$renderer3.push(`<!--[-->`);
            const each_array_1 = ensure_array_like(Object.entries(FONT_FAMILIES));
            for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
              let [key, f] = each_array_1[$$index_1];
              $$renderer3.option({ value: key }, ($$renderer4) => {
                push_element($$renderer4, "option", 434, 10);
                $$renderer4.push(`${escape_html(f.label)}`);
                pop_element();
              });
            }
            $$renderer3.push(`<!--]-->`);
          },
          "svelte-c21xyg"
        );
        $$renderer2.push(` <span class="tb-sep svelte-c21xyg">`);
        push_element($$renderer2, "span", 437, 6);
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(` <button type="button" class="tb svelte-c21xyg" aria-label="Decrease font size"${attr("disabled", metrics().size <= 6, true)}>`);
        push_element($$renderer2, "button", 438, 6);
        $$renderer2.push(`−</button>`);
        pop_element();
        $$renderer2.push(` <span class="tb-size svelte-c21xyg">`);
        push_element($$renderer2, "span", 439, 6);
        $$renderer2.push(`<input type="number" min="6" max="72" step="any" aria-label="Font size in points"${attr("value", metrics().size)} class="svelte-c21xyg"/>`);
        push_element($$renderer2, "input", 440, 8);
        pop_element();
        $$renderer2.push(` <span aria-hidden="true">`);
        push_element($$renderer2, "span", 445, 8);
        $$renderer2.push(`pt</span>`);
        pop_element();
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(` <button type="button" class="tb svelte-c21xyg" aria-label="Increase font size"${attr("disabled", metrics().size >= 72, true)}>`);
        push_element($$renderer2, "button", 447, 6);
        $$renderer2.push(`+</button>`);
        pop_element();
        $$renderer2.push(` <span class="tb-sep svelte-c21xyg">`);
        push_element($$renderer2, "span", 448, 6);
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(` <span${attr("title", metrics().canBold ? "Bold" : "This font has no matching weight. Choose a different font to toggle bold.")}>`);
        push_element($$renderer2, "span", 449, 6);
        $$renderer2.push(`<button type="button" class="tb svelte-c21xyg" aria-label="Bold"${attr("aria-pressed", metrics().bold)}${attr("disabled", !metrics().canBold, true)}>`);
        push_element($$renderer2, "button", 450, 8);
        $$renderer2.push(`<b>`);
        push_element($$renderer2, "b", 450, 162);
        $$renderer2.push(`B</b>`);
        pop_element();
        $$renderer2.push(`</button>`);
        pop_element();
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(` <span${attr("title", metrics().canItalic ? "Italic" : "This font has no matching italic or regular face. Choose a different font to toggle italic.")}>`);
        push_element($$renderer2, "span", 452, 6);
        $$renderer2.push(`<button type="button" class="tb svelte-c21xyg" aria-label="Italic"${attr("aria-pressed", metrics().italic)}${attr("disabled", !metrics().canItalic, true)}>`);
        push_element($$renderer2, "button", 453, 8);
        $$renderer2.push(`<i>`);
        push_element($$renderer2, "i", 453, 172);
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
            positionVersion: tick2,
            onchoose: (color) => patch()
          });
        }
        $$renderer2.push(`<!----> <span class="tb-sep svelte-c21xyg">`);
        push_element($$renderer2, "span", 460, 6);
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
          $$renderer2.push(`<button type="button" class="tb svelte-c21xyg"${attr("aria-label", `Align ${stringify(a)}`)}${attr("aria-pressed", metrics().align === a)}>`);
          push_element($$renderer2, "button", 462, 8);
          $$renderer2.push(`<i${attr_class(clsx(icon), "svelte-c21xyg")}>`);
          push_element($$renderer2, "i", 463, 10);
          $$renderer2.push(`</i>`);
          pop_element();
          $$renderer2.push(`</button>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--> <span class="tb-sep svelte-c21xyg">`);
        push_element($$renderer2, "span", 466, 6);
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(` <button type="button" class="tb svelte-c21xyg"${attr("disabled", !metrics().edited, true)}>`);
        push_element($$renderer2, "button", 467, 6);
        $$renderer2.push(`<i class="i-tabler:restore" style="margin-right: 4px;">`);
        push_element($$renderer2, "i", 468, 8);
        $$renderer2.push(`</i>`);
        pop_element();
        $$renderer2.push(`Reset this block</button>`);
        pop_element();
        $$renderer2.push(` `);
        if (mobile) {
          $$renderer2.push(`<!--[0--><button type="button" class="tb svelte-c21xyg" aria-label="Close formatting toolbar">`);
          push_element($$renderer2, "button", 471, 8);
          $$renderer2.push(`<i class="i-tabler:x" aria-hidden="true">`);
          push_element($$renderer2, "i", 472, 10);
          $$renderer2.push(`</i>`);
          pop_element();
          $$renderer2.push(`</button>`);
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
      if (showSecBar() && secBox() && secId()) {
        $$renderer2.push(`<!--[0--><div class="edit-bar" role="toolbar" tabindex="-1"${attr("aria-label", `Section ${stringify(secBox().title)}`)}${attr_style(`left:${stringify(Math.max(8, Math.min(secBox().box.x + secBox().box.w - secBarW, usableW() - secBarW - 8)))}px;top:${stringify(Math.max(4, secBox().box.y - 36))}px;`)}>`);
        push_element($$renderer2, "div", 481, 4);
        {
          $$renderer2.push("<!--[-1-->");
          if (canMoveRegion()) {
            $$renderer2.push(`<!--[0--><button type="button" class="tb svelte-c21xyg" draggable="true" aria-label="Drag to another region" title="Drag to another region" style="cursor: grab;">`);
            push_element($$renderer2, "button", 506, 10);
            $$renderer2.push(`<i class="i-tabler:grip-vertical">`);
            push_element($$renderer2, "i", 515, 11);
            $$renderer2.push(`</i>`);
            pop_element();
            $$renderer2.push(`</button>`);
            pop_element();
            $$renderer2.push(` <span class="tb-sep">`);
            push_element($$renderer2, "span", 516, 10);
            $$renderer2.push(`</span>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> <button type="button" class="tb svelte-c21xyg" aria-label="Rename section" title="Rename">`);
          push_element($$renderer2, "button", 518, 8);
          $$renderer2.push(`<i class="i-tabler:pencil">`);
          push_element($$renderer2, "i", 518, 106);
          $$renderer2.push(`</i>`);
          pop_element();
          $$renderer2.push(`</button>`);
          pop_element();
          $$renderer2.push(` <button type="button" class="tb svelte-c21xyg" aria-label="Hide section" title="Hide">`);
          push_element($$renderer2, "button", 519, 8);
          $$renderer2.push(`<i class="i-tabler:eye-off">`);
          push_element($$renderer2, "i", 519, 139);
          $$renderer2.push(`</i>`);
          pop_element();
          $$renderer2.push(`</button>`);
          pop_element();
          $$renderer2.push(` <span class="tb-sep">`);
          push_element($$renderer2, "span", 520, 8);
          $$renderer2.push(`</span>`);
          pop_element();
          $$renderer2.push(` <button type="button" class="tb svelte-c21xyg" aria-label="Move section up" title="Move up"${attr("disabled", !canNudge(secId(), -1), true)}>`);
          push_element($$renderer2, "button", 521, 8);
          $$renderer2.push(`<i class="i-tabler:arrow-up">`);
          push_element($$renderer2, "i", 521, 158);
          $$renderer2.push(`</i>`);
          pop_element();
          $$renderer2.push(`</button>`);
          pop_element();
          $$renderer2.push(` <button type="button" class="tb svelte-c21xyg" aria-label="Move section down" title="Move down"${attr("disabled", !canNudge(secId(), 1), true)}>`);
          push_element($$renderer2, "button", 522, 8);
          $$renderer2.push(`<i class="i-tabler:arrow-down">`);
          push_element($$renderer2, "i", 522, 160);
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
        push_element($$renderer2, "div", 530, 4);
        $$renderer2.push(`<span class="gap-grip">`);
        push_element($$renderer2, "span", 551, 6);
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--> `);
      if (tipFor()) {
        $$renderer2.push(`<!--[0--><div class="gap-tip"${attr_style(`left:${stringify(tipFor().x + tipFor().w / 2 + 28)}px;top:${stringify(tipFor().y + tipFor().h / 2 - 11)}px;`)}>`);
        push_element($$renderer2, "div", 555, 4);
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
      let isMobile = false;
      let canvasEl = null;
      let wrapEl = null;
      let paperWidth = 0;
      let paperHeight = 0;
      const mobileScale = derived(
        () => 1
      );
      const effectiveMode = derived(() => ui.mode);
      prevent_snippet_stringification(tabs);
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
          push_element($$renderer3, "button", 85, 4);
          if (tab.id === "edit") {
            $$renderer3.push(`<!--[0--><i class="i-fa-regular:edit">`);
            push_element($$renderer3, "i", 100, 29);
            $$renderer3.push(`</i>`);
            pop_element();
          } else {
            $$renderer3.push(`<!--[-1--><i class="i-fluent:eye-28-regular">`);
            push_element($$renderer3, "i", 100, 69);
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
        push_element($$renderer2, "div", 108, 2);
        $$renderer2.push(`<aside class="panel" style="height: 100%;" aria-label="Editor">`);
        push_element($$renderer2, "aside", 118, 4);
        Panel_header($$renderer2);
        $$renderer2.push(`<!----> <div class="scrollbar" style="flex: 1; min-height: 0; overflow-y: auto;">`);
        push_element($$renderer2, "div", 120, 6);
        Editor($$renderer2);
        $$renderer2.push(`<!----></div>`);
        pop_element();
        $$renderer2.push(` `);
        Status_bar($$renderer2);
        $$renderer2.push(`<!----></aside>`);
        pop_element();
        $$renderer2.push(` <div${attr_class("canvas-wrap", void 0, { "drawer-open": session.drawer })}>`);
        push_element($$renderer2, "div", 127, 4);
        $$renderer2.push(`<div class="canvas scrollbar">`);
        push_element($$renderer2, "div", 128, 6);
        $$renderer2.push(`<div class="doc" id="resume"${attr("data-avoid-split", layout.avoidSplit)}${attr_style(`scale: ${stringify(ui.viewScale / 100)}; ${stringify(docStyle())}`)}>`);
        push_element($$renderer2, "div", 129, 8);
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
        $$renderer2.push(`<!--[-1--><div${attr_class("workspace-tab svelte-wyi3oq", void 0, { "mobile-workspace": isMobile })}${attr("inert", isMobile, true)}${attr_style(` min-height: calc(100dvh - var(--topbar-h)); background: var(--page-bg); padding-bottom: ${"0"}; `)}>`);
        push_element($$renderer2, "div", 145, 2);
        {
          $$renderer2.push(`<!--[0--><div class="no-print" style="display: flex; justify-content: center; padding: 16px 16px 0;">`);
          push_element($$renderer2, "div", 157, 6);
          $$renderer2.push(`<div class="seg" role="group" aria-label="View">`);
          push_element($$renderer2, "div", 158, 8);
          tabs($$renderer2, false);
          $$renderer2.push(`<!----></div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--> `);
        {
          $$renderer2.push(`<!--[0--><div class="panel" style="max-width: 720px; margin: 16px auto; border: 1px solid var(--border); border-radius: var(--radius-card); overflow: clip;">`);
          push_element($$renderer2, "div", 165, 6);
          Panel_header($$renderer2);
          $$renderer2.push(`<!----> `);
          Editor($$renderer2);
          $$renderer2.push(`<!----></div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--> <div${attr_class("canvas-wrap svelte-wyi3oq", void 0, {
          "tab-hidden": mobileTab !== "preview",
          "mobile-paper": isMobile,
          "actual-size": isMobile,
          "drawer-open": session.drawer
        })}${attr_style(`min-height: calc(100dvh - var(--topbar-h) - ${"64px"}); margin-top: ${"16px"};`)}>`);
        push_element($$renderer2, "div", 171, 4);
        $$renderer2.push(`<div class="canvas scrollbar svelte-wyi3oq"${attr_style("", { padding: "16px 16px 96px" })}>`);
        push_element($$renderer2, "div", 180, 6);
        $$renderer2.push(`<div class="paper-frame svelte-wyi3oq"${attr_style("", {
          "--fitted-width": `${paperWidth * mobileScale()}px`,
          "--fitted-height": `${paperHeight * mobileScale()}px`,
          "--paper-scale": mobileScale()
        })}>`);
        push_element($$renderer2, "div", 181, 8);
        $$renderer2.push(`<div class="doc svelte-wyi3oq" id="resume"${attr("data-avoid-split", layout.avoidSplit)}${attr_style(`${`scale:${ui.viewScale / 100};`} ${docStyle()}`)}>`);
        push_element($$renderer2, "div", 186, 10);
        children?.($$renderer2);
        $$renderer2.push(`<!----></div>`);
        pop_element();
        $$renderer2.push(`</div>`);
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
      Customize_drawer($$renderer2, { mobile: isMobile });
      $$renderer2.push(`<!---->`);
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
      Ui($$renderer2, {
        children: prevent_snippet_stringification(($$renderer3) => {
          Resume($$renderer3);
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
