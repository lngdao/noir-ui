<script lang="ts">
  import type { HTMLTextareaAttributes } from 'svelte/elements';

  let {
    value = $bindable(''),
    label = '',
    hint = '',
    error = '',
    id = '',
    class: className = '',
    ...rest
  }: HTMLTextareaAttributes & {
    value?: string;
    label?: string;
    hint?: string;
    error?: string;
  } = $props();
</script>

<div class="n-field {className}">
  {#if label}
    <label class="n-label" for={id || undefined}>{label}</label>
  {/if}
  <textarea
    {id}
    class="n-textarea"
    bind:value
    data-invalid={Boolean(error) || undefined}
    aria-invalid={Boolean(error) || undefined}
    {...rest}
  ></textarea>
  {#if error}
    <span class="n-field-error">{error}</span>
  {:else if hint}
    <span class="n-hint">{hint}</span>
  {/if}
</div>
