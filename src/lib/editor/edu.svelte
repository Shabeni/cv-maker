<script lang="ts">
  import { addCard, data } from "$lib/state/index.svelte";
  import FigIcon from "$lib/ui/fig-icon.svelte";
  import CollapsibleSection from "./CollapsibleSection.svelte";
  import Delete from "./delete.svelte";

  const addEducation = () => addCard("education");
</script>

<CollapsibleSection sectionId="education" icon="mortarboard" count={data.education.length} unit={["school", "schools"]}>
  {#if data.education.length === 0}
    <p class="ed-empty">No education added yet.</p>
  {:else}
    <div class="ed-stack" style="margin-bottom: 12px;">
      {#each data.education as _edu, index}
        <div class="ed-card">
          <div class="ed-card-head">
            <input
              class="ed-inline ed-inline-title"
              type="text"
              placeholder="Institution"
              aria-label="Institution"
              bind:value={data.education[index].institution}
            />
            <div class="ed-card-tools">
              <input
                class="ed-inline ed-inline-meta ed-inline-date"
                type="text"
                placeholder="May 2018"
                aria-label="Date"
                bind:value={data.education[index].date}
              />
              <Delete {index} type="education" />
            </div>
          </div>
          <input
            class="ed-inline ed-inline-meta"
            type="text"
            placeholder="Qualification"
            aria-label="Qualification"
            bind:value={data.education[index].qualification}
          />
        </div>
      {/each}
    </div>
  {/if}

  <button type="button" class="ed-add" onclick={addEducation}>
    <FigIcon name="plus-xs" />
    Add education
  </button>
</CollapsibleSection>
