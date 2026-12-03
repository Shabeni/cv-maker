<script lang="ts">
  import { formatUrl, textAreaFormat } from "$lib/utils";
  import { data } from "$lib/state/index.svelte";
  import { visibleContact } from "$lib/state/contact.svelte";
  import icons from "$lib/icons";
  import { layout, blk, gapAnchor } from "$lib/state/layout.svelte";
  import { hasLegacyListContent, itemsOf, presetEntriesOf, usesLegacyChips } from "./content.svelte";

  // Same kinds as before (phone, email, website, GitHub), in the saved order.
  const contact = $derived(visibleContact(["phone", "email", "website", "github"]));

  // Tile keeps its fixed grid; sections the user added are appended below it.
  const extra = $derived(
    layout.sections.filter((s) => s.type === "list" && !s.hidden && hasLegacyListContent(s)),
  );
</script>

<div class="tile" style="zoom: var(--fs, 1);">

<div class="text-center border-(y fg) py-6 -mt-3">
  <h1 class="text-4xl tracking-wide">{data.details.name}</h1>
  <p class="uppercase tracking-widest  mt2">
    {data.details.role}
  </p>
</div>

<div
  class=" mt--3 [&>section]:(p3 pb5 pl0) grid-(~ cols-[.3fr_1fr]) rid-rows-4"
>
  <section class="grid gap1 border-(b r fg)">
    <!-- The cell stays (it anchors Tile's grid) but shows no title when nothing is visible. -->
    {#if contact.length}
      <h3 class="uppercase font-bold">Contact</h3>
    {/if}

    {#each contact as c (c.id)}
      {#if c.kind === "website"}
        <a class="frow" href={c.value} target="_blank"
          >{@html icons.globe} {formatUrl(c.value)}
        </a>
      {:else if c.kind === "github"}
        <a class="frow" href={`https://github.com/${c.value}`} target="_blank"
          >{@html icons.github} @{c.value}
        </a>
      {:else if c.kind === "custom"}
        <span class="frow">{c.label ? `${c.label}: ` : ""}{c.value} </span>
      {:else}
        <span class="frow">{@html c.kind === "email" ? icons.mail : icons.phone} {c.value} </span>
      {/if}
    {/each}
  </section>

  <section class="border-(b fg) !pl5">
    <h3 class="uppercase font-bold">Summary</h3>
    <p class="mt-2 text-sm">{data.details.about}</p>
  </section>

  <section class="grid gap1 border-(b r fg)">
    <h3 class="uppercase font-bold">Education</h3>

    <div class="space-y-4">
      {#each data.education as edu}
        <div>
          <p class="font-semibold">{edu.institution}</p>
          <p class="text-sm">{edu.qualification}</p>
          <p class="text-xs text-muted-fg">{edu.date}</p>
          {#if edu.gpa}
            <p class="text-xs">GPA: {edu.gpa}</p>
          {/if}
        </div>
      {/each}
    </div>
  </section>

  <section class="row-span-2 !pl5 flex flex-col gap3">
    <h3 class="uppercase font-bold -mb-2">Work Experience</h3>
    {#each data.workExp as work}
      <div>
        <div class="flex justify-between">
          <span class="font-semibold text-lg">{work.title}</span>
          <span class="text-sm text-muted-fg">{work.date}</span>
        </div>
        <p class="mb2">{work.company}</p>
        <ul class="list-disc ml-5 text-sm space-y-1">
          {#each textAreaFormat(work.desc) as line}
            <li>{line}</li>
          {/each}
        </ul>
      </div>
    {/each}
  </section>

  <section class="flex flex-col gap3 border-( r fg)">
    <h3 class="uppercase font-bold">Skills</h3>

    <ul class="frow flex-wrap">
      {#each data.skills as x}
        <span class="badge-outline brd-fg">{x.name}</span>
      {/each}
    </ul>
  </section>

  <hr class="border-fg col-span-full" />

  <!-- Projects (optional, not in your screenshot) -->
  {#if data.projects.length > 0}
    <section class="col-span-full pl5">
      <h3 class="uppercase font-bold mb3">Projects</h3>
      {#each data.projects as x}
        <div class="brd-fg p3 flex-col flex gap1">
          <div class="flex justify-between items-center">
            <p class="font-semibold">{x.name}</p>
            <a href={x.link} target="_blank">Link</a>
          </div>
          <p class="text-sm">{x.desc}</p>
        </div>
      {/each}
    </section>
  {/if}
</div>

  {#each extra as sec (sec.id)}
    {@const title = sec.title ?? sec.defaultTitle}
    <section class="pl5" data-section={sec.id} data-section-title={title} data-page-break={sec.pageBreak ? "true" : undefined}
      {@attach blk(`section:${sec.id}`, `Section · ${title}`)}
      {@attach gapAnchor(`section:${sec.id}`, "section")}
    >
      <h3 class="uppercase font-bold mb3" {@attach blk(`title:${sec.id}`, "Section title")}>{title}</h3>
      {#if sec.contentType === "entry"}
        <div class="tile-entries">
          {#each presetEntriesOf(sec) as row (row.id)}
            <div data-preset-entry={row.id}
              {@attach blk(`entry:${sec.id}:${row.id}`, "Entry")}
              {@attach gapAnchor(`entry:${sec.id}:${row.id}`, "entry")}
            >
              {#if row.title || row.meta}
                <div class="flex justify-between flex-wrap gap-x-3">
                  {#if row.title}<span class="font-semibold text-lg">{row.title}</span>{/if}
                  {#if row.meta}<span class="text-sm text-muted-fg ml-auto">{row.meta}</span>{/if}
                </div>
              {/if}
              {#if row.org}<p class:mb2={row.bullets.length > 0}>{row.org}</p>{/if}
              {#if row.bullets.length}
                <ul class="list-disc ml-5 text-sm tile-bullets">
                  {#each row.bullets as line, j}
                    <li {@attach blk(`bullet:${sec.id}:${row.id}:${j}`, "Bullet point")}>{line}</li>
                  {/each}
                </ul>
              {/if}
              {#if row.text}<p class="text-sm preset-entry-detail">{row.text}</p>{/if}
              {#if row.link}<a href={row.link.href} target="_blank" rel="noopener noreferrer">{row.link.text}</a>{/if}
            </div>
          {/each}
        </div>
      {:else if usesLegacyChips(sec)}
        <ul class="frow flex-wrap preset-chips">
          {#each itemsOf(sec) as item, j}
            <li class="badge-outline brd-fg" {@attach blk(`chip:${sec.id}:${j}`, "Chip")}>{item.text}</li>
          {/each}
        </ul>
      {:else}
        <ul class="list-disc ml-5 text-sm tile-bullets">
          {#each itemsOf(sec) as item}
            <li>{item.text}</li>
          {/each}
        </ul>
      {/if}
    </section>
  {/each}
</div>

<style>
  .tile { display: flex; flex-direction: column; gap: var(--gap-section, 24px); flex: 1; }
  .tile-bullets { display: flex; flex-direction: column; gap: var(--gap-bullet, 4px); }
  .tile-entries { display: flex; flex-direction: column; gap: var(--gap-entry, 12px); }
</style>
