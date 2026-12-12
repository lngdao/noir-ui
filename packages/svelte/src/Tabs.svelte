<script module lang="ts">
  export type TabItem = {
    value: string;
    label: string;
    count?: number;
  };
</script>

<script lang="ts">
  import { onMount, tick } from 'svelte';

  let {
    value = $bindable(''),
    items,
    variant = 'pill',
    onChange = undefined,
    class: className = ''
  }: {
    value?: string;
    items: TabItem[];
    variant?: 'pill' | 'underline';
    onChange?: (val: string) => void;
    class?: string;
  } = $props();

  let listEl = $state<HTMLDivElement | null>(null);
  let indLeft = $state(0);
  let indWidth = $state(0);
  let ready = $state(false);

  function syncIndicator() {
    if (!listEl) return;
    const active = listEl.querySelector<HTMLButtonElement>('[role="tab"][aria-selected="true"]');
    if (!active) {
      indWidth = 0;
      return;
    }
    indLeft = active.offsetLeft;
    indWidth = active.offsetWidth;
    ready = true;
  }

  function select(val: string) {
    value = val;
    onChange?.(val);
  }

  $effect(() => {
    void value;
    void items.length;
    void variant;
    void tick().then(syncIndicator);
  });

  onMount(() => {
    syncIndicator();
    if (!listEl || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(syncIndicator);
    ro.observe(listEl);
    return () => ro.disconnect();
  });
</script>

<div class="n-tabs {className}" data-variant={variant} role="tablist" bind:this={listEl}>
  {#if indWidth > 0}
    <span
      class="n-tab-indicator"
      aria-hidden="true"
      style="width: {indWidth}px; transform: translateX({indLeft}px); opacity: {ready ? 1 : 0};"
    ></span>
  {/if}
  {#each items as item (item.value)}
    <button
      type="button"
      class="n-tab"
      role="tab"
      aria-selected={value === item.value}
      onclick={() => select(item.value)}
    >
      <span>{item.label}</span>
      {#if typeof item.count === 'number'}
        <span class="n-menu-sub">{item.count}</span>
      {/if}
    </button>
  {/each}
</div>
