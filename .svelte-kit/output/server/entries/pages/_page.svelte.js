import { e as escape_html, F as FILENAME, c as attr_class, a as attr, s as stringify, f as clsx, d as derived, g as bind_props, p as prevent_snippet_stringification, b as ensure_array_like, i as attr_style } from "../../chunks/index.js";
import { h as html, p as paper, T as Tile, M as Minimal, D as Default } from "../../chunks/tile.js";
import { p as push_element, a as pop_element, v as validate_snippet_args } from "../../chunks/dev.js";
import { p as page } from "../../chunks/index2.js";
import { F as Fig_icon, a as sectionById, e as editorTitle, b as deleteSection, c as data, l as layout, u as ui, S as SPACING_LIMITS, f as FONT_FAMILIES, P as PRESETS, g as activePreset, s as session, h as canNudge, i as docStyle } from "../../chunks/layout.svelte.js";
import "clsx";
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
        $$renderer2.push(`<!--[0--><div class="dialog-scrim">`);
        push_element($$renderer2, "div", 21, 2);
        $$renderer2.push(`<div class="dialog" role="alertdialog" aria-modal="true" aria-labelledby="dlg-title" aria-describedby="dlg-msg" tabindex="-1">`);
        push_element($$renderer2, "div", 22, 4);
        $$renderer2.push(`<h3 id="dlg-title">`);
        push_element($$renderer2, "h3", 31, 6);
        $$renderer2.push(`${escape_html(title)}</h3>`);
        pop_element();
        $$renderer2.push(` <p id="dlg-msg">`);
        push_element($$renderer2, "p", 32, 6);
        $$renderer2.push(`${escape_html(message)}</p>`);
        pop_element();
        $$renderer2.push(` <div class="dialog-actions">`);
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
      push_element($$renderer2, "section", 140, 0);
      $$renderer2.push(`<div class="ed-section-head">`);
      push_element($$renderer2, "div", 151, 2);
      $$renderer2.push(`<div class="ed-head-left ed-section-title">`);
      push_element($$renderer2, "div", 152, 4);
      if (sec()) {
        $$renderer2.push(`<!--[0--><button type="button" class="grip" draggable="true"${attr("aria-label", `Reorder ${stringify(shownTitle())}. Drag, or use the up and down arrow keys.`)}>`);
        push_element($$renderer2, "button", 154, 8);
        Fig_icon($$renderer2, { name: "grip" });
        $$renderer2.push(`<!----></button>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <span class="ed-section-icon">`);
      push_element($$renderer2, "span", 167, 6);
      Fig_icon($$renderer2, { name: icon });
      $$renderer2.push(`<!----></span>`);
      pop_element();
      $$renderer2.push(` `);
      if (sec()) {
        $$renderer2.push(`<!--[1--><button type="button" class="title-btn" title="Click to rename">`);
        push_element($$renderer2, "button", 183, 8);
        $$renderer2.push(`<span>`);
        push_element($$renderer2, "span", 184, 10);
        $$renderer2.push(`${escape_html(shownTitle())}</span>`);
        pop_element();
        $$renderer2.push(` <i class="i-tabler:pencil pencil" aria-hidden="true">`);
        push_element($$renderer2, "i", 185, 10);
        $$renderer2.push(`</i>`);
        pop_element();
        $$renderer2.push(`</button>`);
        pop_element();
      } else {
        $$renderer2.push(`<!--[-1--><span style="padding: 2px 6px;">`);
        push_element($$renderer2, "span", 188, 8);
        $$renderer2.push(`${escape_html(shownTitle())}</span>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--> `);
      if (countLabel()) {
        $$renderer2.push(`<!--[0--><span class="tag tag-sm">`);
        push_element($$renderer2, "span", 191, 22);
        $$renderer2.push(`${escape_html(countLabel())}</span>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (sec()?.hidden) {
        $$renderer2.push(`<!--[0--><span class="hidden-tag">`);
        push_element($$renderer2, "span", 192, 23);
        $$renderer2.push(`Hidden</span>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <button type="button" class="ed-head-toggle"${attr("aria-expanded", open)}${attr("aria-label", `${"Collapse"} ${stringify(shownTitle())}`)}>`);
      push_element($$renderer2, "button", 195, 4);
      $$renderer2.push(`</button>`);
      pop_element();
      $$renderer2.push(` `);
      if (sec()) {
        $$renderer2.push(`<!--[0--><button type="button" class="icon-btn"${attr("aria-pressed", sec().hidden)}${attr("aria-label", sec().hidden ? `Show ${shownTitle()} on the resume` : `Hide ${shownTitle()} from the resume`)}${attr("title", sec().hidden ? "Show section" : "Hide section")}>`);
        push_element($$renderer2, "button", 204, 6);
        $$renderer2.push(`<i${attr_class(clsx(sec().hidden ? "i-tabler:eye-off" : "i-tabler:eye"))}>`);
        push_element($$renderer2, "i", 212, 8);
        $$renderer2.push(`</i>`);
        pop_element();
        $$renderer2.push(`</button>`);
        pop_element();
        $$renderer2.push(` <div class="menu-wrap">`);
        push_element($$renderer2, "div", 215, 6);
        $$renderer2.push(`<button type="button" class="icon-btn" aria-haspopup="menu"${attr("aria-expanded", menuOpen)}${attr("aria-label", `${stringify(shownTitle())} options`)}>`);
        push_element($$renderer2, "button", 216, 8);
        $$renderer2.push(`<i class="i-tabler:dots">`);
        push_element($$renderer2, "i", 224, 10);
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
      push_element($$renderer2, "button", 265, 4);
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
        push_element($$renderer2, "div", 271, 4);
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
Details[FILENAME] = "src/lib/editor/details.svelte";
function Details($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        CollapsibleSection($$renderer3, {
          title: "Personal Info",
          icon: "id-card",
          defaultOpen: true,
          children: prevent_snippet_stringification(($$renderer4) => {
            $$renderer4.push(`<div class="ed-grid">`);
            push_element($$renderer4, "div", 8, 2);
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
            Field($$renderer4, {
              id: "email",
              label: "Email address",
              type: "email",
              placeholder: "you@example.com",
              icon: "mail-lg",
              get value() {
                return data.details.email;
              },
              set value($$value) {
                data.details.email = $$value;
                $$settled = false;
              }
            });
            $$renderer4.push(`<!----> `);
            Field($$renderer4, {
              id: "phone",
              label: "Phone",
              placeholder: "+1 555 000 0000",
              icon: "phone-lg",
              get value() {
                return data.details.phone;
              },
              set value($$value) {
                data.details.phone = $$value;
                $$settled = false;
              }
            });
            $$renderer4.push(`<!----> `);
            Field($$renderer4, {
              id: "location",
              label: "Location",
              placeholder: "City, Country",
              icon: "pin-lg",
              get value() {
                return data.details.location;
              },
              set value($$value) {
                data.details.location = $$value;
                $$settled = false;
              }
            });
            $$renderer4.push(`<!----> `);
            Field($$renderer4, {
              id: "website",
              label: "Website",
              type: "url",
              placeholder: "https://yoursite.com",
              icon: "globe-lg",
              get value() {
                return data.details.website;
              },
              set value($$value) {
                data.details.website = $$value;
                $$settled = false;
              }
            });
            $$renderer4.push(`<!----> `);
            Field($$renderer4, {
              id: "github",
              label: "GitHub",
              placeholder: "username",
              icon: "card-lg",
              get value() {
                return data.details.github;
              },
              set value($$value) {
                data.details.github = $$value;
                $$settled = false;
              }
            });
            $$renderer4.push(`<!----> `);
            Field($$renderer4, {
              id: "linkedin",
              label: "LinkedIn",
              placeholder: "linkedin.com/in/username",
              icon: "link-lg",
              get value() {
                return data.details.linkedin;
              },
              set value($$value) {
                data.details.linkedin = $$value;
                $$settled = false;
              }
            });
            $$renderer4.push(`<!----></div>`);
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
List_section[FILENAME] = "src/lib/editor/list-section.svelte";
function List_section($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { sectionId } = $$props;
      const sec = derived(() => sectionById(sectionId));
      const filled = derived(() => sec() ? sec().items.filter((i) => i.trim()).length : 0);
      if (sec()) {
        $$renderer2.push("<!--[0-->");
        CollapsibleSection($$renderer2, {
          sectionId,
          icon: "bullet-handle",
          count: filled(),
          unit: ["point", "points"],
          children: prevent_snippet_stringification(($$renderer3) => {
            if (sec().items.length === 0) {
              $$renderer3.push(`<!--[0--><p class="ed-empty">`);
              push_element($$renderer3, "p", 32, 6);
              $$renderer3.push(`No bullet points yet.</p>`);
              pop_element();
            } else {
              $$renderer3.push(`<!--[-1--><div class="ed-stack" style="margin-bottom: 12px;">`);
              push_element($$renderer3, "div", 34, 6);
              $$renderer3.push(`<!--[-->`);
              const each_array = ensure_array_like(sec().items);
              for (let i = 0, $$length = each_array.length; i < $$length; i++) {
                each_array[i];
                $$renderer3.push(`<div class="bullet-row">`);
                push_element($$renderer3, "div", 36, 10);
                $$renderer3.push(`<input class="input" type="text" placeholder="Bullet point"${attr("aria-label", `Bullet point ${stringify(i + 1)}`)}${attr("value", sec().items[i])}/>`);
                push_element($$renderer3, "input", 37, 12);
                pop_element();
                $$renderer3.push(` <button type="button" class="icon-btn is-danger"${attr("aria-label", `Remove bullet point ${stringify(i + 1)}`)}>`);
                push_element($$renderer3, "button", 46, 12);
                $$renderer3.push(`<i class="i-mi:delete">`);
                push_element($$renderer3, "i", 47, 14);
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
            push_element($$renderer3, "button", 54, 4);
            Fig_icon($$renderer3, { name: "plus-sm" });
            $$renderer3.push(`<!----> Add bullet point</button>`);
            pop_element();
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
      push_element($$renderer2, "div", 25, 0);
      $$renderer2.push(`<button type="button" class="ed-add" style="height: 40px;" aria-haspopup="menu"${attr("aria-expanded", open)}>`);
      push_element($$renderer2, "button", 26, 2);
      Fig_icon($$renderer2, { name: "plus-md" });
      $$renderer2.push(`<!----> Add section</button>`);
      pop_element();
      $$renderer2.push(` `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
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
      const isTile = derived(() => page.url.searchParams.get("theme") === "tile");
      $$renderer2.push(`<div class="panel-body">`);
      push_element($$renderer2, "div", 16, 0);
      Details($$renderer2);
      $$renderer2.push(`<!----> `);
      if (isTile()) {
        $$renderer2.push(`<!--[0--><p class="ed-hint" style="margin: 0;">`);
        push_element($$renderer2, "p", 20, 4);
        $$renderer2.push(`Tile uses a fixed layout: built-in sections keep their position and name. Typography, spacing and added sections still apply.</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <!--[-->`);
      const each_array = ensure_array_like(layout.sections);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let sec = each_array[$$index];
        if (sec.type === "summary") {
          $$renderer2.push("<!--[0-->");
          About($$renderer2);
        } else if (sec.type === "experience") {
          $$renderer2.push("<!--[1-->");
          Workexp($$renderer2);
        } else if (sec.type === "education") {
          $$renderer2.push("<!--[2-->");
          Edu($$renderer2);
        } else if (sec.type === "skills") {
          $$renderer2.push("<!--[3-->");
          Skills($$renderer2);
        } else if (sec.type === "projects") {
          $$renderer2.push("<!--[4-->");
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
      let advancedOpen = false;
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
        push_element($$renderer3, "div", 34, 2);
        $$renderer3.push(`<label class="lbl"${attr("for", `adv-${stringify(key)}`)}>`);
        push_element($$renderer3, "label", 35, 4);
        $$renderer3.push(`${escape_html(label)}</label>`);
        pop_element();
        $$renderer3.push(` <span class="lbl">`);
        push_element($$renderer3, "span", 36, 4);
        $$renderer3.push(`${escape_html(unit)}</span>`);
        pop_element();
        $$renderer3.push(` <div class="adv-ctl">`);
        push_element($$renderer3, "div", 37, 4);
        $$renderer3.push(`<input type="range"${attr("min", min)}${attr("max", max)}${attr("step", step)}${attr("value", layout.spacing[key])}${attr("aria-label", `${stringify(label)} slider`)}/>`);
        push_element($$renderer3, "input", 38, 6);
        pop_element();
        $$renderer3.push(` <input${attr("id", `adv-${stringify(key)}`)} class="num" type="number"${attr("min", min)}${attr("max", max)}${attr("step", step)}${attr("value", layout.spacing[key])}/>`);
        push_element($$renderer3, "input", 45, 6);
        pop_element();
        $$renderer3.push(` <button type="button" class="icon-btn" style="width: 24px; height: 24px;"${attr("aria-label", `Reset ${stringify(label)}`)} title="Reset"${attr("disabled", isBase(key), true)}>`);
        push_element($$renderer3, "button", 53, 6);
        $$renderer3.push(`<i class="i-tabler:restore">`);
        push_element($$renderer3, "i", 62, 8);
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
      push_element($$renderer2, "aside", 68, 0);
      $$renderer2.push(`<header class="drawer-head">`);
      push_element($$renderer2, "header", 75, 2);
      $$renderer2.push(`<h2 class="panel-title" style="font-size: 18px;">`);
      push_element($$renderer2, "h2", 76, 4);
      Fig_icon($$renderer2, { name: "sliders" });
      $$renderer2.push(`<!----> <span>`);
      push_element($$renderer2, "span", 78, 6);
      $$renderer2.push(`Customize</span>`);
      pop_element();
      $$renderer2.push(`</h2>`);
      pop_element();
      $$renderer2.push(` <span style="display: flex; align-items: center; gap: 8px;">`);
      push_element($$renderer2, "span", 80, 4);
      if (overflow()) {
        $$renderer2.push(`<!--[0--><span class="warn-chip" role="status">`);
        push_element($$renderer2, "span", 82, 8);
        $$renderer2.push(`<i class="i-tabler:alert-triangle" aria-hidden="true">`);
        push_element($$renderer2, "i", 83, 10);
        $$renderer2.push(`</i>`);
        pop_element();
        $$renderer2.push(` Content exceeds 1 page</span>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <button type="button" class="icon-btn" aria-label="Close customize panel">`);
      push_element($$renderer2, "button", 87, 6);
      Fig_icon($$renderer2, { name: "close", scale: 1.4 });
      $$renderer2.push(`<!----></button>`);
      pop_element();
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` <div class="drawer-body scrollbar">`);
      push_element($$renderer2, "div", 99, 2);
      $$renderer2.push(`<section class="group" aria-labelledby="g-type">`);
      push_element($$renderer2, "section", 101, 4);
      $$renderer2.push(`<h3 class="group-title" id="g-type" style="margin: 0;">`);
      push_element($$renderer2, "h3", 102, 6);
      $$renderer2.push(`Typography</h3>`);
      pop_element();
      $$renderer2.push(` <div>`);
      push_element($$renderer2, "div", 104, 6);
      $$renderer2.push(`<p class="sub-label" id="lbl-font">`);
      push_element($$renderer2, "p", 105, 8);
      $$renderer2.push(`Font family</p>`);
      pop_element();
      $$renderer2.push(` <div class="font-cards" role="radiogroup" aria-labelledby="lbl-font">`);
      push_element($$renderer2, "div", 106, 8);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(FONT_KEYS);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let key = each_array[$$index];
        $$renderer2.push(`<button type="button" role="radio" class="font-card"${attr("aria-checked", layout.fontFamily === key)}>`);
        push_element($$renderer2, "button", 108, 12);
        $$renderer2.push(`<span class="aa"${attr_style(`font-family: ${stringify(FONT_FAMILIES[key].css)};`)} aria-hidden="true">`);
        push_element($$renderer2, "span", 115, 14);
        $$renderer2.push(`Aa</span>`);
        pop_element();
        $$renderer2.push(` <span class="nm">`);
        push_element($$renderer2, "span", 116, 14);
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
      push_element($$renderer2, "div", 122, 6);
      $$renderer2.push(`<p class="sub-label" id="lbl-size">`);
      push_element($$renderer2, "p", 123, 8);
      $$renderer2.push(`Font size</p>`);
      pop_element();
      $$renderer2.push(` <div class="seg seg-fill" role="group" aria-labelledby="lbl-size">`);
      push_element($$renderer2, "div", 124, 8);
      $$renderer2.push(`<!--[-->`);
      const each_array_1 = ensure_array_like(SIZES);
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let [key, label] = each_array_1[$$index_1];
        $$renderer2.push(`<button type="button" class="seg-btn"${attr("aria-pressed", layout.fontSize === key)}>`);
        push_element($$renderer2, "button", 126, 12);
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
      push_element($$renderer2, "section", 135, 4);
      $$renderer2.push(`<h3 class="group-title" id="g-space" style="margin: 0;">`);
      push_element($$renderer2, "h3", 136, 6);
      $$renderer2.push(`Spacing</h3>`);
      pop_element();
      $$renderer2.push(` <div>`);
      push_element($$renderer2, "div", 138, 6);
      $$renderer2.push(`<p class="sub-label" id="lbl-preset">`);
      push_element($$renderer2, "p", 139, 8);
      $$renderer2.push(`Quick presets</p>`);
      pop_element();
      $$renderer2.push(` <div class="seg seg-fill" role="group" aria-labelledby="lbl-preset">`);
      push_element($$renderer2, "div", 140, 8);
      $$renderer2.push(`<!--[-->`);
      const each_array_2 = ensure_array_like(PRESET_LABELS);
      for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
        let [key, label] = each_array_2[$$index_2];
        $$renderer2.push(`<button type="button" class="seg-btn"${attr("aria-pressed", preset() === key)}>`);
        push_element($$renderer2, "button", 142, 12);
        $$renderer2.push(`${escape_html(label)}</button>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` `);
      if (!preset()) {
        $$renderer2.push(`<!--[0--><p class="ed-hint">`);
        push_element($$renderer2, "p", 148, 10);
        $$renderer2.push(`Custom values in use.</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <div>`);
      push_element($$renderer2, "div", 152, 6);
      $$renderer2.push(`<button type="button" class="expander"${attr("aria-expanded", advancedOpen)}>`);
      push_element($$renderer2, "button", 153, 8);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 154, 10);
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
      push_element($$renderer2, "footer", 223, 2);
      $$renderer2.push(`<button type="button" class="link-btn">`);
      push_element($$renderer2, "button", 224, 4);
      $$renderer2.push(`Reset all</button>`);
      pop_element();
      $$renderer2.push(` `);
      if (hasBlockEdits()) {
        $$renderer2.push(`<!--[0--><span class="ed-hint" style="margin: 0;">`);
        push_element($$renderer2, "span", 226, 6);
        $$renderer2.push(`Includes preview edits</span>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></footer>`);
      pop_element();
      $$renderer2.push(`</aside>`);
      pop_element();
    },
    Customize_drawer
  );
}
Customize_drawer.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Preview_editor[FILENAME] = "src/lib/ui/preview-editor.svelte";
function Preview_editor($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { canvas, wrap, scale } = $$props;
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
      const setFont = (v) => {
        return;
      };
      const usableW = derived(() => wrapW() - 0);
      let barW = 0;
      let barH = 36;
      let secBarW = 0;
      const barPos = (b, h) => {
        const above = b.y - h - 8;
        return {
          left: Math.max(8, Math.min(b.x, usableW() - barW - 8)),
          top: above >= 4 ? above : b.y + b.h + 8
        };
      };
      const secId = derived(() => hoverSection);
      const secBox = derived(() => {
        if (!wrap || !secId()) return null;
        const el = q("data-section", secId());
        return el ? { box: rel(el), title: el.dataset.sectionTitle ?? "" } : null;
      });
      const showSecBar = derived(() => !!secBox() && true && true);
      const zones = derived(() => {
        const d = doc();
        if (!d || !wrap) return [];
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
      push_element($$renderer2, "div", 294, 0);
      if (hoverBox()) {
        $$renderer2.push(`<!--[0--><div class="edit-box"${attr_style(`left:${stringify(hoverBox().x)}px;top:${stringify(hoverBox().y)}px;width:${stringify(hoverBox().w)}px;height:${stringify(hoverBox().h)}px;`)}>`);
        push_element($$renderer2, "div", 297, 4);
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (selBox()) {
        $$renderer2.push(`<!--[0--><div class="edit-box is-selected"${attr_style(`left:${stringify(selBox().x)}px;top:${stringify(selBox().y)}px;width:${stringify(selBox().w)}px;height:${stringify(selBox().h)}px;`)}>`);
        push_element($$renderer2, "div", 300, 4);
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (selBox() && metrics()) {
        $$renderer2.push("<!--[0-->");
        const pos = barPos(selBox(), barH);
        $$renderer2.push(`<div class="edit-bar" role="toolbar" tabindex="-1"${attr("aria-label", `Edit ${stringify(selLabel())}`)}${attr_style(`left:${stringify(pos.left)}px;top:${stringify(pos.top)}px;max-width:${stringify(Math.max(240, usableW() - 16))}px;`)}>`);
        push_element($$renderer2, "div", 307, 4);
        $$renderer2.push(`<span class="tb-tag">`);
        push_element($$renderer2, "span", 318, 6);
        $$renderer2.push(`${escape_html(selLabel())}</span>`);
        pop_element();
        $$renderer2.push(` <span class="tb-sep">`);
        push_element($$renderer2, "span", 319, 6);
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
              push_element($$renderer4, "option", 321, 8);
              $$renderer4.push(`Inherited font`);
              pop_element();
            });
            $$renderer3.push(`<!--[-->`);
            const each_array = ensure_array_like(Object.entries(FONT_FAMILIES));
            for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
              let [key, f] = each_array[$$index];
              $$renderer3.option({ value: key }, ($$renderer4) => {
                push_element($$renderer4, "option", 323, 10);
                $$renderer4.push(`${escape_html(f.label)}`);
                pop_element();
              });
            }
            $$renderer3.push(`<!--]-->`);
          }
        );
        $$renderer2.push(` <span class="tb-sep">`);
        push_element($$renderer2, "span", 326, 6);
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(` <button type="button" class="tb" aria-label="Decrease font size">`);
        push_element($$renderer2, "button", 327, 6);
        $$renderer2.push(`−</button>`);
        pop_element();
        $$renderer2.push(` <span class="tb-val" aria-live="polite"${attr("aria-label", `Font size ${stringify(metrics().size)}`)}>`);
        push_element($$renderer2, "span", 328, 6);
        $$renderer2.push(`${escape_html(metrics().size)}</span>`);
        pop_element();
        $$renderer2.push(` <button type="button" class="tb" aria-label="Increase font size">`);
        push_element($$renderer2, "button", 329, 6);
        $$renderer2.push(`+</button>`);
        pop_element();
        $$renderer2.push(` <span class="tb-sep">`);
        push_element($$renderer2, "span", 330, 6);
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(` <button type="button" class="tb" aria-label="Bold"${attr("aria-pressed", metrics().bold)}>`);
        push_element($$renderer2, "button", 331, 6);
        $$renderer2.push(`<b>`);
        push_element($$renderer2, "b", 331, 132);
        $$renderer2.push(`B</b>`);
        pop_element();
        $$renderer2.push(`</button>`);
        pop_element();
        $$renderer2.push(` <button type="button" class="tb" aria-label="Italic"${attr("aria-pressed", metrics().italic)}>`);
        push_element($$renderer2, "button", 332, 6);
        $$renderer2.push(`<i>`);
        push_element($$renderer2, "i", 332, 140);
        $$renderer2.push(`I</i>`);
        pop_element();
        $$renderer2.push(`</button>`);
        pop_element();
        $$renderer2.push(` <span class="tb-sep">`);
        push_element($$renderer2, "span", 333, 6);
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(` <!--[-->`);
        const each_array_1 = ensure_array_like([
          ["left", "i-tabler:align-left"],
          ["center", "i-tabler:align-center"],
          ["right", "i-tabler:align-right"]
        ]);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let [a, icon] = each_array_1[$$index_1];
          $$renderer2.push(`<button type="button" class="tb"${attr("aria-label", `Align ${stringify(a)}`)}${attr("aria-pressed", metrics().align === a)}>`);
          push_element($$renderer2, "button", 335, 8);
          $$renderer2.push(`<i${attr_class(clsx(icon))}>`);
          push_element($$renderer2, "i", 336, 10);
          $$renderer2.push(`</i>`);
          pop_element();
          $$renderer2.push(`</button>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--> <span class="tb-sep">`);
        push_element($$renderer2, "span", 339, 6);
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(` <button type="button" class="tb"${attr("disabled", !metrics().edited, true)}>`);
        push_element($$renderer2, "button", 340, 6);
        $$renderer2.push(`<i class="i-tabler:restore" style="margin-right: 4px;">`);
        push_element($$renderer2, "i", 341, 8);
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
        push_element($$renderer2, "div", 349, 4);
        {
          $$renderer2.push(`<!--[-1--><button type="button" class="tb" aria-label="Rename section" title="Rename">`);
          push_element($$renderer2, "button", 373, 8);
          $$renderer2.push(`<i class="i-tabler:pencil">`);
          push_element($$renderer2, "i", 373, 106);
          $$renderer2.push(`</i>`);
          pop_element();
          $$renderer2.push(`</button>`);
          pop_element();
          $$renderer2.push(` <button type="button" class="tb" aria-label="Hide section" title="Hide">`);
          push_element($$renderer2, "button", 374, 8);
          $$renderer2.push(`<i class="i-tabler:eye-off">`);
          push_element($$renderer2, "i", 374, 139);
          $$renderer2.push(`</i>`);
          pop_element();
          $$renderer2.push(`</button>`);
          pop_element();
          $$renderer2.push(` <span class="tb-sep">`);
          push_element($$renderer2, "span", 375, 8);
          $$renderer2.push(`</span>`);
          pop_element();
          $$renderer2.push(` <button type="button" class="tb" aria-label="Move section up" title="Move up"${attr("disabled", !canNudge(secId(), -1), true)}>`);
          push_element($$renderer2, "button", 376, 8);
          $$renderer2.push(`<i class="i-tabler:arrow-up">`);
          push_element($$renderer2, "i", 376, 158);
          $$renderer2.push(`</i>`);
          pop_element();
          $$renderer2.push(`</button>`);
          pop_element();
          $$renderer2.push(` <button type="button" class="tb" aria-label="Move section down" title="Move down"${attr("disabled", !canNudge(secId(), 1), true)}>`);
          push_element($$renderer2, "button", 377, 8);
          $$renderer2.push(`<i class="i-tabler:arrow-down">`);
          push_element($$renderer2, "i", 377, 160);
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
      const each_array_2 = ensure_array_like(zones());
      for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
        let z = each_array_2[$$index_2];
        $$renderer2.push(`<div${attr_class("gap-zone", void 0, { "is-dragging": drag?.id === z.id })} role="slider" tabindex="0"${attr("aria-label", z.kind === "section" ? "Space between sections" : "Space between entries")} aria-orientation="vertical" aria-valuemin="0"${attr("aria-valuenow", z.value)}${attr("aria-valuetext", `${stringify(z.value)}px`)} title="Drag to adjust · double-click to reset"${attr_style(`left:${stringify(z.x)}px;top:${stringify(z.y)}px;width:${stringify(z.w)}px;height:${stringify(z.h)}px;`)}>`);
        push_element($$renderer2, "div", 385, 4);
        $$renderer2.push(`<span class="gap-grip">`);
        push_element($$renderer2, "span", 406, 6);
        $$renderer2.push(`</span>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--> `);
      if (tipFor()) {
        $$renderer2.push(`<!--[0--><div class="gap-tip"${attr_style(`left:${stringify(tipFor().x + tipFor().w / 2 + 28)}px;top:${stringify(tipFor().y + tipFor().h / 2 - 11)}px;`)}>`);
        push_element($$renderer2, "div", 410, 4);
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
          push_element($$renderer3, "button", 56, 4);
          if (tab.id === "edit") {
            $$renderer3.push(`<!--[0--><i class="i-fa-regular:edit">`);
            push_element($$renderer3, "i", 63, 29);
            $$renderer3.push(`</i>`);
            pop_element();
          } else {
            $$renderer3.push(`<!--[-1--><i class="i-fluent:eye-28-regular">`);
            push_element($$renderer3, "i", 63, 69);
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
        push_element($$renderer2, "div", 71, 2);
        $$renderer2.push(`<aside class="panel" style="height: 100%;" aria-label="Editor">`);
        push_element($$renderer2, "aside", 81, 4);
        Panel_header($$renderer2);
        $$renderer2.push(`<!----> <div class="scrollbar" style="flex: 1; min-height: 0; overflow-y: auto;">`);
        push_element($$renderer2, "div", 83, 6);
        Editor($$renderer2);
        $$renderer2.push(`<!----></div>`);
        pop_element();
        $$renderer2.push(` `);
        Status_bar($$renderer2);
        $$renderer2.push(`<!----></aside>`);
        pop_element();
        $$renderer2.push(` <div${attr_class("canvas-wrap", void 0, { "drawer-open": session.drawer })}>`);
        push_element($$renderer2, "div", 90, 4);
        $$renderer2.push(`<div class="canvas scrollbar">`);
        push_element($$renderer2, "div", 91, 6);
        $$renderer2.push(`<div class="doc" id="resume"${attr("data-avoid-split", layout.avoidSplit)}${attr_style(`scale: ${stringify(ui.viewScale / 100)}; ${stringify(docStyle())}`)}>`);
        push_element($$renderer2, "div", 92, 8);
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
        push_element($$renderer2, "div", 108, 2);
        {
          $$renderer2.push(`<!--[0--><div class="no-print" style="display: flex; justify-content: center; padding: 16px 16px 0;">`);
          push_element($$renderer2, "div", 118, 6);
          $$renderer2.push(`<div class="seg" role="group" aria-label="View">`);
          push_element($$renderer2, "div", 119, 8);
          tabs($$renderer2, false);
          $$renderer2.push(`<!----></div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--> `);
        {
          $$renderer2.push(`<!--[0--><div class="panel" style="max-width: 720px; margin: 16px auto; border: 1px solid var(--border); border-radius: var(--radius-card); overflow: clip;">`);
          push_element($$renderer2, "div", 126, 6);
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
        push_element($$renderer2, "div", 132, 4);
        $$renderer2.push(`<div class="canvas scrollbar" style="padding: 16px 16px 96px;">`);
        push_element($$renderer2, "div", 139, 6);
        $$renderer2.push(`<div class="doc" id="resume"${attr("data-avoid-split", layout.avoidSplit)}${attr_style(`scale: ${stringify(ui.viewScale / 100)}; transform-origin: top center; ${stringify(docStyle())}`)}>`);
        push_element($$renderer2, "div", 140, 8);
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
      let themes = { default: Default, minimal: Minimal, tile: Tile };
      let Component = derived(() => themes[page.url.searchParams.get("theme") || "default"]);
      Ui($$renderer2, {
        children: prevent_snippet_stringification(($$renderer3) => {
          if (Component()) {
            $$renderer3.push("<!--[-->");
            Component()($$renderer3, {});
            $$renderer3.push("<!--]-->");
          } else {
            $$renderer3.push("<!--[!-->");
            $$renderer3.push("<!--]-->");
          }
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
