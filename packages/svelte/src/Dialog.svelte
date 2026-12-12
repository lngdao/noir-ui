<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    open = $bindable(false),
    title = '',
    onClose = undefined,
    footer = undefined,
    children
  }: {
    open?: boolean;
    title?: string;
    onClose?: () => void;
    footer?: Snippet;
    children?: Snippet;
  } = $props();

  function close() {
    open = false;
    onClose?.();
  }

  function onKey(e: KeyboardEvent) {
    if (open && e.key === 'Escape') close();
  }
</script>

<svelte:window onkeydown={onKey} />

{#if open}
  <div
    class="n-dialog-backdrop"
    role="presentation"
    onclick={(e) => { if (e.target === e.currentTarget) close(); }}
  >
    <div class="n-dialog" role="dialog" aria-modal="true" aria-label={title || 'Dialog'}>
      <header class="n-dialog-head">
        <h2 class="n-dialog-title">{title}</h2>
        <button type="button" class="n-btn" data-variant="ghost" data-size="xs" data-icon="true" aria-label="Close" onclick={close}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </header>
      <div class="n-dialog-body">
        {@render children?.()}
      </div>
      {#if footer}
        <footer class="n-dialog-foot">
          {@render footer()}
        </footer>
      {/if}
    </div>
  </div>
{/if}
