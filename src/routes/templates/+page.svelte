<script lang="ts">
  import { onMount } from "svelte";
  import Default from "$lib/templates/default.svelte";
  import Minimal from "$lib/templates/minimal.svelte";
  import Tile from "$lib/templates/tile.svelte";

  const list = [
    { name: "default", label: "Default", desc: "Serif header, mono section rules and hairline skill chips", component: Default },
    { name: "minimal", label: "Minimal", desc: "Clean typographic layout with hairline rules", component: Minimal },
    { name: "tile", label: "Tile", desc: "Structured two-column editorial grid", component: Tile },
  ];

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
      Choose a resume layout. All templates export identically to PDF.
    </p>
  </div>

  <div
    style="
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.25rem;
    "
  >
    {#each list as item}
      <a
        href="/?theme={item.name}"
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
        <div
          style="
            background: var(--canvas-bg);
            padding: 1rem;
            height: 300px;
            overflow: hidden;
            display: flex;
            justify-content: center;
            align-items: flex-start;
            border-bottom: 1px solid var(--border);
          "
        >
          <div class="doc" style="scale: 0.3; transform-origin: top center; pointer-events: none;">
            <item.component />
          </div>
        </div>

        <div style="padding: 0.875rem 1rem;">
          <div style="font-weight: 600; font-size: 0.9375rem; margin-bottom: 0.125rem;">
            {item.label}
          </div>
          <div style="font-size: 0.8125rem; color: var(--muted-fg);">
            {item.desc}
          </div>
        </div>
      </a>
    {/each}
  </div>
</main>
