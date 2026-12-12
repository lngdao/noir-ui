<script lang="ts">
  let {
    text,
    keywords,
    caseSensitive = false,
    tone = 'accent',
    highlightClass = '',
    highlightStyle = '',
    class: className = ''
  }: {
    text: string;
    keywords: string | string[];
    caseSensitive?: boolean;
    tone?: 'accent' | 'info' | 'danger' | 'warn' | 'mark';
    highlightClass?: string;
    highlightStyle?: string;
    class?: string;
  } = $props();

  function escapeRegExp(s: string) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  const parts = $derived.by(() => {
    const rawList = Array.isArray(keywords) ? keywords : [keywords];
    const clean = rawList
      .map(k => k.trim())
      .filter(Boolean)
      .sort((a, b) => b.length - a.length);
    if (!text || clean.length === 0) return [{ text, match: false }];

    const re = new RegExp(`(${clean.map(escapeRegExp).join('|')})`, caseSensitive ? 'g' : 'gi');
    const out: Array<{ text: string; match: boolean }> = [];
    let lastIndex = 0;
    for (const m of text.matchAll(re)) {
      const idx = m.index ?? 0;
      if (idx > lastIndex) out.push({ text: text.slice(lastIndex, idx), match: false });
      out.push({ text: m[0], match: true });
      lastIndex = idx + m[0].length;
    }
    if (lastIndex < text.length) out.push({ text: text.slice(lastIndex), match: false });
    return out;
  });
</script>

<span class={className}>
  {#each parts as part}
    {#if part.match}
      <mark class="n-hl {highlightClass}" data-tone={tone} style={highlightStyle || undefined}>{part.text}</mark>
    {:else}
      {part.text}
    {/if}
  {/each}
</span>
