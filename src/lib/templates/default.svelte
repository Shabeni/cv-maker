<script lang="ts">
  import { formatUrl, textAreaFormat } from "$lib/utils";
  import { cardId, data } from "$lib/state/index.svelte";
  import { visibleContact } from "$lib/state/contact.svelte";
  import { layout, resumeTitle, blk, gapAnchor } from "$lib/state/layout.svelte";
  import FigIcon from "$lib/ui/fig-icon.svelte";
  import EmptyPreview from "$lib/ui/empty-preview.svelte";
  import { paper } from "$lib/ui/paper.svelte";
  import { entryTitleId, hasLegacyListContent, itemsOf, presetEntriesOf, usesLegacyChips } from "./content.svelte";

  const bullets = (desc?: string | null) =>
    (textAreaFormat(desc ?? "") ?? []).filter((line) => line?.trim());

  const footerName = $derived(
    [data.details.name, "CV"].filter(Boolean).join(" • "),
  );

  // Header contact lines: saved order, no hidden/deleted/empty items. Same kinds as before (no LinkedIn).
  const contact = $derived(visibleContact(["phone", "email", "location", "github", "website"]));

  const shown = $derived(layout.sections.filter((s) =>
    !s.hidden && s.type !== "contact" &&
    !(s.type === "projects" && data.projects.length === 0) &&
    (s.type !== "list" || hasLegacyListContent(s)),
  ));
  const allHidden = $derived(layout.sections.filter((s) => s.type !== "contact").every((s) => s.hidden));
</script>

<div class="cv">
  <!-- ── Header ─────────────────────────────────────────── -->
  <header class="cv-header">
    <div class="cv-titlebar">
      <h1 class="cv-name" {@attach blk("name", "Name")}>{data.details.name}</h1>
      <span class="cv-kicker" {@attach blk("header:kicker", "Header label")}>Curriculum Vitae</span>
    </div>

    {#if data.details.role}
      <p class="cv-role" {@attach blk("role", "Role")}>{data.details.role}</p>
    {/if}

    {#if contact.length}
      <ul class="cv-contact" {@attach blk("contact", "Contact details")}>
        {#each contact as c (c.id)}
          {#if c.kind === "github"}
            <li>
              <a {@attach blk(`contact:${c.id}`, "Contact item")} href={`https://github.com/${c.value}`} target="_blank">
                <FigIcon name="card" />@{c.value}
              </a>
            </li>
          {:else if c.kind === "website"}
            <li>
              <a {@attach blk(`contact:${c.id}`, "Contact item")} href={c.value} target="_blank">
                <FigIcon name="globe" />{formatUrl(c.value)}
              </a>
            </li>
          {:else if c.kind === "custom"}
            <li {@attach blk(`contact:${c.id}`, "Contact item")}>{c.label ? `${c.label}: ` : ""}{c.value}</li>
          {:else}
            <li {@attach blk(`contact:${c.id}`, "Contact item")}><FigIcon name={c.kind === "email" ? "mail" : c.kind === "location" ? "pin" : "phone"} />{c.value}</li>
          {/if}
        {/each}
      </ul>
    {/if}
  </header>

  <!-- ── Sections (order, names and visibility come from the layout) ── -->
  <div class="cv-sections">
    {#if allHidden}
      <EmptyPreview />
    {/if}

    {#each shown as sec (sec.id)}
      {@const title = resumeTitle(sec, "default")}
      <section
        class="cv-section"
        data-section={sec.id}
        data-section-title={title}
        data-page-break={sec.pageBreak ? "true" : undefined}
        {@attach blk(`section:${sec.id}`, `Section · ${title}`)}
        {@attach gapAnchor(`section:${sec.id}`, "section")}
      >
        <h2 class="cv-h">
          <span {@attach blk(`title:${sec.id}`, "Section title")}>{title}</span>
          {#if sec.type === "summary"}<small {@attach blk("label:summary", "Section label")}>Profile overview</small>{/if}
          {#if sec.type === "experience"}<small {@attach blk("label:experience", "Section label")}>Timeline</small>{/if}
        </h2>

        {#if sec.type === "summary"}
          <p class="cv-summary" {@attach blk("summary-text", "Summary text")}>{data.details.about}</p>
        {:else if sec.type === "experience"}
          <div class="cv-body">
            {#each data.workExp as work, i}
              {@const id = cardId(work, i)}
              <div
                class="cv-entry"
                {@attach blk(`entry:${sec.id}:${id}`, "Entry")}
                {@attach gapAnchor(`entry:${sec.id}:${id}`, "entry")}
              >
                <div class="cv-line">
                  <p class="cv-line-main">
                    {#if work.title}<strong {@attach blk(`entry:${sec.id}:${id}:title`, "Entry title")}>{work.title}</strong>{/if}
                    {#if work.title && work.company}<span class="cv-dash">—</span>{/if}
                    {#if work.company}<span class="cv-sub" {@attach blk(`entry:${sec.id}:${id}:org`, "Organization")}>{work.company}</span>{/if}
                  </p>
                  <span class="cv-date" {@attach blk(`entry:${sec.id}:${id}:date`, "Date")}>{work.date}</span>
                </div>
                <ul class="cv-bullets">
                  {#each bullets(work.desc) as line, j}
                    <li {@attach blk(`bullet:${sec.id}:${id}:${j}`, "Bullet point")}>{line}.</li>
                  {/each}
                </ul>
              </div>
            {/each}
          </div>
        {:else if sec.type === "education"}
          <div class="cv-body">
            {#each data.education as edu, i}
              {@const id = cardId(edu, i)}
              <div
                class="cv-line"
                {@attach blk(`entry:${sec.id}:${id}`, "Entry")}
                {@attach gapAnchor(`entry:${sec.id}:${id}`, "entry")}
              >
                <p class="cv-line-main">
                  {#if edu.institution}<strong {@attach blk(`entry:${sec.id}:${id}:org`, "Institution")}>{edu.institution}</strong>{/if}
                  {#if edu.institution && edu.qualification}<span class="cv-dash">•</span>{/if}
                  {#if edu.qualification}<span class="cv-sub" {@attach blk(`entry:${sec.id}:${id}:title`, "Qualification")}>{edu.qualification}</span>{/if}
                </p>
                <span class="cv-date" {@attach blk(`entry:${sec.id}:${id}:date`, "Date")}>{edu.date}</span>
              </div>
            {/each}
          </div>
        {:else if sec.type === "skills"}
          <ul class="cv-skills">
            {#each data.skills as skill, i}
              <li class="cv-skill" {@attach blk(`skill:${cardId(skill, i)}`, "Skill")}>
                {#if skill.icon}
                  <span class="cv-skill-icon">{@html skill.icon}</span>
                {:else}
                  <span class="cv-skill-dot"></span>
                {/if}
                {skill.name}
              </li>
            {/each}
          </ul>
        {:else if sec.type === "projects"}
          <div class="cv-projects">
            {#each data.projects as project, i}
              {@const id = cardId(project, i)}
              <svelte:element
                this={project.link ? "a" : "div"}
                class="cv-project"
                href={project.link || undefined}
                target={project.link ? "_blank" : undefined}
                {@attach blk(`entry:projects:${id}`, "Project")}
              >
                <span class="cv-project-title" {@attach blk(entryTitleId(sec.id, id), "Project title")}>
                  {project.name}
                  {#if project.link}<FigIcon name="arrow-up-right" />{/if}
                </span>
                <span class="cv-project-desc" {@attach blk(`entry:projects:${id}:text`, "Project description")}>{project.desc}</span>
              </svelte:element>
            {/each}
          </div>
        {:else if sec.contentType === "entry"}
          <div class="cv-body">
            {#each presetEntriesOf(sec) as row (row.id)}
              <div class="cv-entry" data-preset-entry={row.id}
                {@attach blk(`entry:${sec.id}:${row.id}`, "Entry")}
                {@attach gapAnchor(`entry:${sec.id}:${row.id}`, "entry")}
              >
                {#if row.title || row.org || row.meta}
                  <div class="cv-line">
                    {#if row.title || row.org}
                      <p class="cv-line-main">
                        {#if row.title}<strong {@attach blk(`entry:${sec.id}:${row.id}:title`, "Entry title")}>{row.title}</strong>{/if}
                        {#if row.title && row.org}<span class="cv-dash">—</span>{/if}
                        {#if row.org}<span class="cv-sub" {@attach blk(`entry:${sec.id}:${row.id}:org`, "Organization")}>{row.org}</span>{/if}
                      </p>
                    {/if}
                    {#if row.meta}<span class="cv-date" {@attach blk(`entry:${sec.id}:${row.id}:date`, "Date")}>{row.meta}</span>{/if}
                  </div>
                {/if}
                {#if row.bullets.length}
                  <ul class="cv-bullets">
                    {#each row.bullets as line, j}
                      <li {@attach blk(`bullet:${sec.id}:${row.id}:${j}`, "Bullet point")}>{line}</li>
                    {/each}
                  </ul>
                {/if}
                {#if row.text}<p class="cv-summary preset-entry-detail" {@attach blk(`entry:${sec.id}:${row.id}:text`, "Entry details")}>{row.text}</p>{/if}
                {#if row.link}
                  <a class="cv-sub preset-entry-link" {@attach blk(`entry:${sec.id}:${row.id}:link`, "Entry link")} href={row.link.href} target="_blank" rel="noopener noreferrer">{row.link.text}</a>
                {/if}
              </div>
            {/each}
          </div>
        {:else if usesLegacyChips(sec)}
          <ul class="cv-skills preset-chips">
            {#each itemsOf(sec) as item}
              <li class="cv-skill" {@attach blk(item.blockId, "Chip")}>{item.text}</li>
            {/each}
          </ul>
        {:else}
          <ul class="cv-bullets cv-list">
            {#each itemsOf(sec) as item}
              <li {@attach blk(item.blockId, "Bullet point")}>{item.text}</li>
            {/each}
          </ul>
        {/if}
      </section>
    {/each}
  </div>

  <footer class="cv-footer">
    <span {@attach blk("footer:name", "Footer name")}>{footerName}</span>
    <span {@attach blk("footer:pages", "Page count")}>A4 • {paper.pages} {paper.pages === 1 ? "page" : "pages"}</span>
  </footer>
</div>

<style>
  /* Everything below is em-based on a 12px / --fs root so font-size overrides
     (global size, or a block's size stepper) scale their contents together. */
  .cv {
    display: flex;
    flex-direction: column;
    gap: var(--gap-section, 24px);
    flex: 1;
    color: var(--ink-3);
    font-size: calc(12px * var(--fs, 1));
    line-height: var(--lh, 1.5);
  }
  .cv :global(a) { text-decoration: none; color: inherit; }

  /* Header */
  .cv-header { display: flex; flex-direction: column; gap: 8px; }
  .cv-titlebar {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 16px;
    padding-bottom: 9px;
    border-bottom: 1px solid var(--ink);
  }
  .cv-name {
    margin: 0;
    color: var(--ink);
    font-family: var(--font-serif);
    font-weight: 400;
    font-size: 3em;
    line-height: 1.11;
    letter-spacing: -0.025em;
  }
  .cv-kicker {
    color: var(--ink-5);
    font: 400 0.8333em/1.5 var(--font-mono);
    letter-spacing: 0.14em;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .cv-role {
    margin: 0;
    padding-bottom: 4px;
    color: var(--ink-4);
    font: 500 0.9167em/1.5 var(--font-mono-medium);
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
  .cv-contact {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 12px;
    margin: 0;
    padding: 11px 0 0;
    list-style: none;
    border-top: 1px solid var(--paper-rule);
    color: var(--ink-3);
    font: 400 0.9167em/1.5 var(--font-mono);
  }
  .cv-contact li,
  .cv-contact a { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; }
  .cv-contact li:not(:last-child)::after { content: "•"; margin-left: 6px; color: var(--ink-6); }
  .cv-contact li > :global(.fi),
  .cv-contact a > :global(.fi) { color: var(--ink-5); }

  /* Sections */
  .cv-sections { display: flex; flex-direction: column; gap: var(--gap-section, 24px); }
  .cv-section { display: flex; flex-direction: column; gap: var(--gap-title, 12px); }
  .cv-body { display: flex; flex-direction: column; gap: var(--gap-entry, 12px); }
  .cv-h {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 0;
    padding-bottom: 5px;
    border-bottom: 1px solid var(--ink);
    color: var(--ink-1);
    font: 600 0.8333em/1.5 var(--font-mono-semi);
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
  .cv-h small {
    color: var(--ink-6);
    font: 400 0.75em/1.5 var(--font-mono);
    letter-spacing: 0.1em;
  }
  .cv-summary { margin: 0; color: var(--ink-2); font-size: 1em; }

  /* Experience / education rows */
  .cv-entry { display: flex; flex-direction: column; gap: 6px; }
  .cv-line {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 2px 12px;
  }
  .cv-line-main { display: flex; flex-wrap: wrap; gap: 0 4px; margin: 0; }
  .cv-line-main strong { color: var(--ink); font-weight: 500; }
  .cv-dash { color: var(--ink-6); }
  .cv-sub { color: var(--ink-4); font-weight: 500; }
  .cv-date {
    margin-left: auto;
    color: var(--ink-5);
    font: 400 0.8333em/1.5 var(--font-mono);
    white-space: nowrap;
  }
  [data-preset-entry] .cv-date { white-space: normal; }
  .cv a.preset-entry-link { text-decoration: underline; }
  .cv-bullets {
    display: flex;
    flex-direction: column;
    gap: var(--gap-bullet, 4px);
    margin: 0;
    padding: 0 0 0 16px;
    list-style: none;
    color: var(--ink-3);
  }
  .cv-list { padding-left: 0; }
  .cv-list li::before { content: "•"; margin-right: 8px; color: var(--ink-6); }

  /* Skills: hairline chips, no fill */
  .cv-skills { display: flex; flex-wrap: wrap; gap: 4px 6px; margin: 0; padding: 0; list-style: none; }
  .cv-skill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 3px 11px;
    border: 1px solid var(--ink);
    border-radius: var(--radius-paper);
    color: var(--ink);
    font: 400 0.9167em/1.5 var(--font-mono);
  }
  .cv-skill-dot { width: 6px; height: 6px; border-radius: var(--radius-full); background: var(--ink); }
  /* Brand icons stay monochrome to match the design's no-colour chips */
  .cv-skill-icon { display: inline-flex; width: 12px; height: 12px; filter: grayscale(1); }
  .cv-skill-icon :global(svg) { width: 100%; height: 100%; }

  /* Projects */
  .cv-projects { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--gap-entry, 12px); }
  .cv-project {
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 11px;
    background: var(--paper);
    border: 1px solid var(--paper-border);
    border-radius: var(--radius-paper);
  }
  .cv-project-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: var(--ink);
    font-weight: 500;
  }
  .cv-project-title :global(.fi) { color: var(--ink-5); }
  .cv-project-desc { color: var(--ink-4); font-size: 0.9167em; line-height: 1.38; }

  /* Footer */
  .cv-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: auto;
    padding-top: 13px;
    border-top: 1px solid var(--paper-rule);
    color: var(--ink-6);
    font: 400 0.8333em/1.5 var(--font-mono);
    text-transform: uppercase;
  }
</style>
