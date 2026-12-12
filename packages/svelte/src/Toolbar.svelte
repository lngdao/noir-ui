<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    value = $bindable(''),
    placeholder = 'Search…',
    onSearch = undefined,
    actions = undefined,
    class: className = ''
  }: {
    value?: string;
    placeholder?: string;
    onSearch?: (q: string) => void;
    actions?: Snippet;
    class?: string;
  } = $props();
</script>

<div class="n-toolbar {className}" role="toolbar">
  <input
    class="n-toolbar-input"
    bind:value
    {placeholder}
    onkeydown={(e) => { if (e.key === 'Enter') onSearch?.(value); }}
  />
  {#if actions}
    {@render actions()}
  {/if}
</div>
