<script lang="ts">
  import { showAllSections } from "$lib/state/layout.svelte";
</script>

<div class="preview-empty">
  <strong>All sections are hidden</strong>
  <span>Show a section with the eye icon in the editor, or bring them all back.</span>
  <button type="button" class="no-print edit-chrome" onclick={showAllSections}>Show all sections</button>
</div>
