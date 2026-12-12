<script module lang="ts">
  export type SelectOption = {
    value: string;
    label: string;
    sublabel?: string;
    color?: string;
  };
</script>

<script lang="ts">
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
  const selected = $derived(options.find(o => o.value === value) ?? null);

  function choose(val: string) {
    value = val;
    open = false;
    onChange?.(val);
  }

  function onWindowClick(e: MouseEvent) {
    if (open && wrapEl && !wrapEl.contains(e.target as Node)) open = false;
  }

  function onWindowKey(e: KeyboardEvent) {
    if (open && e.key === 'Escape') open = false;
  }
</script>

<svelte:window onclick={onWindowClick} onkeydown={onWindowKey} />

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
    <div class="n-menu" role="listbox" style="top: calc(100% + 5px); left: 0; right: 0; max-height: 240px; overflow-y: auto;">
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
