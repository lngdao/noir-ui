<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    text,
    children,
    class: className = ''
  }: {
    text: string;
    children?: Snippet;
    class?: string;
  } = $props();
</script>

<span class="n-tooltip-wrap {className}">
  {@render children?.()}
  <span class="n-tooltip" role="tooltip">{text}</span>
</span>
