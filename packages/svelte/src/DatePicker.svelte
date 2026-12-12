<script lang="ts">
  let {
    value = $bindable<string>(''),
    placeholder = 'Pick a date',
    onChange = undefined,
    class: className = ''
  }: {
    value?: string; // YYYY-MM-DD
    placeholder?: string;
    onChange?: (iso: string) => void;
    class?: string;
  } = $props();

  let open = $state(false);
  let wrapEl = $state<HTMLDivElement | null>(null);

  const now = new Date();
  const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

  function parseIso(iso: string) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
    if (!m) return null;
    return { y: Number(m[1]), m: Number(m[2]) - 1, d: Number(m[3]) };
  }

  let viewYear = $state(now.getFullYear());
  let viewMonth = $state(now.getMonth());

  $effect(() => {
    const parsed = parseIso(value);
    if (parsed) {
      viewYear = parsed.y;
      viewMonth = parsed.m;
    }
  });

  const monthLabel = $derived(
    new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(new Date(viewYear, viewMonth, 1))
  );

  const displayLabel = $derived.by(() => {
    const p = parseIso(value);
    if (!p) return '';
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(
      new Date(p.y, p.m, p.d)
    );
  });

  const cells = $derived.by(() => {
    const firstDow = new Date(viewYear, viewMonth, 1).getDay();
    const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
    const list: Array<{ day: number | null; iso?: string }> = [];
    for (let i = 0; i < firstDow; i++) list.push({ day: null });
    for (let d = 1; d <= totalDays; d++) {
      const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      list.push({ day: d, iso });
    }
    return list;
  });

  function shiftMonth(delta: number) {
    const dt = new Date(viewYear, viewMonth + delta, 1);
    viewYear = dt.getFullYear();
    viewMonth = dt.getMonth();
  }

  function pick(iso: string) {
    value = iso;
    open = false;
    onChange?.(iso);
  }

  function onWindowClick(e: MouseEvent) {
    if (open && wrapEl && !wrapEl.contains(e.target as Node)) open = false;
  }

  function onWindowKey(e: KeyboardEvent) {
    if (open && e.key === 'Escape') open = false;
  }
</script>

<svelte:window onclick={onWindowClick} onkeydown={onWindowKey} />

<div class="n-datepicker-wrap {className}" bind:this={wrapEl}>
  <button
    type="button"
    class="n-datepicker-trigger"
    aria-haspopup="dialog"
    aria-expanded={open}
    onclick={() => (open = !open)}
  >
    <span style="display: inline-flex; align-items: center; gap: 8px;">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="color: var(--noir-text-muted);">
        <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
      </svg>
      <span class:n-select-placeholder={!displayLabel}>{displayLabel || placeholder}</span>
    </span>
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--noir-text-muted);">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  </button>

  {#if open}
    <div class="n-calendar" role="dialog" aria-label="Choose date">
      <div class="n-cal-head">
        <button type="button" class="n-btn" data-variant="ghost" data-size="xs" data-icon="true" aria-label="Previous month" onclick={() => shiftMonth(-1)}>‹</button>
        <span class="n-cal-month">{monthLabel}</span>
        <button type="button" class="n-btn" data-variant="ghost" data-size="xs" data-icon="true" aria-label="Next month" onclick={() => shiftMonth(1)}>›</button>
      </div>

      <div class="n-cal-grid">
        {#each ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] as dow}
          <span class="n-cal-dow">{dow}</span>
        {/each}
        {#each cells as c}
          {#if c.day === null}
            <span></span>
          {:else}
            <button
              type="button"
              class="n-cal-day"
              data-today={c.iso === todayIso || undefined}
              data-selected={c.iso === value || undefined}
              onclick={() => pick(c.iso!)}
            >
              {c.day}
            </button>
          {/if}
        {/each}
      </div>

      <div class="n-cal-foot">
        <button type="button" class="n-btn" data-variant="ghost" data-size="xs" onclick={() => pick(todayIso)}>Today</button>
        <button type="button" class="n-btn" data-variant="ghost" data-size="xs" onclick={() => pick('')}>Clear</button>
      </div>
    </div>
  {/if}
</div>
