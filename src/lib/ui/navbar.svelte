<script lang="ts">
  import { onMount } from "svelte";
  import { page } from "$app/state";
  import { goto } from "$app/navigation";
  import { generatePDF } from "$lib/utils";
  import FigIcon from "./fig-icon.svelte";
  import { demoState, ui } from "$lib/state/index.svelte";
  import { session } from "$lib/state/layout.svelte";
  import { activeTemplate } from "$lib/templates/active.svelte";
  import { TEMPLATES } from "$lib/templates/registry";

  let theme = $state("light");

  onMount(() => {
    const stored = localStorage.getItem("theme");
    const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
    theme = stored || preferred;
  });

  const toggleTheme = () => {
    theme = theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", theme);
    document.documentElement.className = theme;
  };

  const setMode = (x: string) => {
    document.body.style.overflow = x === "split" ? "hidden" : "visible";
    ui.mode = x;
  };

  const handleDemo = (e: Event) => {
    const checked = (e.target as HTMLInputElement).checked;
    demoState[checked ? "fill" : "empty"]();
  };

  const handleTemplateChange = (e: Event) => {
    const val = (e.target as HTMLSelectElement).value;
    goto(`/?theme=${val}`, { replaceState: true, noScroll: true });
  };

  const isHome = $derived(page.url.pathname === "/");
  const currentTemplate = $derived(activeTemplate().id);
</script>

<nav class="topbar" aria-label="Main">
  <!-- Left: logo, template picker, gallery -->
  <div class="topbar-left">
    <a href="/" class="brand" aria-label="cv-maker home">
      <span class="brand-mark"><FigIcon name="logo" /></span>
      <span class="brand-name">cv-maker</span>
    </a>

    {#if isHome}
      <label class="chip select-chip">
        <span class="sr-only">Select resume template</span>
        <select value={currentTemplate} onchange={handleTemplateChange}>
          {#each TEMPLATES as t (t.id)}
            <option value={t.id}>{t.name}</option>
          {/each}
        </select>
        <FigIcon name="caret-down" class="select-caret" />
      </label>
    {/if}

    <a href="/templates" class="nav-link hide-on-mobile" aria-current={isHome ? undefined : "page"}>Gallery</a>
  </div>

  <!-- Center: Split / Tabbed -->
  <div class="topbar-center hide-on-mobile">
    {#if isHome}
      <div class="seg" role="group" aria-label="Layout">
        {#each [
          { value: "split", icon: "split", label: "Split" },
          { value: "tab", icon: "tabbed", label: "Tabbed" },
        ] as const as m}
          <button
            type="button"
            class="seg-btn"
            aria-label="{m.label} mode"
            aria-pressed={ui.mode === m.value}
            onclick={() => setMode(m.value)}
          >
            <FigIcon name={m.icon} />
            <span>{m.label}</span>
          </button>
        {/each}
      </div>
    {/if}
  </div>

  <!-- Right: zoom, demo, theme, export -->
  <div class="topbar-right">
    {#if isHome}
      <button
        type="button"
        class="chip hide-on-mobile"
        title="Preview zoom: click to reset to 100%"
        aria-label="Preview zoom {ui.viewScale}%. Reset to 100%"
        onclick={() => (ui.viewScale = 100)}
      >
        <FigIcon name="zoom" />
        <span class="tabular">{ui.viewScale}%</span>
      </button>

      <button
        type="button"
        class="chip hide-on-mobile"
        aria-expanded={session.drawer}
        aria-controls="customize-panel"
        title="Customize typography, spacing and page breaks"
        onclick={() => (session.drawer = !session.drawer)}
      >
        <FigIcon name="sliders" />
        <span class="customize-label">Customize</span>
      </button>

      <label for="demoswitch" class="chip chip-toggle hide-on-mobile" title="Fill the editor with demo content">
        <input type="checkbox" id="demoswitch" checked={true} onchange={handleDemo} />
        <span class="chip-dot"></span>
        Demo
      </label>
    {/if}

    <button
      type="button"
      onclick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      class="chip chip-icon"
    >
      {#if theme === "dark"}
        <FigIcon name="moon" />
      {:else}
        <i class="i-tabler:sun"></i>
      {/if}
    </button>

    {#if isHome}
      <button type="button" onclick={generatePDF} class="btn-solid">
        <FigIcon name="download" />
        <span>Export PDF</span>
      </button>
    {/if}
  </div>
</nav>

<style>
  .topbar {
    position: sticky;
    top: 0;
    z-index: 50;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 16px;
    height: var(--topbar-h);
    padding: 0 24px;
    box-sizing: border-box;
    background: var(--topbar-bg);
    -webkit-backdrop-filter: blur(12px);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
  }
  .topbar-left,
  .topbar-right { display: flex; align-items: center; gap: 10px; min-width: 0; }
  .topbar-left { gap: 16px; }
  .topbar-right { justify-content: flex-end; }

  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--fg);
    text-decoration: none;
    flex: none;
  }
  .brand-mark {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    box-sizing: border-box;
    background: var(--surface-1);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    color: var(--fg);
  }
  .brand-name { font: 400 24px/32px var(--font-serif); }

  .nav-link {
    padding: 4px 10px;
    border-radius: var(--radius);
    color: var(--muted-fg);
    font: 400 12px/18px var(--font-mono);
    text-decoration: none;
    transition: color var(--t), background var(--t);
  }
  .nav-link:hover,
  .nav-link[aria-current="page"] { color: var(--fg); }
  .nav-link:hover { background: var(--hover-bg); }

  .select-chip { position: relative; padding-right: 11px; cursor: pointer; color: var(--fg); }
  .select-chip select {
    appearance: none;
    -webkit-appearance: none;
    background: transparent;
    color: inherit;
    border: 0;
    outline: none;
    padding: 0 14px 0 0;
    font: inherit;
    cursor: pointer;
  }
  .select-chip select option { background: var(--surface-1); color: var(--fg); }
  .select-chip :global(.select-caret) {
    position: absolute;
    right: 11px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--muted-fg);
    pointer-events: none;
  }
  .select-chip:has(select:focus-visible) { outline: 2px solid var(--fg); outline-offset: 2px; }

  .tabular { font-variant-numeric: tabular-nums; }
  .sr-only {
    position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
    overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0;
  }

  @media (max-width: 1180px) {
    .customize-label { display: none; }
  }

  @media (max-width: 767px) {
    .topbar { grid-template-columns: 1fr auto; padding: 0 12px; gap: 8px; }
    .topbar-left { gap: 8px; }
    .brand-name { display: none; }
  }
</style>
