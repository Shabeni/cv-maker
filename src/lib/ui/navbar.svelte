<script lang="ts">
  import { onMount } from "svelte";
  import { page } from "$app/state";
  import { goto } from "$app/navigation";
  import { generatePDF } from "$lib/utils";
  import Viewscale from "./viewscale.svelte";
  import { demoState, ui } from "$lib/state/index.svelte";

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
  const currentTemplate = $derived(page.url.searchParams.get("theme") || "default");
</script>

<nav
  style="
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0 1rem;
    height: 52px;
    background: var(--panel-bg);
    border-bottom: 1px solid var(--border);
    position: sticky;
    top: 0;
    z-index: 50;
    overflow: hidden;
  "
>
  <!-- Logo -->
  <a
    href="/"
    style="
      display: flex;
      align-items: center;
      gap: 0.5rem;
      text-decoration: none;
      color: var(--fg);
      font-weight: 700;
      font-size: 0.9375rem;
      letter-spacing: -0.02em;
      flex-shrink: 0;
    "
    aria-label="cv-maker home"
  >
    <span
      style="
        display: flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        background: var(--accent);
        border-radius: 7px;
        flex-shrink: 0;
      "
    >
      <i class="i-icon-park-solid:flashlamp" style="color: var(--accent-fg); font-size: 0.9rem;"></i>
    </span>
    <span>cv-maker</span>
  </a>

  {#if isHome}
    <!-- Template picker -->
    <select
      aria-label="Select resume template"
      value={currentTemplate}
      onchange={handleTemplateChange}
      class="input"
      style="
        width: auto;
        min-width: 108px;
        height: 34px;
        padding: 0 0.625rem;
        font-size: 0.8125rem;
        flex-shrink: 0;
      "
    >
      <option value="default">Default</option>
      <option value="minimal">Minimal</option>
      <option value="tile">Tile</option>
    </select>
  {/if}

  <!-- Templates gallery link -->
  <a
    href="/templates"
    class="hide-on-mobile"
    style="
      font-size: 0.8125rem;
      color: var(--muted-fg);
      text-decoration: none;
      padding: 0.3125rem 0.5rem;
      border-radius: 6px;
      transition: color 150ms ease, background 150ms ease;
      flex-shrink: 0;
    "
    onmouseenter={(e) => {
      (e.currentTarget as HTMLElement).style.color = "var(--fg)";
      (e.currentTarget as HTMLElement).style.background = "var(--input)";
    }}
    onmouseleave={(e) => {
      (e.currentTarget as HTMLElement).style.color = "var(--muted-fg)";
      (e.currentTarget as HTMLElement).style.background = "transparent";
    }}
  >Gallery</a>

  <div style="flex: 1; min-width: 0;"></div>

  {#if isHome}
    <!-- View scale slider (desktop) -->
    <div class="hide-on-mobile">
      <Viewscale />
    </div>

    <!-- Demo toggle (desktop) -->
    <label
      for="demoswitch"
      class="hide-on-mobile"
      style="
        display: flex;
        align-items: center;
        gap: 0.375rem;
        font-size: 0.8125rem;
        color: var(--muted-fg);
        cursor: pointer;
        flex-shrink: 0;
        padding: 0 0.25rem;
        margin: 0;
      "
    >
      <input
        type="checkbox"
        id="demoswitch"
        checked={true}
        onchange={handleDemo}
        style="accent-color: var(--accent); width: 14px; height: 14px; cursor: pointer;"
      />
      Demo
    </label>

    <!-- Split / Tab mode switcher (desktop) -->
    <div
      class="hide-on-mobile"
      style="
        display: flex;
        align-items: center;
        gap: 0.125rem;
        background: var(--input);
        border: 1px solid var(--border);
        border-radius: 9px;
        padding: 0.1875rem;
        flex-shrink: 0;
      "
    >
      {#each [
        { value: "split", icon: "i-material-symbols:splitscreen-left", label: "Split" },
        { value: "tab", icon: "i-gravity-ui:layout-tabs", label: "Tabbed" },
      ] as m}
        <button
          type="button"
          aria-label="{m.label} mode"
          onclick={() => setMode(m.value)}
          style="
            display: flex;
            align-items: center;
            gap: 0.3rem;
            padding: 0.3125rem 0.625rem;
            border: none;
            border-radius: 7px;
            font-size: 0.8125rem;
            font-weight: 500;
            font-family: inherit;
            cursor: pointer;
            transition: background 150ms ease, color 150ms ease;
            background: {ui.mode === m.value ? 'var(--panel-bg)' : 'transparent'};
            color: {ui.mode === m.value ? 'var(--accent)' : 'var(--muted-fg)'};
            box-shadow: {ui.mode === m.value ? '0 1px 3px rgba(0,0,0,0.08)' : 'none'};
          "
        >
          <i class={m.icon}></i>
          <span>{m.label}</span>
        </button>
      {/each}
    </div>

    <!-- Export PDF -->
    <button
      type="button"
      onclick={generatePDF}
      class="btn-primary"
      style="height: 34px; min-height: 34px; padding: 0 0.875rem; font-size: 0.8125rem; flex-shrink: 0;"
    >
      <i class="i-tabler:download" style="font-size: 0.9rem;"></i>
      <span>Export PDF</span>
    </button>
  {/if}

  <!-- Theme toggle -->
  <button
    type="button"
    onclick={toggleTheme}
    aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    class="btn-soft-eqlg"
    style="width: 34px; height: 34px; min-width: 34px;"
  >
    {#if theme === "dark"}
      <i class="i-line-md:sun-rising-twotone-loop"></i>
    {:else}
      <i class="i-line-md:moon-twotone-loop"></i>
    {/if}
  </button>
</nav>
