<script module lang="ts">
  export type SelectOption = {
    value: string;
    label: string;
    sublabel?: string;
    color?: string;
  };
</script>

<script lang="ts">
  import { tick } from 'svelte';
  import { portal } from './portal.js';

  let {
    value = $bindable(''),
    options,
    placeholder = 'Select…',
    size = 'md',
    disabled = false,
    onChange = undefined,
    class: className = ''
  }: {
    value?: string;
    options: SelectOption[];
    placeholder?: string;
    size?: 'sm' | 'md';
    disabled?: boolean;
    onChange?: (val: string) => void;
    class?: string;
  } = $props();

  let open = $state(false);
  let wrapEl = $state<HTMLDivElement | null>(null);
  let menuEl = $state<HTMLDivElement | null>(null);
  let pos = $state<{ left: number; top: number; width: number; maxHeight: number } | null>(null);
  const selected = $derived(options.find(o => o.value === value) ?? null);

  async function reposition() {
    if (!open || !wrapEl) return;
    await tick();
    const rect = wrapEl.getBoundingClientRect();
    const pad = 10;
    const menuH = Math.min(260, menuEl?.scrollHeight || 220);
    const spaceBelow = window.innerHeight - rect.bottom - pad;
    const spaceAbove = rect.top - pad;
    let top = rect.bottom + 5;
    let maxHeight = Math.min(260, Math.max(120, spaceBelow));
    if (spaceBelow < Math.min(menuH, 180) && spaceAbove > spaceBelow) {
      maxHeight = Math.min(260, Math.max(120, spaceAbove));
      top = Math.max(pad, rect.top - Math.min(menuH, maxHeight) - 5);
    }
    const width = Math.max(180, rect.width);
    const left = Math.max(pad, Math.min(window.innerWidth - width - pad, rect.left));
    pos = { left, top, width, maxHeight };
  }

  $effect(() => {
    if (open) void reposition();
    else pos = null;
  });

  function choose(val: string) {
    value = val;
    open = false;
    onChange?.(val);
  }

  function onWindowPointerDown(e: PointerEvent) {
    if (!open) return;
    const target = e.target as Node;
    if (wrapEl?.contains(target) || menuEl?.contains(target)) return;
    open = false;
  }

  function onWindowKey(e: KeyboardEvent) {
    if (open && e.key === 'Escape') open = false;
  }
</script>

<svelte:window onpointerdown={onWindowPointerDown} onkeydown={onWindowKey} onresize={reposition} onscroll={reposition} />

<div class="n-select-wrap {className}" bind:this={wrapEl}>
  <button
    type="button"
    class="n-select-trigger"
    data-size={size}
    {disabled}
    aria-haspopup="listbox"
    aria-expanded={open}
    onclick={() => (open = !open)}
  >
    <span class="n-select-val">
      {#if selected}
        {#if selected.color}
          <span class="n-dot" style="background: {selected.color};"></span>
        {/if}
        <span>{selected.label}</span>
      {:else}
        <span class="n-select-placeholder">{placeholder}</span>
      {/if}
    </span>
    <svg class="n-select-caret" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  </button>

  {#if open}
    <div
      use:portal
      bind:this={menuEl}
      class="n-menu"
      role="listbox"
      style="position: fixed; z-index: 9000; left: {pos?.left ?? -9999}px; top: {pos?.top ?? -9999}px; width: {pos?.width ?? 200}px; max-height: {pos?.maxHeight ?? 240}px; overflow-y: auto; opacity: {pos ? 1 : 0};"
    >
      {#each options as opt (opt.value)}
        <button
          type="button"
          class="n-menu-item"
          role="option"
          aria-selected={opt.value === value}
          data-selected={opt.value === value || undefined}
          onclick={() => choose(opt.value)}
        >
          <span class="n-select-val">
            {#if opt.color}
              <span class="n-dot" style="background: {opt.color};"></span>
            {/if}
            <span>{opt.label}</span>
          </span>
          {#if opt.sublabel}
            <span class="n-menu-sub">{opt.sublabel}</span>
          {/if}
        </button>
      {/each}
    </div>
  {/if}
</div>
