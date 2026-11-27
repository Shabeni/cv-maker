<script lang="ts">
  import { addCard, data } from "$lib/state/index.svelte";
  import CollapsibleSection from "./CollapsibleSection.svelte";
  import Delete from "./delete.svelte";

  const addProject = () => addCard("projects");
</script>

{#snippet projectCard(index: number)}
  <div class="form-grid-2" style="position: relative; padding-top: 0.25rem;">
    <Delete {index} type="projects" />

    <div>
      <label for="project-name-{index}">Project name</label>
      <input
        id="project-name-{index}"
        type="text"
        placeholder="Open-source CLI"
        class="input"
        bind:value={data.projects[index].name}
      />
    </div>

    <div>
      <label for="project-link-{index}">Link</label>
      <input
        id="project-link-{index}"
        type="url"
        placeholder="https://github.com/..."
        class="input"
        bind:value={data.projects[index].link}
      />
    </div>

    <div class="form-span-2">
      <label for="project-desc-{index}">Description</label>
      <input
        id="project-desc-{index}"
        type="text"
        placeholder="Short summary of what it does and your impact"
        class="input"
        bind:value={data.projects[index].desc}
      />
    </div>
  </div>
{/snippet}

<CollapsibleSection title="Projects" icon="i-pajamas:project" count={data.projects.length}>
  {#if data.projects.length === 0}
    <p style="font-size: 0.875rem; color: var(--muted-fg); margin: 0 0 1rem;">
      No projects added yet.
    </p>
  {:else}
    <div style="display: flex; flex-direction: column; gap: 1.25rem;">
      {#each data.projects as _project, index}
        {#if index > 0}
          <hr style="border: none; border-top: 1px solid var(--border); margin: 0;" />
        {/if}
        {@render projectCard(index)}
      {/each}
    </div>
  {/if}

  <div style="display: flex; justify-content: flex-end; margin-top: 1.25rem;">
    <button type="button" class="btn" onclick={addProject}>
      <i class="i-tabler:plus"></i>
      Add project
    </button>
  </div>
</CollapsibleSection>
