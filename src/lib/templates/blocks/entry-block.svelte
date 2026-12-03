<script lang="ts">
  import { blk, gapAnchor, type SectionState } from "$lib/state/layout.svelte";
  import { entriesOf, entryTitleId } from "../content.svelte";

  let { sec, offset = 0 }: { sec: SectionState; offset?: number } = $props();
  const rows = $derived(entriesOf(sec));
  const structured = $derived(sec.type === "list");
</script>

<div class="b-entries">
  {#each rows as row (row.id)}
    <div
      class="en"
      data-preset-entry={structured ? row.id : undefined}
      {@attach blk(`entry:${sec.id}:${row.id}`, "Entry")}
      {@attach gapAnchor(`entry:${sec.id}:${row.id}`, "entry", offset)}
    >
      {#if !structured || row.title || row.org || row.meta}
        <div class="head">
          {#if !structured || row.title || row.org}
            <p class="line">
              {#if row.title}<span class="title" {@attach blk(entryTitleId(sec.id, row.id), "Entry title")}>{row.title}</span>{/if}
              {#if row.title && row.org}<span class="sep" aria-hidden="true"></span>{/if}
              {#if row.org}
                {#if row.href}<a class="org" {@attach blk(`entry:${sec.id}:${row.id}:link`, "Entry link")} href={row.href} target="_blank">{row.org}</a>{:else}<span class="org" {@attach blk(`entry:${sec.id}:${row.id}:org`, "Organization")}>{row.org}</span>{/if}
              {/if}
            </p>
          {/if}
          {#if row.meta}<p class="meta" {@attach blk(`entry:${sec.id}:${row.id}:date`, "Date")}>{row.meta}</p>{/if}
        </div>
      {/if}
      {#if row.bullets.length}
        <ul class="bul">
          {#each row.bullets as line, j}
            <li {@attach blk(`bullet:${sec.id}:${row.id}:${j}`, "Bullet point")}>{line}</li>
          {/each}
        </ul>
      {/if}
      {#if row.text}<p class="desc" {@attach blk(`entry:${sec.id}:${row.id}:text`, "Entry details")}>{row.text}</p>{/if}
      {#if row.link}<a class="org" {@attach blk(`entry:${sec.id}:${row.id}:link`, "Entry link")} href={row.link.href} target="_blank" rel="noopener noreferrer">{row.link.text}</a>{/if}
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
