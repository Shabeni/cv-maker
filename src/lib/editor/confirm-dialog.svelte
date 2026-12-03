<script lang="ts">
  interface Props {
    open: boolean;
    title: string;
    message: string;
    confirmLabel?: string;
    onconfirm: () => void;
    oncancel: () => void;
  }

  let { open, title, message, confirmLabel = "Delete", onconfirm, oncancel }: Props = $props();
  let cancelBtn = $state<HTMLButtonElement | null>(null);

  $effect(() => {
    if (open) cancelBtn?.focus();
  });
</script>

{#if open}
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <div class="cv-dialog-scrim" onclick={(e) => e.target === e.currentTarget && oncancel()}>
    <div
      class="cv-dialog"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="dlg-title"
      aria-describedby="dlg-msg"
      tabindex="-1"
      onkeydown={(e) => e.key === "Escape" && oncancel()}
    >
      <h3 id="dlg-title">{title}</h3>
      <p id="dlg-msg">{message}</p>
      <div class="cv-dialog-actions">
        <button type="button" class="chip" bind:this={cancelBtn} onclick={oncancel}>Cancel</button>
        <button type="button" class="btn-danger" onclick={onconfirm}>{confirmLabel}</button>
      </div>
    </div>
  </div>
{/if}
