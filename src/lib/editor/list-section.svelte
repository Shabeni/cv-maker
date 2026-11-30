<script lang="ts">
  import FigIcon from "$lib/ui/fig-icon.svelte";
  import { sectionById } from "$lib/state/layout.svelte";
  import CollapsibleSection from "./CollapsibleSection.svelte";

  let { sectionId }: { sectionId: string } = $props();

  const sec = $derived(sectionById(sectionId));
  const filled = $derived(sec ? sec.items.filter((i) => i.trim()).length : 0);

  let focusIndex = $state<number | null>(null);
  let inputs = $state<Record<number, HTMLInputElement | null>>({});

  const add = () => {
    if (!sec) return;
    sec.items.push("");
    focusIndex = sec.items.length - 1;
  };
  const remove = (i: number) => sec?.items.splice(i, 1);

  $effect(() => {
    if (focusIndex !== null) {
      inputs[focusIndex]?.focus();
      focusIndex = null;
    }
  });
</script>

{#if sec}
  <CollapsibleSection {sectionId} icon="bullet-handle" count={filled} unit={["point", "points"]}>
    {#if sec.items.length === 0}
      <p class="ed-empty">No bullet points yet.</p>
    {:else}
      <div class="ed-stack" style="margin-bottom: 12px;">
        {#each sec.items as _item, i}
          <div class="bullet-row">
            <input
              class="input"
              type="text"
              placeholder="Bullet point"
              aria-label="Bullet point {i + 1}"
              bind:this={inputs[i]}
              bind:value={sec.items[i]}
              onkeydown={(e) => e.key === "Enter" && (e.preventDefault(), add())}
            />
            <button type="button" class="icon-btn is-danger" aria-label="Remove bullet point {i + 1}" onclick={() => remove(i)}>
              <i class="i-mi:delete"></i>
            </button>
          </div>
        {/each}
      </div>
    {/if}

    <button type="button" class="ed-add" onclick={add}>
      <FigIcon name="plus-sm" />
      Add bullet point
    </button>
  </CollapsibleSection>
{/if}
