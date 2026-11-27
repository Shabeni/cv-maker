<script lang="ts">
  import type { Snippet } from "svelte";

  interface Props {
    title: string;
    icon: string;
    count?: number;
    defaultOpen?: boolean;
    children: Snippet;
  }

  let { title, icon, count, defaultOpen = true, children }: Props = $props();
  let open = $state(true);

  $effect.pre(() => {
    open = defaultOpen;
  });
</script>

<section
  style="
    background: var(--panel-bg);
    border: 1px solid var(--border);
    border-radius: var(--radius-card);
    overflow: hidden;
    transition: border-color var(--t);
  "
>
  <button
    type="button"
    aria-expanded={open}
    onclick={() => (open = !open)}
    style="
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      padding: 0.875rem 1.25rem;
      background: transparent;
      border: none;
      border-bottom: {open ? '1px solid var(--border)' : '1px solid transparent'};
      color: var(--fg);
      cursor: pointer;
      text-align: left;
      font-family: inherit;
      transition: background var(--t), border-color var(--t);
      min-height: 44px;
    "
    onmouseenter={(e) => {
      (e.currentTarget as HTMLElement).style.background = "var(--input)";
    }}
    onmouseleave={(e) => {
      (e.currentTarget as HTMLElement).style.background = "transparent";
    }}
  >
    <span
      style="
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 0.6875rem;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--muted-fg);
      "
    >
      <i class={icon}></i>
      <span>{title}</span>
      {#if typeof count === "number"}
        <span
          style="
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-width: 18px;
            height: 18px;
            padding: 0 0.35rem;
            border-radius: 999px;
            background: var(--input);
            color: var(--muted-fg);
            font-size: 0.6875rem;
            font-weight: 600;
            letter-spacing: 0;
          "
        >
          {count}
        </span>
      {/if}
    </span>

    <i
      class="i-tabler:chevron-down"
      style="
        color: var(--muted-fg);
        font-size: 1rem;
        transition: transform 150ms ease;
        transform: rotate({open ? '0deg' : '-90deg'});
        flex-shrink: 0;
      "
    ></i>
  </button>

  {#if open}
    <div style="padding: 1.125rem 1.25rem 1.25rem;">
      {@render children()}
    </div>
  {/if}
</section>
