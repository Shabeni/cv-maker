<script lang="ts">
  import FigIcon from "$lib/ui/fig-icon.svelte";
  import { sectionById, spliceSectionItems } from "$lib/state/layout.svelte";
  import { sectionPreset } from "$lib/state/section-presets";
  import CollapsibleSection from "./CollapsibleSection.svelte";
  import PresetEntries from "./preset-entries.svelte";

  let { sectionId }: { sectionId: string } = $props();

  const sec = $derived(sectionById(sectionId));
  const type = $derived(sec?.contentType ?? "text");
  const preset = $derived(sectionPreset(sec?.preset));
  const isRows = $derived(!["text", "divider", "photo"].includes(type));
  const filled = $derived(sec ? sec.items.filter((i) => i.trim()).length : 0);

  const WORDS: Record<string, { one: string; many: string; placeholder: string; add: string }> = {
    bullets: { one: "point", many: "points", placeholder: "Bullet point", add: "Add bullet point" },
    numbered: { one: "item", many: "items", placeholder: "List item", add: "Add item" },
    chips: { one: "chip", many: "chips", placeholder: "e.g. English", add: "Add chip" },
    table: { one: "row", many: "rows", placeholder: "Label — value", add: "Add row" },
  };
  const w = $derived(sec?.preset === "interests"
    ? { one: "interest", many: "interests", placeholder: "e.g. Photography", add: "Add interest" }
    : WORDS[type] ?? WORDS.bullets);

  let focusIndex = $state<number | null>(null);
  let inputs = $state<Record<number, HTMLInputElement | null>>({});

  const add = () => {
    if (!sec) return;
    spliceSectionItems(sec, sec.items.length, 0, "");
    focusIndex = sec.items.length - 1;
  };
  const remove = (i: number) => { if (sec) spliceSectionItems(sec, i, 1); };

  const MARK = /^\s*(?:[-•*–]|\d+[.)])\s+/;
  const lines = (text: string) => text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const looksLikeBullets = (ls: string[]) => ls.length >= 2 && ls.every((l) => MARK.test(l));

  // Pasted plain text stays a text block. If every line starts with "-" or "•", it becomes bullets.
  const onTextPaste = (e: ClipboardEvent) => {
    const text = e.clipboardData?.getData("text") ?? "";
    const ls = lines(text);
    if (!sec || !looksLikeBullets(ls) || (sec.items[0] ?? "").trim()) return;
    e.preventDefault();
    sec.contentType = "bullets";
    spliceSectionItems(sec, 0, sec.items.length, ...ls.map((l) => l.replace(MARK, "")));
  };

  // Pasting several lines into a row splits them into rows (markers stripped).
  const onRowPaste = (e: ClipboardEvent, i: number) => {
    const ls = lines(e.clipboardData?.getData("text") ?? "");
    if (!sec || ls.length < 2) return;
    e.preventDefault();
    spliceSectionItems(sec, i, 1, ...ls.map((l) => l.replace(MARK, "")));
  };

  $effect(() => {
    if (focusIndex !== null) {
      inputs[focusIndex]?.focus();
      focusIndex = null;
    }
  });
</script>

{#if sec}
  <CollapsibleSection
    {sectionId}
    icon="bullet-handle"
    count={sec.entries?.length ?? (isRows ? filled : undefined)}
    unit={sec.entries ? (preset?.key === "languages" ? ["language", "languages"] : ["entry", "entries"])
      : isRows ? [w.one, w.many] : undefined}
  >
    {#if sec.entries && preset?.fields}
      <PresetEntries {sec} {preset} />
    {:else if type === "text"}
      <textarea
        class="input"
        rows="4"
        placeholder="Write a short paragraph"
        aria-label="{sec.title ?? sec.defaultTitle} text"
        bind:value={sec.items[0]}
        onpaste={onTextPaste}
      ></textarea>
    {:else if type === "divider"}
      <p class="ed-hint" style="margin: 0;">A horizontal rule. It has no content; use the eye icon to hide it.</p>
    {:else if type === "photo"}
      <p class="ed-hint" style="margin: 0;">Shows your profile photo. Upload it from Personal Info.</p>
    {:else}
      {#if sec.items.length === 0}
        <p class="ed-empty">Nothing here yet.</p>
      {:else}
        <div class="ed-stack" style="margin-bottom: 12px;">
          {#each sec.items as _item, i}
            <div class="bullet-row">
              <input
                class="input"
                type="text"
                placeholder={w.placeholder}
                aria-label="{w.placeholder} {i + 1}"
                bind:this={inputs[i]}
                bind:value={sec.items[i]}
                onpaste={(e) => onRowPaste(e, i)}
                onkeydown={(e) => e.key === "Enter" && (e.preventDefault(), add())}
              />
              <button type="button" class="icon-btn is-danger" aria-label="Remove {w.placeholder.toLowerCase()} {i + 1}" onclick={() => remove(i)}>
                <i class="i-mi:delete"></i>
              </button>
            </div>
          {/each}
        </div>
      {/if}

      <button type="button" class="ed-add" onclick={add}>
        <FigIcon name="plus-sm" />
        {w.add}
      </button>
    {/if}
  </CollapsibleSection>
{/if}
