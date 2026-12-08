<script lang="ts">
  import type { Screenshot } from '$lib/data/content';

  // priority: the screenshot is the largest thing above the fold, so load it eagerly.
  let { screenshot, priority = false }: { screenshot: Screenshot; priority?: boolean } = $props();
  const isLandscape = $derived(screenshot.width > screenshot.height);
</script>

<figure class="w-full flex flex-col items-center">
  {#if isLandscape}
    <div class="relative w-full max-w-[460px] rounded-xl border border-ds-border bg-ds-elevated shadow-[0_16px_48px_rgba(0,0,0,0.35)] overflow-hidden transition-transform duration-500 group-hover:-translate-y-1">
      <div class="px-3 py-2 border-b border-ds-border flex items-center gap-1.5" aria-hidden="true">
        <span class="w-2 h-2 rounded-full bg-ds-fg-subtle/40"></span>
        <span class="w-2 h-2 rounded-full bg-ds-fg-subtle/40"></span>
        <span class="w-2 h-2 rounded-full bg-ds-fg-subtle/40"></span>
      </div>
      <img
        src={screenshot.src}
        alt={screenshot.alt}
        width={screenshot.width}
        height={screenshot.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchpriority={priority ? 'high' : 'auto'}
        decoding="async"
        class="block w-full h-auto"
      />
    </div>
  {:else}
    <div class="relative w-[260px] rounded-[2.25rem] border-[7px] border-ds-elevated bg-ds-elevated shadow-[0_16px_48px_rgba(0,0,0,0.35)] overflow-hidden ring-1 ring-ds-border transition-transform duration-500 group-hover:-translate-y-1">
      <img
        src={screenshot.src}
        alt={screenshot.alt}
        width={screenshot.width}
        height={screenshot.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchpriority={priority ? 'high' : 'auto'}
        decoding="async"
        class="block w-full h-auto rounded-[1.75rem]"
      />
    </div>
  {/if}
  <figcaption class="mt-4 text-center text-[11px] font-mono uppercase tracking-wider text-ds-fg-subtle">
    {screenshot.caption}
  </figcaption>
</figure>
