<script lang="ts">
  let {
    checked = $bindable(false),
    indeterminate = false,
    label = '',
    description = '',
    disabled = false,
    onChange = undefined,
    class: className = ''
  }: {
    checked?: boolean;
    indeterminate?: boolean;
    label?: string;
    description?: string;
    disabled?: boolean;
    onChange?: (next: boolean) => void;
    class?: string;
  } = $props();

  function toggle() {
    if (disabled) return;
    checked = !checked;
    onChange?.(checked);
  }
</script>

<span class="n-check-row {className}" data-disabled={disabled || undefined}>
  <button
    type="button"
    role="checkbox"
    class="n-checkbox"
    aria-checked={indeterminate ? 'mixed' : checked}
    aria-label={label || 'Checkbox'}
    {disabled}
    onclick={toggle}
  >
    <svg class="n-checkbox-svg" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      {#if indeterminate}
        <path class="n-checkbox-path" d="M3 7H11" />
      {:else}
        <path class="n-checkbox-path" d="M2.5 7.4L5.6 10.5L11.5 3.6" />
      {/if}
    </svg>
  </button>
  {#if label || description}
    <span class="n-check-copy" onclick={toggle} role="none">
      {#if label}<span class="n-check-label">{label}</span>{/if}
      {#if description}<span class="n-check-desc">{description}</span>{/if}
    </span>
  {/if}
</span>
