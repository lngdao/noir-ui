<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLButtonAttributes } from 'svelte/elements';

  let {
    variant = 'secondary',
    size = 'md',
    icon = false,
    block = false,
    loading = false,
    disabled = false,
    type = 'button',
    class: className = '',
    children,
    ...rest
  }: HTMLButtonAttributes & {
    variant?: 'primary' | 'secondary' | 'soft' | 'ghost' | 'danger';
    size?: 'xs' | 'sm' | 'md' | 'lg';
    icon?: boolean;
    block?: boolean;
    loading?: boolean;
    children?: Snippet;
  } = $props();
</script>

<button
  {type}
  class="n-btn {className}"
  disabled={disabled || loading}
  data-variant={variant}
  data-size={size}
  data-icon={icon || undefined}
  data-block={block || undefined}
  data-loading={loading || undefined}
  aria-busy={loading || undefined}
  {...rest}
>
  {#if loading}
    <span class="n-spinner" aria-hidden="true"></span>
  {/if}
  {@render children?.()}
</button>
