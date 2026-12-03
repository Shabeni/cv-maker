<script lang="ts">
  import { data } from "$lib/state/index.svelte";
  import { photo } from "$lib/state/layout.svelte";
  import { activeTemplate } from "$lib/templates/active.svelte";
  import CollapsibleSection from "./CollapsibleSection.svelte";
  import Field from "./field.svelte";

  // "Upload photo" only exists for templates that declare a photo slot.
  const hasPhoto = $derived(!!activeTemplate().features.photo);

  const onFile = (e: Event) => {
    const file = (e.currentTarget as HTMLInputElement).files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => (photo.src = String(reader.result));
    reader.readAsDataURL(file);
  };
</script>

<CollapsibleSection title="Personal Info" icon="id-card" defaultOpen={true}>
  <div class="ed-grid">
    <Field id="name" label="Full name" placeholder="Your full name" bind:value={data.details.name} />
    <Field id="role" label="Role / title" placeholder="e.g. Software Engineer" bind:value={data.details.role} />

    {#if hasPhoto}
      <div class="ed-span-2" style="display: flex; align-items: center; gap: 8px;">
        <label class="ed-add" style="cursor: pointer;">
          Upload photo
          <input type="file" accept="image/*" class="sr-only" onchange={onFile} />
        </label>
        {#if photo.src}
          <button type="button" class="chip" onclick={() => (photo.src = null)}>Remove photo</button>
        {/if}
      </div>
    {/if}
  </div>
</CollapsibleSection>
