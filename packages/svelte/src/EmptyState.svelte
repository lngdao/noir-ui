<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    title,
    description = '',
    action = undefined,
    class: className = ''
  }: {
    title: string;
    description?: string;
    action?: Snippet;
    class?: string;
  } = $props();
</script>

<div class="n-empty {className}">
  <h3 class="n-empty-title">{title}</h3>
  {#if description}
    <p class="n-empty-desc">{description}</p>
  {/if}
  {#if action}
    <div style="margin-top: 6px;">{@render action()}</div>
  {/if}
</div>
