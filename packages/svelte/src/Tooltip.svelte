<script lang="ts">
  import { tick, type Snippet } from 'svelte';
  import { portal } from './portal.js';

  let {
    text,
    side = 'auto',
    children,
    class: className = ''
  }: {
    text: string;
    side?: 'auto' | 'top' | 'bottom';
    children?: Snippet;
    class?: string;
  } = $props();

  let wrapEl = $state<HTMLSpanElement | null>(null);
  let tipEl = $state<HTMLSpanElement | null>(null);
  let open = $state(false);
  let coords = $state<{ left: number; top: number } | null>(null);

  async function show() {
    if (!text) return;
    open = true;
    await tick();
    if (!wrapEl || !tipEl) return;
    const rect = wrapEl.getBoundingClientRect();
    const tw = tipEl.offsetWidth || 120;
    const th = tipEl.offsetHeight || 26;
    const gap = 7;
    const pad = 8;

    const placeBottom = side === 'bottom' || (side === 'auto' && rect.top - th - gap < pad);
    const top = placeBottom
      ? Math.min(window.innerHeight - th - pad, rect.bottom + gap)
      : Math.max(pad, rect.top - th - gap);
    const idealLeft = rect.left + rect.width / 2 - tw / 2;
    const left = Math.max(pad, Math.min(window.innerWidth - tw - pad, idealLeft));
    coords = { left, top };
  }

  function hide() {
    open = false;
    coords = null;
  }
</script>

<span
  bind:this={wrapEl}
  class="n-tooltip-wrap {className}"
  role="none"
  onmouseenter={show}
  onmouseleave={hide}
  onfocusin={show}
  onfocusout={hide}
  onpointerdown={hide}
>
  {@render children?.()}
  {#if open && text}
    <span
      use:portal
      bind:this={tipEl}
      class="n-tooltip"
      role="tooltip"
      style="left: {coords?.left ?? -9999}px; top: {coords?.top ?? -9999}px; opacity: {coords ? 1 : 0};"
    >
      {text}
    </span>
  {/if}
</span>
