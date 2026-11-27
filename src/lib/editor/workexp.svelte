<script lang="ts">
  import { addCard, data } from "$lib/state/index.svelte";
  import CollapsibleSection from "./CollapsibleSection.svelte";
  import Delete from "./delete.svelte";

  const addWorkexp = () => addCard("workExp");
</script>

{#snippet card(index: number)}
  <div class="form-grid-2" style="position: relative; padding-top: 0.25rem;">
    <Delete {index} type="workExp" />

    <div class="form-span-2">
      <label for="we-company-{index}">Company</label>
      <input
        id="we-company-{index}"
        type="text"
        placeholder="Acme Corp"
        class="input"
        bind:value={data.workExp[index].company}
      />
    </div>

    <div>
      <label for="we-title-{index}">Job title</label>
      <input
        id="we-title-{index}"
        type="text"
        class="input"
        placeholder="Software Engineer"
        bind:value={data.workExp[index].title}
      />
    </div>

    <div>
      <label for="we-date-{index}">Date range</label>
      <input
        id="we-date-{index}"
        type="text"
        class="input"
        placeholder="Jun 2022 – Present"
        bind:value={data.workExp[index].date}
      />
    </div>

    <div class="form-span-2">
      <label for="we-desc-{index}">Description</label>
      <textarea
        id="we-desc-{index}"
        placeholder="– Led a team of 4 engineers&#10;– Shipped feature X"
        class="input"
        style="min-height: 5rem;"
        bind:value={data.workExp[index].desc}
      ></textarea>
    </div>
  </div>
{/snippet}

<CollapsibleSection title="Experience" icon="i-tabler:briefcase" count={data.workExp.length}>
  {#if data.workExp.length === 0}
    <p style="font-size: 0.875rem; color: var(--muted-fg); margin: 0 0 1rem;">
      No work experience added yet.
    </p>
  {:else}
    <div style="display: flex; flex-direction: column; gap: 1.25rem;">
      {#each data.workExp as _work, index}
        {#if index > 0}
          <hr style="border: none; border-top: 1px solid var(--border); margin: 0;" />
        {/if}
        {@render card(index)}
      {/each}
    </div>
  {/if}

  <div style="display: flex; justify-content: flex-end; margin-top: 1.25rem;">
    <button type="button" class="btn" onclick={addWorkexp}>
      <i class="i-tabler:plus"></i>
      Add position
    </button>
  </div>
</CollapsibleSection>
