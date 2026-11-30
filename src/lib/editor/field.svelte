<script lang="ts">
  import FigIcon from "$lib/ui/fig-icon.svelte";
  import type { FigIconName } from "$lib/ui/figicons";

  interface Props {
    id: string;
    label: string;
    value?: string | null;
    type?: string;
    placeholder?: string;
    icon?: FigIconName;
    multiline?: boolean;
    rows?: number;
  }

  let {
    id,
    label,
    value = $bindable(),
    type = "text",
    placeholder = "",
    icon,
    multiline = false,
    rows = 4,
  }: Props = $props();
</script>

<div class="ed-field">
  <label class="ed-label" for={id}>{label}</label>
  <div class="ed-input-wrap" class:has-icon={!!icon} class:is-multiline={multiline}>
    {#if icon}<FigIcon name={icon} class="ed-input-icon" />{/if}
    {#if multiline}
      <textarea {id} {rows} {placeholder} class="input" bind:value></textarea>
    {:else}
      <input {id} {type} {placeholder} class="input" bind:value />
    {/if}
  </div>
</div>
