<script lang="ts">
  import { addCard, data } from "$lib/state/index.svelte";
  import FigIcon from "$lib/ui/fig-icon.svelte";
  import CollapsibleSection from "./CollapsibleSection.svelte";
  import Delete from "./delete.svelte";
  import Field from "./field.svelte";

  const addWorkexp = () => addCard("workExp");
</script>

<CollapsibleSection title="Work Experience" icon="briefcase" count={data.workExp.length} unit={["role", "roles"]}>
  {#if data.workExp.length === 0}
    <p class="ed-empty">No work experience added yet.</p>
  {:else}
    <div class="ed-stack" style="margin-bottom: 12px;">
      {#each data.workExp as _work, index}
        <div class="ed-card">
          <div class="ed-card-head">
            <input
              class="ed-inline ed-inline-title"
              type="text"
              placeholder="Job title"
              aria-label="Job title"
              bind:value={data.workExp[index].title}
            />
            <div class="ed-card-tools">
              <input
                class="ed-inline ed-inline-meta ed-inline-date"
                type="text"
                placeholder="Jun 2022 – Present"
                aria-label="Date range"
                bind:value={data.workExp[index].date}
              />
              <Delete {index} type="workExp" />
            </div>
          </div>
          <input
            class="ed-inline ed-inline-meta"
            type="text"
            placeholder="Company"
            aria-label="Company"
            bind:value={data.workExp[index].company}
          />
          <div style="padding-top: 4px;">
            <Field
              id="we-desc-{index}"
              label="Highlights"
              multiline
              rows={4}
              placeholder="– Led a team of 4 engineers&#10;– Shipped feature X"
              bind:value={data.workExp[index].desc}
            />
            <p class="ed-hint">One per line, each starting with “– ” or “- ”.</p>
          </div>
        </div>
      {/each}
    </div>
  {/if}

  <button type="button" class="ed-add" onclick={addWorkexp}>
    <FigIcon name="plus-xs" />
    Add Experience
  </button>
</CollapsibleSection>
