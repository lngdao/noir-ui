<script lang="ts">
  let {
    page = $bindable(1),
    totalPages,
    siblingCount = 1,
    onChange = undefined,
    class: className = ''
  }: {
    page?: number;
    totalPages: number;
    siblingCount?: number;
    onChange?: (nextPage: number) => void;
    class?: string;
  } = $props();

  const items = $derived.by(() => {
    const total = Math.max(1, Math.floor(totalPages));
    const cur = Math.min(total, Math.max(1, Math.floor(page)));
    const out: Array<number | 'ellipsis'> = [];
    const left = Math.max(2, cur - siblingCount);
    const right = Math.min(total - 1, cur + siblingCount);

    out.push(1);
    if (left > 2) out.push('ellipsis');
    for (let i = left; i <= right; i++) out.push(i);
    if (right < total - 1) out.push('ellipsis');
    if (total > 1) out.push(total);
    return out;
  });

  function go(next: number) {
    const clamped = Math.min(Math.max(1, totalPages), Math.max(1, next));
    if (clamped === page) return;
    page = clamped;
    onChange?.(clamped);
  }
</script>

<nav class="n-pagination {className}" aria-label="Pagination">
  <button type="button" class="n-page-btn" disabled={page <= 1} aria-label="Previous page" onclick={() => go(page - 1)}>
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6" /></svg>
  </button>

  {#each items as item}
    {#if item === 'ellipsis'}
      <span class="n-page-ellipsis" aria-hidden="true">…</span>
    {:else}
      <button
        type="button"
        class="n-page-btn"
        aria-current={item === page ? 'page' : undefined}
        onclick={() => go(item)}
      >
        {item}
      </button>
    {/if}
  {/each}

  <button type="button" class="n-page-btn" disabled={page >= totalPages} aria-label="Next page" onclick={() => go(page + 1)}>
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6" /></svg>
  </button>
</nav>
