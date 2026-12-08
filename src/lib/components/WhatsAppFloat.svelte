<script lang="ts">
  import { t } from '$lib/data/content';
  import { whatsappUrl } from '$lib/config/site';
  import BrandIcon from './BrandIcon.svelte';

  const c = $derived(t());
</script>

<a
  href={whatsappUrl(c.whatsapp.message)}
  target="_blank"
  rel="noopener noreferrer"
  aria-label={c.whatsapp.ariaLabel}
  class="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center gap-2 h-12 w-12 sm:w-auto sm:px-4 rounded-full bg-ds-whatsapp hover:bg-ds-whatsapp-hover text-white text-sm font-semibold shadow-lg ring-1 ring-white/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ds-accent"
>
  <BrandIcon name="whatsapp" class="w-5 h-5 shrink-0" />
  <span class="hidden sm:inline">{c.whatsapp.short}</span>
</a>
