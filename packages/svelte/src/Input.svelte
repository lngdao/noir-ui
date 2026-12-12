<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';

  let {
    value = $bindable(''),
    label = '',
    hint = '',
    error = '',
    size = 'md',
    mono = false,
    id = '',
    class: className = '',
    ...rest
  }: Omit<HTMLInputAttributes, 'size'> & {
    value?: string | number;
    label?: string;
    hint?: string;
    error?: string;
    size?: 'sm' | 'md' | 'lg';
    mono?: boolean;
  } = $props();
</script>

<div class="n-field {className}">
  {#if label}
    <label class="n-label" for={id || undefined}>{label}</label>
  {/if}
  <input
    {id}
    class="n-input"
    bind:value
    data-size={size}
    data-mono={mono || undefined}
    data-invalid={Boolean(error) || undefined}
    aria-invalid={Boolean(error) || undefined}
    {...rest}
  />
  {#if error}
    <span class="n-field-error">{error}</span>
  {:else if hint}
    <span class="n-hint">{hint}</span>
  {/if}
</div>
