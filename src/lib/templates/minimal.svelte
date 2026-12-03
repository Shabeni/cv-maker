<script lang="ts">
  import { formatUrl, textAreaFormat } from "$lib/utils";
  import { data } from "$lib/state/index.svelte";
  import { visibleContact } from "$lib/state/contact.svelte";
  import { layout, resumeTitle, blk, gapAnchor } from "$lib/state/layout.svelte";
  import EmptyPreview from "$lib/ui/empty-preview.svelte";
  import { hasLegacyListContent, itemsOf, presetEntriesOf, usesLegacyChips } from "./content.svelte";

  // Header contact line: saved order, no hidden/deleted/empty items. Same kinds as before.
  const contact = $derived(visibleContact(["email", "phone", "website", "github"]));

  const shown = $derived(layout.sections.filter((s) =>
    !s.hidden && s.type !== "contact" &&
    !(s.type === "projects" && data.projects.length === 0) &&
    (s.type !== "list" || hasLegacyListContent(s)),
  ));
  const allHidden = $derived(layout.sections.filter((s) => s.type !== "contact").every((s) => s.hidden));
</script>

<div class="min" style="zoom: var(--fs, 1);">
  <h1 class="text-4xl" {@attach blk("name", "Name")}>{data.details.name}</h1>

  {#if contact.length}
    <div class="frow mt--1" {@attach blk("contact", "Contact details")}>
      {#each contact as c, i (c.id)}
        {#if c.kind === "website"}
          <a href={c.value} target="_blank">
            {formatUrl(c.value)}
          </a>
        {:else if c.kind === "github"}
          <a href={`https://github.com/${c.value}`} target="_blank">
            Github: @{c.value}
          </a>
        {:else if c.kind === "custom"}
          <span> {c.label ? `${c.label}: ` : ""}{c.value} </span>
        {:else}
          <span> {c.value} </span>
        {/if}{#if i < contact.length - 1}|{/if}
      {/each}
    </div>
  {/if}

  {#if allHidden}
    <EmptyPreview />
  {/if}

  {#each shown as sec (sec.id)}
    {@const title = resumeTitle(sec, "minimal")}
    <section
      class="min-section"
      data-section={sec.id}
      data-section-title={title}
      data-page-break={sec.pageBreak ? "true" : undefined}
      {@attach blk(`section:${sec.id}`, `Section · ${title}`)}
      {@attach gapAnchor(`section:${sec.id}`, "section")}
    >
      <h2 {@attach blk(`title:${sec.id}`, "Section title")}>{title}</h2>
      <hr class="brd-fg mt--2" />

      {#if sec.type === "summary"}
        <p {@attach blk("summary-text", "Summary text")}>{data.details.about}</p>
      {:else if sec.type === "experience"}
        <div class="min-body">
          {#each data.workExp as work, i}
            <div
              {@attach blk(`entry:${sec.id}:${i}`, "Entry")}
              {@attach gapAnchor(`entry:${sec.id}:${i}`, "entry")}
            >
              <div class="frow justify-between">
                <h3 class="text-xl font-semibold">{work.title}</h3>
                <span>{work.date}</span>
              </div>
              <p class="text-lg">{work.company}</p>

              <ul class="list-disc ml5 min-bullets">
                {#each textAreaFormat(work.desc ?? "") as line, j}
                  <li {@attach blk(`bullet:${sec.id}:${i}:${j}`, "Bullet point")}>{line}</li>
                {/each}
              </ul>
            </div>
          {/each}
        </div>
      {:else if sec.type === "education"}
        <div class="min-body">
          {#each data.education as edu, i}
            <div
              class="education-entry"
              {@attach blk(`entry:${sec.id}:${i}`, "Entry")}
              {@attach gapAnchor(`entry:${sec.id}:${i}`, "entry")}
            >
              <div>
                {#if edu.institution}
                  <h3 class="text-xl font-semibold">{edu.institution}</h3>
                {/if}
                {#if edu.qualification}
                  <p class="text-lg">{edu.qualification}</p>
                {/if}
              </div>
              <span class="education-date">{edu.date}</span>
            </div>
          {/each}
        </div>
      {:else if sec.type === "skills"}
        <p>{data.skills.map((s) => s.name).join(", ")}</p>
      {:else if sec.type === "projects"}
        <div class="min-body">
          {#each data.projects as x, i}
            <div
              {@attach blk(`project:${i}`, "Project")}
              {@attach gapAnchor(`entry:${sec.id}:${i}`, "entry")}
            >
              <h4 class="frow">
                {x.name} <a class="ml-auto" href={x.link} target="_blank">Link</a>
              </h4>
              <p>{x.desc}</p>
            </div>
          {/each}
        </div>
      {:else if sec.contentType === "entry"}
        <div class="min-body">
          {#each presetEntriesOf(sec) as row (row.id)}
            <div data-preset-entry={row.id}
              {@attach blk(`entry:${sec.id}:${row.id}`, "Entry")}
              {@attach gapAnchor(`entry:${sec.id}:${row.id}`, "entry")}
            >
              {#if row.title || row.meta}
                <div class="frow justify-between flex-wrap">
                  {#if row.title}<h3 class="text-xl font-semibold">{row.title}</h3>{/if}
                  {#if row.meta}<span class="ml-auto text-right">{row.meta}</span>{/if}
                </div>
              {/if}
              {#if row.org}<p class="text-lg">{row.org}</p>{/if}
              {#if row.bullets.length}
                <ul class="list-disc ml5 min-bullets">
                  {#each row.bullets as line, j}
                    <li {@attach blk(`bullet:${sec.id}:${row.id}:${j}`, "Bullet point")}>{line}</li>
                  {/each}
                </ul>
              {/if}
              {#if row.text}<p class="preset-entry-detail">{row.text}</p>{/if}
              {#if row.link}<a href={row.link.href} target="_blank" rel="noopener noreferrer">{row.link.text}</a>{/if}
            </div>
          {/each}
        </div>
      {:else if usesLegacyChips(sec)}
        <ul class="frow flex-wrap preset-chips">
          {#each itemsOf(sec) as item, j}
            <li class="border brd-fg px-2" {@attach blk(`chip:${sec.id}:${j}`, "Chip")}>{item.text}</li>
          {/each}
        </ul>
      {:else}
        <ul class="list-disc ml5 min-bullets">
          {#each itemsOf(sec) as item, j}
            <li {@attach blk(`bullet:${sec.id}:0:${j}`, "Bullet point")}>{item.text}</li>
          {/each}
        </ul>
      {/if}
    </section>
  {/each}
</div>

<style>
  .min {
    display: flex;
    flex-direction: column;
    gap: var(--gap-section, 24px);
    flex: 1;
  }
  .min-section { display: flex; flex-direction: column; gap: var(--gap-title, 12px); }
  .min-body { display: flex; flex-direction: column; gap: var(--gap-entry, 12px); }
  .min-bullets { display: flex; flex-direction: column; gap: var(--gap-bullet, 4px); }

  .education-entry {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: baseline;
    column-gap: 1rem;
  }

  .education-date {
    white-space: nowrap;
    text-align: right;
  }
</style>
