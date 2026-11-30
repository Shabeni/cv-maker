<script lang="ts">
  import { data } from "$lib/state/index.svelte";
  import CollapsibleSection from "./CollapsibleSection.svelte";
  import Field from "./field.svelte";
</script>

<CollapsibleSection sectionId="summary" icon="about" defaultOpen={true}>
  <Field
    id="about"
    label="Professional summary"
    multiline
    rows={4}
    placeholder="Short summary about yourself"
    bind:value={data.details.about}
  />
</CollapsibleSection>
