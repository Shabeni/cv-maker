<script lang="ts">
  import { addCard, data } from "$lib/state/index.svelte";
  import CollapsibleSection from "./CollapsibleSection.svelte";
  import Delete from "./delete.svelte";

  const addEducation = () => addCard("education");
</script>

{#snippet educationCard(index: number)}
  <div class="form-grid-2" style="position: relative; padding-top: 0.25rem;">
    <Delete {index} type="education" />

    <div>
      <label for="edu-inst-{index}">Institution</label>
      <input
        id="edu-inst-{index}"
        type="text"
        placeholder="Cornell University"
        class="input"
        bind:value={data.education[index].institution}
      />
    </div>

    <div>
      <label for="edu-date-{index}">Date</label>
      <input
        id="edu-date-{index}"
        type="text"
        placeholder="May 2018"
        class="input"
        bind:value={data.education[index].date}
      />
    </div>

    <div class="form-span-2">
      <label for="edu-qual-{index}">Qualification</label>
      <input
        id="edu-qual-{index}"
        type="text"
        placeholder="B.S. in Computer Science"
        class="input"
        bind:value={data.education[index].qualification}
      />
    </div>
  </div>
{/snippet}

<CollapsibleSection title="Education" icon="i-qlementine-icons:education-16" count={data.education.length}>
  {#if data.education.length === 0}
    <p style="font-size: 0.875rem; color: var(--muted-fg); margin: 0 0 1rem;">
      No education added yet.
    </p>
  {:else}
    <div style="display: flex; flex-direction: column; gap: 1.25rem;">
      {#each data.education as _edu, index}
        {#if index > 0}
          <hr style="border: none; border-top: 1px solid var(--border); margin: 0;" />
        {/if}
        {@render educationCard(index)}
      {/each}
    </div>
  {/if}

  <div style="display: flex; justify-content: flex-end; margin-top: 1.25rem;">
    <button type="button" class="btn" onclick={addEducation}>
      <i class="i-tabler:plus"></i>
      Add education
    </button>
  </div>
</CollapsibleSection>
