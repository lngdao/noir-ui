<script module lang="ts">
  export type CommandItem = {
    id: string;
    label: string;
    group?: string;
    shortcut?: string;
    keywords?: string;
    onSelect: () => void;
  };
</script>

<script lang="ts">
  import HighlightText from './HighlightText.svelte';
  import Kbd from './Kbd.svelte';

  let {
    open = $bindable(false),
    items,
    placeholder = 'Type a command or search…',
    emptyText = 'No matching commands.'
  }: {
    open?: boolean;
    items: CommandItem[];
    placeholder?: string;
    emptyText?: string;
  } = $props();

  let query = $state('');
  let activeIdx = $state(0);

  const filtered = $derived.by(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      it => `${it.label} ${it.group ?? ''} ${it.keywords ?? ''}`.toLowerCase().includes(q)
    );
  });

  const grouped = $derived.by(() => {
    const map = new Map<string, CommandItem[]>();
    for (const it of filtered) {
      const g = it.group ?? 'Actions';
      const arr = map.get(g) ?? [];
      arr.push(it);
      map.set(g, arr);
    }
    return Array.from(map.entries());
  });

  $effect(() => {
    if (open) {
      query = '';
      activeIdx = 0;
    }
  });

  $effect(() => {
    if (activeIdx >= filtered.length) activeIdx = Math.max(0, filtered.length - 1);
  });

  function run(item: CommandItem) {
    open = false;
    item.onSelect();
  }

  function onKey(e: KeyboardEvent) {
    if (!open) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      open = false;
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length) activeIdx = (activeIdx + 1) % filtered.length;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length) activeIdx = (activeIdx - 1 + filtered.length) % filtered.length;
    } else if (e.key === 'Enter' && filtered[activeIdx]) {
      e.preventDefault();
      run(filtered[activeIdx]);
    }
  }
</script>

<svelte:window onkeydown={onKey} />

{#if open}
  <div
    class="n-dialog-backdrop"
    role="presentation"
    onclick={(e) => { if (e.target === e.currentTarget) open = false; }}
  >
    <div class="n-cmd" role="dialog" aria-modal="true" aria-label="Command palette">
      <div class="n-cmd-head">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--noir-text-muted); flex-shrink: 0;">
          <circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <!-- svelte-ignore a11y_autofocus -->
        <input class="n-cmd-input" bind:value={query} {placeholder} autofocus />
        <kbd class="n-kbd">ESC</kbd>
      </div>

      <div class="n-cmd-list">
        {#if filtered.length === 0}
          <div class="n-cmd-empty">{emptyText}</div>
        {:else}
          {#each grouped as [groupName, list]}
            <div class="n-cmd-group">{groupName}</div>
            {#each list as item (item.id)}
              {@const flatIdx = filtered.indexOf(item)}
              <button
                type="button"
                class="n-menu-item"
                data-highlighted={flatIdx === activeIdx || undefined}
                onmouseenter={() => (activeIdx = flatIdx)}
                onclick={() => run(item)}
              >
                <span><HighlightText text={item.label} keywords={query} tone="accent" /></span>
                {#if item.shortcut}
                  <Kbd keys={item.shortcut} />
                {/if}
              </button>
            {/each}
          {/each}
        {/if}
      </div>
    </div>
  </div>
{/if}
