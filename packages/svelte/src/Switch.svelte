<script lang="ts">
  let {
    checked = $bindable(false),
    label = '',
    disabled = false,
    onChange = undefined,
    class: className = ''
  }: {
    checked?: boolean;
    label?: string;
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

<span class="n-switch-row {className}">
  <button
    type="button"
    role="switch"
    class="n-switch"
    aria-checked={checked}
    aria-label={label || 'Toggle'}
    {disabled}
    onclick={toggle}
  >
    <span class="n-switch-thumb"></span>
  </button>
  {#if label}
    <span onclick={toggle} role="none">{label}</span>
  {/if}
</span>
