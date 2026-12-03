<script lang="ts">
  import { data } from "$lib/state/index.svelte";
  import { blk, gapAnchor } from "$lib/state/layout.svelte";
  import { formatUrl } from "$lib/utils";
  import { bulletLines } from "../content.svelte";

  type Kind = "experience" | "education" | "projects";
  let { kind, secId, offset = 0 }: { kind: Kind; secId: string; offset?: number } = $props();

  // One normalised shape for all three entry sources, so a single layout draws them.
  interface Row { title: string; org: string; meta: string; bullets: string[]; text: string; href?: string }

  const rows = $derived<Row[]>(
    kind === "experience"
      ? data.workExp.map((w) => ({
          title: w.title ?? "", org: w.company ?? "", meta: w.date ?? "", bullets: bulletLines(w.desc), text: "",
        }))
      : kind === "education"
        ? data.education.map((e) => ({
            title: e.qualification ?? "", org: e.institution ?? "", meta: e.date ?? "", bullets: [], text: "",
          }))
        : data.projects.map((p) => ({
            title: p.name ?? "", org: p.link ? formatUrl(p.link) : "", meta: "", bullets: [],
            text: p.desc ?? "", href: p.link ? (/^https?:\/\//i.test(p.link) ? p.link : `https://${p.link}`) : undefined,
          })),
  );
</script>

<div class="b-entries">
  {#each rows as row, i}
    <div
      class="en"
      {@attach blk(`entry:${secId}:${i}`, "Entry")}
      {@attach gapAnchor(`entry:${secId}:${i}`, "entry", offset)}
    >
      <div class="head">
        <p class="line">
          {#if row.title}<span class="title">{row.title}</span>{/if}
          {#if row.title && row.org}<span class="sep" aria-hidden="true"></span>{/if}
          {#if row.org}
            {#if row.href}<a class="org" href={row.href} target="_blank">{row.org}</a>{:else}<span class="org">{row.org}</span>{/if}
          {/if}
        </p>
        {#if row.meta}<p class="meta">{row.meta}</p>{/if}
      </div>
      {#if row.bullets.length}
        <ul class="bul">
          {#each row.bullets as line, j}
            <li {@attach blk(`bullet:${secId}:${i}:${j}`, "Bullet point")}>{line}</li>
          {/each}
        </ul>
      {/if}
      {#if row.text}<p class="desc">{row.text}</p>{/if}
    </div>
  {/each}
</div>

<style>
  .b-entries { display: flex; flex-direction: column; gap: var(--g-entry); }
  .en { display: flex; flex-direction: column; gap: var(--en-inner-gap); }
  .head { display: flex; flex-direction: column; gap: var(--en-header-gap); }
  .line { display: flex; flex-direction: var(--en-line-dir, row); flex-wrap: wrap; align-items: baseline; gap: 0 2pt; margin: 0; line-height: 1.25; }
  .title {
    font-family: var(--en-title-ff); font-weight: var(--en-title-fw);
    font-size: var(--en-title-size); color: var(--en-title-color);
  }
  .sep {
    font-family: var(--en-sep-ff); font-weight: var(--en-sep-fw);
    font-size: var(--en-title-size); color: var(--en-sep-color);
  }
  .sep { display: var(--en-sep-display, inline); }
  .sep::before { content: var(--en-sep); }
  .org {
    font-family: var(--en-org-ff); font-weight: var(--en-org-fw);
    font-size: var(--en-org-size); color: var(--en-org-color); text-decoration: none;
  }
  a.org { text-decoration: underline; }
  .meta {
    margin: 0;
    order: var(--en-meta-order, 0);
    font-family: var(--en-meta-ff); font-weight: var(--en-meta-fw); font-style: var(--en-meta-fs);
    font-size: var(--en-meta-size); color: var(--en-meta-color); opacity: var(--en-meta-opacity);
    text-transform: var(--en-meta-tf); letter-spacing: var(--en-meta-tracking); line-height: 1.25;
  }
  .bul {
    margin: 0;
    padding: 0 0 0 var(--li-indent);
    list-style-type: var(--li-marker);
    font-family: var(--li-ff); font-weight: var(--li-fw); font-style: var(--li-fs);
    font-size: var(--li-size); line-height: var(--li-lh); color: var(--li-color);
  }
  .bul li + li { margin-top: var(--li-gap); }
  .desc {
    margin: 0; white-space: pre-line;
    font-family: var(--en-text-ff); font-size: var(--en-text-size);
    line-height: var(--en-text-lh); color: var(--en-text-color);
  }
</style>
