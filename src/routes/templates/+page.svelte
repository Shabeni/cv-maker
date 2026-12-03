<script lang="ts">
  import { onMount } from "svelte";
  import { TEMPLATES } from "$lib/templates/registry";

  onMount(() => {
    document.body.style.overflow = "visible";
  });
</script>

<main
  style="
    max-width: 1120px;
    margin: 0 auto;
    padding: 2rem 1.25rem 4rem;
  "
>
  <div style="margin-bottom: 1.5rem;">
    <h1 style="margin: 0 0 0.25rem; color: var(--fg);">Templates</h1>
    <p style="margin: 0; font-size: 0.875rem; color: var(--muted-fg);">
      Choose a resume layout. Your content carries over when you switch, and every template exports identically to PDF.
    </p>
  </div>

  <div
    style="
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 1.25rem;
    "
  >
    {#each TEMPLATES as item (item.id)}
      <a
        href="/?theme={item.id}"
        data-template-card={item.id}
        style="
          display: flex;
          flex-direction: column;
          background: var(--panel-bg);
          border: 1px solid var(--border);
          border-radius: var(--radius-card);
          overflow: hidden;
          text-decoration: none;
          color: var(--fg);
          transition: border-color 150ms ease;
        "
        onmouseenter={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
        }}
        onmouseleave={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
        }}
      >
        <!-- Static thumbnail of page 1 (A4), generated from the real PDF output. -->
        <div
          style="
            background: var(--canvas-bg);
            padding: 1rem;
            display: flex;
            justify-content: center;
            border-bottom: 1px solid var(--border);
          "
        >
          <img
            src={item.thumbnail}
            alt="{item.name} template preview"
            loading="lazy"
            style="display: block; width: 100%; max-width: 220px; aspect-ratio: 210 / 297; background: #fff; box-shadow: var(--shadow-paper);"
          />
        </div>

        <div style="padding: 0.875rem 1rem;">
          <div style="font-weight: 600; font-size: 0.9375rem; margin-bottom: 0.125rem;">
            {item.name}
          </div>
          <div style="font-size: 0.8125rem; color: var(--muted-fg);">
            {item.description}
          </div>
        </div>
      </a>
    {/each}
  </div>
</main>
