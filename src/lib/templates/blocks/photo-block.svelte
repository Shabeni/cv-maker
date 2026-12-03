<script lang="ts">
  import { photo } from "$lib/state/layout.svelte";
</script>

{#if photo.src}
  <img class="b-photo" src={photo.src} alt="Profile" />
{/if}

<style>
  .b-photo {
    display: block;
    width: var(--ph-size);
    height: var(--ph-size);
    object-fit: cover;
    border-radius: var(--ph-radius);
  }
</style>
