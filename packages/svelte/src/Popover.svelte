<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    open = $bindable(false),
    align = 'left',
    trigger,
    children
  }: {
    open?: boolean;
    align?: 'left' | 'right';
    trigger: Snippet;
    children?: Snippet;
  } = $props();

  let wrapEl = $state<HTMLDivElement | null>(null);

  function onWindowClick(e: MouseEvent) {
    if (open && wrapEl && !wrapEl.contains(e.target as Node)) open = false;
  }

  function onWindowKey(e: KeyboardEvent) {
    if (open && e.key === 'Escape') open = false;
  }
</script>

<svelte:window onclick={onWindowClick} onkeydown={onWindowKey} />

<div style="position: relative; display: inline-flex;" bind:this={wrapEl}>
  <div role="none" onclick={() => (open = !open)}>
    {@render trigger()}
  </div>
  {#if open}
    <div
      class="n-popover"
      style="top: calc(100% + 6px); {align === 'right' ? 'right: 0;' : 'left: 0;'}"
    >
      {@render children?.()}
    </div>
  {/if}
</div>
