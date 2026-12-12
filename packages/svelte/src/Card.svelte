<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    title = '',
    subtitle = '',
    interactive = false,
    inset = false,
    class: className = '',
    headerAction,
    children
  }: {
    title?: string;
    subtitle?: string;
    interactive?: boolean;
    inset?: boolean;
    class?: string;
    headerAction?: Snippet;
    children?: Snippet;
  } = $props();
</script>

<section
  class="n-card {className}"
  data-interactive={interactive || undefined}
  data-inset={inset || undefined}
>
  {#if title || subtitle || headerAction}
    <header class="n-card-head">
      <div>
        {#if title}<h3 class="n-card-title">{title}</h3>{/if}
        {#if subtitle}<p class="n-card-sub">{subtitle}</p>{/if}
      </div>
      {#if headerAction}
        <div>{@render headerAction()}</div>
      {/if}
    </header>
  {/if}
  {@render children?.()}
</section>
