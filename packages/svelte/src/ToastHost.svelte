<script lang="ts">
  import { noirToasts } from './toast.svelte.js';
</script>

{#if noirToasts.items.length > 0}
  <div class="n-toast-host" aria-live="polite" aria-atomic="true">
    {#each noirToasts.items as item (item.id)}
      <div class="n-toast" data-tone={item.tone}>
        {#if item.tone !== 'neutral'}
          <span
            class="n-dot"
            style="background: {item.tone === 'success' ? 'var(--noir-accent)' : 'var(--noir-danger)'};"
          ></span>
        {/if}
        <span style="flex: 1;">{item.message}</span>
        <button
          type="button"
          class="n-btn"
          data-variant="ghost"
          data-size="xs"
          data-icon="true"
          aria-label="Dismiss"
          onclick={() => noirToasts.dismiss(item.id)}
        >
          ×
        </button>
      </div>
    {/each}
  </div>
{/if}
