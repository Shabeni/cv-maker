<script lang="ts">
  import { deleteCard } from "$lib/state/index.svelte";
  import type { ListsData } from "$lib/state/types";

  interface Props {
    index: number;
    type: ListsData;
  }

  let { index, type }: Props = $props();
</script>

<button
  type="button"
  class="icon-btn is-danger"
  aria-label="Remove item"
  title="Remove item"
  onclick={() => deleteCard(type, index)}
>
  <i class="i-mi:delete"></i>
</button>
