<script lang="ts">
  let {
    width = '100%',
    height = '14px',
    class: className = ''
  }: {
    width?: string;
    height?: string;
    class?: string;
  } = $props();
</script>

<span class="n-skeleton {className}" style="width: {width}; height: {height};" aria-hidden="true"></span>
