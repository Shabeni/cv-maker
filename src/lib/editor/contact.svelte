<script lang="ts">
  import CollapsibleSection from "./CollapsibleSection.svelte";
  import { contactItems } from "$lib/templates/content.svelte";

  let { sectionId }: { sectionId: string } = $props();
  const items = $derived(contactItems());
</script>

<CollapsibleSection {sectionId} icon="id-card" count={items.length} unit={["line", "lines"]} defaultOpen={false}>
  <p class="ed-hint" style="margin: 0;">
    Contact lines come from Personal Info (website, email, phone, location, GitHub, LinkedIn). Edit them there; use the eye icon to hide the section.
  </p>
</CollapsibleSection>
