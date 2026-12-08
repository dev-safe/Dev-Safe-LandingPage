<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    heading,
    id,
    surface = false,
    children
  }: { heading: string; id?: string; surface?: boolean; children: Snippet } = $props();
</script>

<section {id} class="py-14 sm:py-20 {surface ? 'bg-ds-surface border-y border-ds-border' : 'bg-ds-bg'}">
  <div class="max-w-6xl mx-auto px-6">
    <h2 class="font-heading text-[1.6rem] sm:text-3xl font-semibold tracking-tight text-ds-fg mb-8 sm:mb-10">
      {heading}
    </h2>
    {@render children()}
  </div>
</section>
