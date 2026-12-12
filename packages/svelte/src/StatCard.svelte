<script lang="ts">
  let {
    label,
    value,
    delta = '',
    tone = 'neutral',
    class: className = ''
  }: {
    label: string;
    value: string | number;
    delta?: string;
    tone?: 'neutral' | 'success' | 'danger' | 'accent';
    class?: string;
  } = $props();
</script>

<div class="n-card n-stat {className}">
  <span class="n-stat-label">{label}</span>
  <span class="n-stat-value" data-tone={tone}>{value}</span>
  {#if delta}
    <span class="n-stat-delta">{delta}</span>
  {/if}
</div>
