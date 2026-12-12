<script module lang="ts">
  export type BreadcrumbItem = {
    label: string;
    href?: string;
    onClick?: () => void;
  };
</script>

<script lang="ts">
  let {
    items,
    separator = '/',
    class: className = ''
  }: {
    items: BreadcrumbItem[];
    separator?: '/' | '›';
    class?: string;
  } = $props();
</script>

<nav aria-label="Breadcrumb" class={className}>
  <ol class="n-breadcrumb">
    {#each items as item, idx}
      {@const isLast = idx === items.length - 1}
      <li class="n-crumb-item">
        {#if idx > 0}
          <span class="n-crumb-sep" aria-hidden="true">{separator}</span>
        {/if}
        {#if isLast}
          <span class="n-crumb-current" aria-current="page">{item.label}</span>
        {:else if item.href}
          <a class="n-crumb-link" href={item.href}>{item.label}</a>
        {:else}
          <button type="button" class="n-crumb-link" onclick={item.onClick}>{item.label}</button>
        {/if}
      </li>
    {/each}
  </ol>
</nav>
