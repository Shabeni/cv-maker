<script lang="ts">
  import { addCard, deleteCard, data } from "$lib/state/index.svelte";
  import FigIcon from "$lib/ui/fig-icon.svelte";
  import CollapsibleSection from "./CollapsibleSection.svelte";
  import Field from "./field.svelte";

  // Which skill's SVG-icon field is open (presentation only).
  let editing = $state<number | null>(null);

  const add = () => {
    addCard("skills");
    editing = null;
  };
  const remove = (index: number) => {
    deleteCard("skills", index);
    editing = null;
  };
</script>

<CollapsibleSection sectionId="skills" icon="code" count={data.skills.length}>
  {#if data.skills.length === 0}
    <p class="ed-empty">No skills added yet.</p>
  {:else}
    <ul class="skill-chips">
      {#each data.skills as _skill, index}
        <li class="skill-chip" class:is-editing={editing === index}>
          <button
            type="button"
            class="skill-chip-icon"
            aria-label="Edit SVG icon for {data.skills[index].name || 'this skill'}"
            aria-expanded={editing === index}
            onclick={() => (editing = editing === index ? null : index)}
          >
            {#if data.skills[index].icon}
              <span class="svg">{@html data.skills[index].icon}</span>
            {:else}
              <span class="dot"></span>
            {/if}
          </button>
          <input
            class="skill-chip-name"
            type="text"
            placeholder="Skill"
            aria-label="Skill name"
            style="width: {Math.max(3, (data.skills[index].name?.length ?? 0) + 1)}ch;"
            bind:value={data.skills[index].name}
          />
          <button
            type="button"
            class="skill-chip-x"
            aria-label="Remove {data.skills[index].name || 'skill'}"
            onclick={() => remove(index)}
          >
            <FigIcon name="close" />
          </button>
        </li>
      {/each}
    </ul>

    {#if editing !== null && data.skills[editing]}
      <div class="skill-icon-editor">
        <Field
          id="skill-icon-{editing}"
          label="SVG icon · {data.skills[editing].name || 'skill'}"
          placeholder="SVG markup or Iconify"
          bind:value={data.skills[editing].icon}
        />
      </div>
    {:else}
      <p class="ed-hint" style="margin: -4px 0 12px;">Click a dot to set a custom SVG icon.</p>
    {/if}
  {/if}

  <button type="button" class="ed-add" onclick={add}>
    <FigIcon name="plus-md" />
    Add skill
  </button>
</CollapsibleSection>
