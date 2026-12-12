<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    tone = 'neutral',
    dot = false,
    class: className = '',
    children
  }: {
    tone?: 'neutral' | 'accent' | 'success' | 'danger' | 'warn' | 'info';
    dot?: boolean;
    class?: string;
    children?: Snippet;
  } = $props();
</script>

<span class="n-badge {className}" data-tone={tone}>
  {#if dot}
    <span class="n-dot" style="background: currentColor;"></span>
  {/if}
  {@render children?.()}
</span>
