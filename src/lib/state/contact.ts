import type { ContactEntry, ContactKind, Details } from "./types";
import type { FigIconName } from "$lib/ui/figicons";

// Pure contact model: no runes, so it can be used (and tested) anywhere.

export type BuiltinContactKind = Exclude<ContactKind, "custom">;

/** Same labels, input types and icons the fields had in the Personal Info card. */
export const CONTACT_META: Record<
  BuiltinContactKind,
  { label: string; type: string; placeholder: string; icon: FigIconName }
> = {
  email: { label: "Email address", type: "email", placeholder: "you@example.com", icon: "mail-lg" },
  phone: { label: "Phone", type: "text", placeholder: "+1 555 000 0000", icon: "phone-lg" },
  location: { label: "Location", type: "text", placeholder: "City, Country", icon: "pin-lg" },
  website: { label: "Website", type: "url", placeholder: "https://yoursite.com", icon: "globe-lg" },
  github: { label: "GitHub", type: "text", placeholder: "username", icon: "card-lg" },
  linkedin: { label: "LinkedIn", type: "text", placeholder: "linkedin.com/in/username", icon: "link-lg" },
};

/** Default order. Also the menu order when adding a removed item back. */
export const CONTACT_KINDS = Object.keys(CONTACT_META) as BuiltinContactKind[];

export const defaultContact = (): ContactEntry[] =>
  CONTACT_KINDS.map((kind) => ({ id: kind, kind, hidden: false }));

const isKind = (k: unknown): k is ContactKind => k === "custom" || CONTACT_KINDS.includes(k as BuiltinContactKind);

/**
 * Accepts whatever was saved (possibly nothing, possibly junk) and returns a valid list.
 * An old CV without contact settings gets the defaults; a saved list is trusted, so a kind
 * that is not in it stays deleted.
 */
export function normalizeContact(raw: unknown): ContactEntry[] {
  if (!Array.isArray(raw)) return defaultContact();
  const seen = new Set<string>();
  const out: ContactEntry[] = [];
  for (const r of raw) {
    if (!r || typeof r !== "object" || !isKind((r as ContactEntry).kind)) continue;
    const e = r as ContactEntry;
    const id = e.kind === "custom" ? (typeof e.id === "string" && e.id ? e.id : "") : e.kind;
    if (!id || seen.has(id)) continue;
    seen.add(id);
    out.push(
      e.kind === "custom"
        ? { id, kind: "custom", hidden: !!e.hidden, label: String(e.label ?? ""), value: String(e.value ?? "") }
        : { id, kind: e.kind, hidden: !!e.hidden },
    );
  }
  return out;
}

export const detailKey = (kind: BuiltinContactKind) => kind as keyof Details;
