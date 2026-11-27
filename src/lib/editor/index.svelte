<script lang="ts">
  import Details from "./details.svelte";
  import WorkExp from "./workexp.svelte";
  import Project from "./project.svelte";
  import Education from "./edu.svelte";
  import Skills from "./skills.svelte";
</script>

<div
  style="
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  "
>
  <Details />
  <Skills />
  <WorkExp />
  <Project />
  <Education />
</div>

<style>
  /* editor-card is applied inline in each section */
</style>
