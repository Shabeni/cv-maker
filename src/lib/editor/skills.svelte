<script lang="ts">
  import { addCard, data } from "$lib/state/index.svelte";
  import CollapsibleSection from "./CollapsibleSection.svelte";
  import Delete from "./delete.svelte";

  const add = () => addCard("skills");
</script>

{#snippet skillCard(index: number)}
  <div class="form-grid-2" style="position: relative; padding-top: 0.25rem;">
    <Delete {index} type="skills" />

    <div>
      <label for="skill-{index}">Skill name</label>
      <input
        id="skill-{index}"
        type="text"
        placeholder="TypeScript"
        class="input"
        bind:value={data.skills[index].name}
      />
    </div>

    <div>
      <label for="skill-icon-{index}">SVG icon (optional)</label>
      <input
        id="skill-icon-{index}"
        type="text"
        placeholder="SVG markup or Iconify"
        class="input"
        bind:value={data.skills[index].icon}
      />
    </div>
  </div>
{/snippet}

<CollapsibleSection title="Skills" icon="i-typcn:code-outline" count={data.skills.length}>
  {#if data.skills.length === 0}
    <p style="font-size: 0.875rem; color: var(--muted-fg); margin: 0 0 1rem;">
      No skills added yet.
    </p>
  {:else}
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      {#each data.skills as _, index}
        {#if index > 0}
          <hr style="border: none; border-top: 1px solid var(--border); margin: 0;" />
        {/if}
        {@render skillCard(index)}
      {/each}
    </div>
  {/if}

  <div style="display: flex; justify-content: flex-end; margin-top: 1.25rem;">
    <button type="button" class="btn" onclick={add}>
      <i class="i-tabler:plus"></i>
      Add skill
    </button>
  </div>
</CollapsibleSection>
