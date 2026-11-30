<script lang="ts">
  import { formatUrl, textAreaFormat } from "$lib/utils";
  import { data } from "$lib/state/index.svelte";
  import FigIcon from "$lib/ui/fig-icon.svelte";
  import { paper } from "$lib/ui/paper.svelte";

  const bullets = (desc?: string | null) =>
    (textAreaFormat(desc ?? "") ?? []).filter((line) => line?.trim());

  const footerName = $derived(
    [data.details.name, "CV"].filter(Boolean).join(" • "),
  );
</script>

<div class="cv">
  <!-- ── Header ─────────────────────────────────────────── -->
  <header class="cv-header">
    <div class="cv-titlebar">
      <h1 class="cv-name">{data.details.name}</h1>
      <span class="cv-kicker">Curriculum Vitae</span>
    </div>

    {#if data.details.role}
      <p class="cv-role">{data.details.role}</p>
    {/if}

    <ul class="cv-contact">
      {#if data.details.phone}
        <li><FigIcon name="phone" />{data.details.phone}</li>
      {/if}
      {#if data.details.email}
        <li><FigIcon name="mail" />{data.details.email}</li>
      {/if}
      {#if data.details.location}
        <li><FigIcon name="pin" />{data.details.location}</li>
      {/if}
      {#if data.details.github}
        <li>
          <a href={`https://github.com/${data.details.github}`} target="_blank">
            <FigIcon name="card" />@{data.details.github}
          </a>
        </li>
      {/if}
      {#if data.details.website}
        <li>
          <a href={data.details.website} target="_blank">
            <FigIcon name="globe" />{formatUrl(data.details.website)}
          </a>
        </li>
      {/if}
    </ul>
  </header>

  <!-- ── Sections ───────────────────────────────────────── -->
  <div class="cv-sections">
    <section class="cv-section cv-gap-8">
      <h2 class="cv-h"><span>Summary</span><small>Profile overview</small></h2>
      <p class="cv-summary">{data.details.about}</p>
    </section>

    <section class="cv-section cv-gap-12">
      <h2 class="cv-h"><span>Work Experience</span><small>Timeline</small></h2>
      {#each data.workExp as work}
        <div class="cv-entry">
          <div class="cv-line">
            <p class="cv-line-main">
              {#if work.title}<strong>{work.title}</strong>{/if}
              {#if work.title && work.company}<span class="cv-dash">—</span>{/if}
              {#if work.company}<span class="cv-sub">{work.company}</span>{/if}
            </p>
            <span class="cv-date">{work.date}</span>
          </div>
          <ul class="cv-bullets">
            {#each bullets(work.desc) as line}
              <li>{line}.</li>
            {/each}
          </ul>
        </div>
      {/each}
    </section>

    <section class="cv-section">
      <h2 class="cv-h"><span>Education</span></h2>
      {#each data.education as edu}
        <div class="cv-line">
          <p class="cv-line-main">
            {#if edu.institution}<strong>{edu.institution}</strong>{/if}
            {#if edu.institution && edu.qualification}<span class="cv-dash">•</span>{/if}
            {#if edu.qualification}<span class="cv-sub">{edu.qualification}</span>{/if}
          </p>
          <span class="cv-date">{edu.date}</span>
        </div>
      {/each}
    </section>

    <section class="cv-section cv-gap-12">
      <h2 class="cv-h"><span>Technical Expertise</span></h2>
      <ul class="cv-skills">
        {#each data.skills as skill}
          <li class="cv-skill">
            {#if skill.icon}
              <span class="cv-skill-icon">{@html skill.icon}</span>
            {:else}
              <span class="cv-skill-dot"></span>
            {/if}
            {skill.name}
          </li>
        {/each}
      </ul>
    </section>

    {#if data.projects.length > 0}
      <section class="cv-section cv-gap-12">
        <h2 class="cv-h"><span>Featured Projects</span></h2>
        <div class="cv-projects">
          {#each data.projects as project}
            <svelte:element
              this={project.link ? "a" : "div"}
              class="cv-project"
              href={project.link || undefined}
              target={project.link ? "_blank" : undefined}
            >
              <span class="cv-project-title">
                {project.name}
                {#if project.link}<FigIcon name="arrow-up-right" />{/if}
              </span>
              <span class="cv-project-desc">{project.desc}</span>
            </svelte:element>
          {/each}
        </div>
      </section>
    {/if}
  </div>

  <footer class="cv-footer">
    <span>{footerName}</span>
    <span>A4 • {paper.pages} {paper.pages === 1 ? "page" : "pages"}</span>
  </footer>
</div>

<style>
  .cv {
    display: flex;
    flex-direction: column;
    gap: 24px;
    flex: 1;
    /* .doc pads 2.5rem (40px); this inset brings Default to the design's 48px margins */
    margin: 8px;
    color: var(--ink-3);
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
    font: 400 36px/40px var(--font-serif);
    letter-spacing: -0.9px;
  }
  .cv-kicker {
    color: var(--ink-5);
    font: 400 10px/15px var(--font-mono);
    letter-spacing: 1.4px;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .cv-role {
    margin: 0;
    padding-bottom: 4px;
    color: var(--ink-4);
    font: 500 11px/16.5px var(--font-mono-medium);
    letter-spacing: 1.54px;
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
    font: 400 11px/16.5px var(--font-mono);
  }
  .cv-contact li,
  .cv-contact a { display: inline-flex; align-items: center; gap: 6px; }
  .cv-contact li + li::before { content: "•"; margin-right: 6px; color: var(--ink-6); }
  .cv-contact li > :global(.fi),
  .cv-contact a > :global(.fi) { color: var(--ink-5); }

  /* Sections */
  .cv-sections { display: flex; flex-direction: column; gap: 24px; }
  .cv-section { display: flex; flex-direction: column; gap: 10px; }
  .cv-gap-8 { gap: 8px; }
  .cv-gap-12 { gap: 12px; }
  .cv-h {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 0;
    padding-bottom: 5px;
    border-bottom: 1px solid var(--ink);
    color: var(--ink-1);
    font: 600 10px/15px var(--font-mono-semi);
    letter-spacing: 1.4px;
    text-transform: uppercase;
  }
  .cv-h small {
    color: var(--ink-6);
    font: 400 9px/13.5px var(--font-mono);
    letter-spacing: 0.9px;
  }
  .cv-summary {
    margin: 0;
    color: var(--ink-2);
    font: 400 12px/19.5px var(--font-sans);
  }

  /* Experience / education rows */
  .cv-entry { display: flex; flex-direction: column; gap: 6px; margin-bottom: 4px; }
  .cv-gap-12 .cv-entry + .cv-entry { margin-top: 4px; }
  .cv-line {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 2px 12px;
  }
  .cv-line-main {
    display: flex;
    flex-wrap: wrap;
    gap: 0 4px;
    margin: 0;
    font: 400 12px/16px var(--font-sans);
  }
  .cv-line-main strong { color: var(--ink); font: 500 12px/16px var(--font-sans-medium); }
  .cv-dash { color: var(--ink-6); }
  .cv-sub { color: var(--ink-4); font: 500 12px/16px var(--font-sans-medium); }
  .cv-date {
    margin-left: auto;
    color: var(--ink-5);
    font: 400 10px/16px var(--font-mono);
    white-space: nowrap;
  }
  .cv-bullets {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin: 0;
    padding: 0 0 0 16px;
    list-style: none;
    color: var(--ink-3);
    font: 400 12px/18px var(--font-sans);
  }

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
    font: 400 11px/16.5px var(--font-mono);
  }
  .cv-skill-dot { width: 6px; height: 6px; border-radius: var(--radius-full); background: var(--ink); }
  /* Brand icons stay monochrome to match the design's no-colour chips */
  .cv-skill-icon { display: inline-flex; width: 12px; height: 12px; filter: grayscale(1); }
  .cv-skill-icon :global(svg) { width: 100%; height: 100%; }

  /* Projects */
  .cv-projects { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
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
    font: 500 12px/16px var(--font-sans-medium);
  }
  .cv-project-title :global(.fi) { color: var(--ink-5); }
  .cv-project-desc { color: var(--ink-4); font: 400 11px/15.13px var(--font-sans); }

  /* Footer */
  .cv-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: auto;
    padding-top: 13px;
    border-top: 1px solid var(--paper-rule);
    color: var(--ink-6);
    font: 400 10px/15px var(--font-mono);
    text-transform: uppercase;
  }
</style>
