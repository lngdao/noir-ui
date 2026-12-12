<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    keys = '',
    platform = 'auto',
    children,
    class: className = ''
  }: {
    keys?: string;
    platform?: 'auto' | 'mac' | 'win';
    children?: Snippet;
    class?: string;
  } = $props();

  const isMac = $derived.by(() => {
    if (platform === 'mac') return true;
    if (platform === 'win') return false;
    if (typeof navigator === 'undefined') return false;
    return /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
  });

  const segments = $derived.by(() => {
    if (!keys) return [];
    const normalized = keys.replace(/\bMod\+/gi, '⌘');
    return normalized.split(/(⌘)/g).filter(Boolean);
  });
</script>

<kbd class="n-kbd {className}">
  {#if keys}
    {#each segments as seg}
      {#if seg === '⌘'}
        {#if isMac}
          <svg class="n-kbd-cmd" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M5.5 5.5H3.75a1.75 1.75 0 1 1 1.75-1.75v8.5a1.75 1.75 0 1 1-1.75-1.75h8.5a1.75 1.75 0 1 1-1.75 1.75v-8.5a1.75 1.75 0 1 1 1.75 1.75H5.5Z" />
          </svg>
        {:else}
          <span>Ctrl</span>
        {/if}
      {:else}
        <span>{seg}</span>
      {/if}
    {/each}
  {:else}
    {@render children?.()}
  {/if}
</kbd>
