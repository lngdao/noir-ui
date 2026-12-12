<script lang="ts">
  let {
    tags = $bindable<string[]>([]),
    placeholder = 'Add a label…',
    label = '',
    onChange = undefined,
    class: className = ''
  }: {
    tags?: string[];
    placeholder?: string;
    label?: string;
    onChange?: (next: string[]) => void;
    class?: string;
  } = $props();

  let draft = $state('');
  let inputEl = $state<HTMLInputElement | null>(null);

  function addTag(raw: string) {
    const clean = raw.trim();
    if (!clean || tags.includes(clean)) {
      draft = '';
      return;
    }
    tags = [...tags, clean];
    draft = '';
    onChange?.(tags);
  }

  function removeTag(tag: string) {
    tags = tags.filter(t => t !== tag);
    onChange?.(tags);
  }

  function onKey(e: KeyboardEvent) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(draft);
    } else if (e.key === 'Backspace' && draft === '' && tags.length > 0) {
      removeTag(tags[tags.length - 1]);
    }
  }
</script>

<div class="n-field {className}">
  {#if label}<span class="n-label">{label}</span>{/if}
  <div class="n-tag-input" role="none" onclick={() => inputEl?.focus()}>
    {#each tags as tag (tag)}
      <span class="n-tag">
        <span>{tag}</span>
        <button
          type="button"
          class="n-tag-rm"
          aria-label="Remove {tag}"
          onclick={(e) => {
            e.stopPropagation();
            removeTag(tag);
          }}
        >
          ×
        </button>
      </span>
    {/each}
    <input
      bind:this={inputEl}
      class="n-tag-entry"
      bind:value={draft}
      {placeholder}
      onkeydown={onKey}
    />
  </div>
</div>
