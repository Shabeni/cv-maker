import { data } from "./index.svelte";
import { CONTACT_KINDS, normalizeContact, type BuiltinContactKind } from "./contact";
import type { ContactEntry, ContactKind } from "./types";

// Contact items: order, hidden and deleted state live in data.contact so they are saved with the CV.

let uid = 0;

/** Current entries; always valid (an old CV with no contact settings gets the defaults). */
export const contactEntries = (): ContactEntry[] => {
  if (!Array.isArray(data.contact)) data.contact = normalizeContact(undefined);
  return data.contact;
};

export const contactValue = (e: ContactEntry): string =>
  ((e.kind === "custom" ? e.value : data.details[e.kind]) ?? "").trim();

/** What the preview and PDF draw: saved order, minus hidden, deleted and empty items. */
export const visibleContact = (only?: ContactKind[]) =>
  contactEntries()
    // `only` lets a template keep showing just the kinds it always showed; custom items always pass.
    .filter((e) => !e.hidden && contactValue(e) && (!only || e.kind === "custom" || only.includes(e.kind)))
    .map((e) => ({ id: e.id, kind: e.kind as ContactKind, label: (e.label ?? "").trim(), value: contactValue(e) }));

export const removedContactKinds = (): BuiltinContactKind[] =>
  CONTACT_KINDS.filter((k) => !contactEntries().some((e) => e.kind === k));

export const moveContact = (id: string, to: number) => {
  const list = contactEntries();
  const from = list.findIndex((e) => e.id === id);
  if (from < 0) return;
  const [item] = list.splice(from, 1);
  list.splice(Math.max(0, Math.min(list.length, to)), 0, item);
};

export const toggleContactHidden = (id: string) => {
  const e = contactEntries().find((x) => x.id === id);
  if (e) e.hidden = !e.hidden;
};

/** Deletes the item and clears its value, so a re-added item starts empty. */
export const removeContact = (id: string) => {
  const list = contactEntries();
  const i = list.findIndex((e) => e.id === id);
  if (i < 0) return;
  const [e] = list.splice(i, 1);
  if (e.kind !== "custom") data.details[e.kind] = null;
};

export const addContact = (kind: ContactKind): string => {
  const id = kind === "custom" ? `contact-${Date.now().toString(36)}-${uid++}` : kind;
  const list = contactEntries();
  if (!list.some((e) => e.id === id)) {
    list.push(kind === "custom" ? { id, kind, hidden: false, label: "", value: "" } : { id, kind, hidden: false });
  }
  return id;
};
