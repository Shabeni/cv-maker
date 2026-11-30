<script lang="ts">
  import { addCard, data } from "$lib/state/index.svelte";
  import FigIcon from "$lib/ui/fig-icon.svelte";
  import CollapsibleSection from "./CollapsibleSection.svelte";
  import Delete from "./delete.svelte";
  import Field from "./field.svelte";

  const addProject = () => addCard("projects");
</script>

<CollapsibleSection sectionId="projects" icon="folder" count={data.projects.length}>
  {#if data.projects.length === 0}
    <p class="ed-empty">No projects added yet.</p>
  {:else}
    <div class="ed-stack" style="margin-bottom: 12px;">
      {#each data.projects as _project, index}
        <div class="ed-card">
          <div class="ed-card-head">
            <input
              class="ed-inline ed-inline-title"
              type="text"
              placeholder="Project name"
              aria-label="Project name"
              bind:value={data.projects[index].name}
            />
            <Delete {index} type="projects" />
          </div>
          <div class="ed-grid" style="grid-template-columns: 1fr;">
            <Field
              id="project-link-{index}"
              label="Link"
              type="url"
              placeholder="https://github.com/..."
              icon="link-lg"
              bind:value={data.projects[index].link}
            />
            <Field
              id="project-desc-{index}"
              label="Description"
              multiline
              rows={2}
              placeholder="Short summary of what it does and your impact"
              bind:value={data.projects[index].desc}
            />
          </div>
        </div>
      {/each}
    </div>
  {/if}

  <button type="button" class="ed-add" onclick={addProject}>
    <FigIcon name="plus-xs" />
    Add project
  </button>
</CollapsibleSection>
