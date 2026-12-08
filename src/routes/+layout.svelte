<script lang="ts">
  import favicon from "$lib/assets/favicon.svg";

  import "virtual:uno.css";
  import "@unocss/reset/tailwind.css";
  import "$lib/css/style.css";

  import Navbar from "$lib/ui/navbar.svelte";
  import { demoState } from "$lib/state/index.svelte";
  import { page } from "$app/state";
  import { base } from "$app/paths";

  let { children } = $props();
  const printing = $derived(page.url.pathname === `${base}/print`);

  setTimeout(() => {
    if (!printing) demoState.fill();
  }, 0);
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

{#if !printing}<Navbar />{/if}
{@render children()}
