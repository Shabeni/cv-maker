<script lang="ts">
  import { onMount } from "svelte";
  import Editor from "../editor/index.svelte";
  import { ui } from "$lib/state/index.svelte";

  let { children } = $props();

  let mobileTab = $state<"edit" | "preview">("edit");
  let isMobile = $state(false);

  onMount(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => {
      isMobile = mq.matches;
      if (isMobile) {
        document.body.style.overflow = "auto";
      } else {
        document.body.style.overflow = ui.mode === "split" ? "hidden" : "visible";
      }
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  });

  const effectiveMode = $derived(isMobile ? "tab" : ui.mode);
</script>

{#if effectiveMode === "split"}
  <!-- ── Desktop split view ───────────────────────────────── -->
  <div
    style="
      display: grid;
      grid-template-columns: minmax(340px, 440px) 1fr;
      height: calc(100vh - 52px);
      overflow: hidden;
    "
  >
    <!-- Left: Editor panel -->
    <div
      style="
        overflow-y: auto;
        height: 100%;
        background: var(--page-bg);
        border-right: 1px solid var(--border);
        padding: 1.25rem;
      "
      class="scrollbar"
    >
      <Editor />
    </div>

    <!-- Right: Preview canvas -->
    <div
      style="
        height: 100%;
        overflow: auto;
        background: var(--canvas-bg);
        display: flex;
        justify-content: center;
        align-items: flex-start;
        padding: 2rem 1.5rem 4rem;
      "
      class="scrollbar"
    >
      <div
        class="doc"
        id="resume"
        style="scale: {ui.viewScale / 100};"
      >
        {@render children?.()}
      </div>
    </div>
  </div>
{:else}
  <!-- ── Single-column / mobile view ──────────────────────── -->
  <div
    style="
      min-height: calc(100vh - 52px);
      background: var(--page-bg);
      padding-bottom: 72px;
    "
  >
    <!-- Desktop tabbed mode: show subtle top switcher -->
    {#if !isMobile}
      <div
        style="
          display: flex;
          justify-content: center;
          padding: 1rem 1rem 0;
        "
      >
        <div
          style="
            display: inline-flex;
            gap: 0.25rem;
            background: var(--panel-bg);
            border: 1px solid var(--border);
            border-radius: 10px;
            padding: 0.25rem;
          "
        >
          {#each [
            { id: "edit", icon: "i-fa-regular:edit", label: "Edit" },
            { id: "preview", icon: "i-fluent:eye-28-regular", label: "Preview" },
          ] as tab}
            <button
              type="button"
              onclick={() => (mobileTab = tab.id as "edit" | "preview")}
              style="
                display: inline-flex;
                align-items: center;
                gap: 0.375rem;
                min-height: 36px;
                padding: 0 1rem;
                border: none;
                border-radius: 8px;
                font-family: inherit;
                font-size: 0.875rem;
                font-weight: 500;
                cursor: pointer;
                transition: background 150ms ease, color 150ms ease;
                background: {mobileTab === tab.id ? 'var(--accent-subtle)' : 'transparent'};
                color: {mobileTab === tab.id ? 'var(--accent)' : 'var(--muted-fg)'};
              "
            >
              <i class={tab.icon}></i>
              {tab.label}
            </button>
          {/each}
        </div>
      </div>
    {/if}

    {#if mobileTab === "edit"}
      <div
        style="
          max-width: 720px;
          margin: 0 auto;
          padding: 1rem;
        "
      >
        <Editor />
      </div>
    {:else}
      <div
        style="
          display: flex;
          justify-content: center;
          align-items: flex-start;
          padding: 1rem;
          background: var(--canvas-bg);
          overflow-x: auto;
          min-height: calc(100vh - 124px);
        "
      >
        <div
          class="doc"
          id="resume"
          style="scale: {isMobile ? 0.45 : ui.viewScale / 100}; transform-origin: top center;"
        >
          {@render children?.()}
        </div>
      </div>
    {/if}
  </div>

  <!-- Mobile bottom segmented control -->
  {#if isMobile}
    <div
      style="
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        background: var(--panel-bg);
        border-top: 1px solid var(--border);
        display: flex;
        padding: 0.375rem;
        gap: 0.375rem;
        z-index: 100;
      "
    >
      {#each [
        { id: "edit", icon: "i-fa-regular:edit", label: "Edit" },
        { id: "preview", icon: "i-fluent:eye-28-regular", label: "Preview" },
      ] as tab}
        <button
          type="button"
          onclick={() => (mobileTab = tab.id as "edit" | "preview")}
          style="
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.375rem;
            min-height: 44px;
            border: none;
            border-radius: 8px;
            font-family: inherit;
            font-size: 0.875rem;
            font-weight: 500;
            cursor: pointer;
            transition: background 150ms ease, color 150ms ease;
            background: {mobileTab === tab.id ? 'var(--accent-subtle)' : 'transparent'};
            color: {mobileTab === tab.id ? 'var(--accent)' : 'var(--muted-fg)'};
          "
        >
          <i class={tab.icon}></i>
          {tab.label}
        </button>
      {/each}
    </div>
  {/if}
{/if}
