<script lang="ts">
  import { page } from "$app/state";
  import { layout, sectionsFor } from "$lib/state/layout.svelte";
  import { activeTemplate } from "$lib/templates/active.svelte";
  import ContactCard from "./contact.svelte";
  import Details from "./details.svelte";
  import About from "./about.svelte";
  import WorkExp from "./workexp.svelte";
  import Project from "./project.svelte";
  import Education from "./edu.svelte";
  import Skills from "./skills.svelte";
  import ListSection from "./list-section.svelte";
  import AddSection from "./add-section.svelte";

  const tpl = $derived(activeTemplate());
  const isTile = $derived(page.url.searchParams.get("theme") === "tile");
</script>

<div class="panel-body">
  <Details />

  <!-- Templates without a Contact section keep their contact lines in the header; the card still edits them. -->
  {#if !tpl.features.contact}
    <ContactCard />
  {/if}

  {#if isTile}
    <p class="ed-hint" style="margin: 0;">
      Tile uses a fixed layout: built-in sections keep their position and name. Typography, spacing and added sections still apply.
    </p>
  {/if}

  {#each sectionsFor(tpl) as sec (sec.id)}
    {#if sec.type === "contact"}
      <ContactCard sectionId={sec.id} />
    {:else if sec.type === "summary"}
      <About />
    {:else if sec.type === "experience"}
      <WorkExp />
    {:else if sec.type === "education"}
      <Education />
    {:else if sec.type === "skills"}
      <Skills />
    {:else if sec.type === "projects"}
      <Project />
    {:else}
      <ListSection sectionId={sec.id} />
    {/if}
  {/each}

  <AddSection />
</div>
