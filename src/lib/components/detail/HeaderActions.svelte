<script lang="ts">
  import { t } from '$lib/data/content';
  import { whatsappUrl } from '$lib/config/site';
  import BrandIcon from '../BrandIcon.svelte';

  const c = $derived(t());
</script>

<div class="flex flex-col sm:flex-row gap-3 w-full max-w-xs sm:max-w-none sm:w-auto">
  <a
    href={whatsappUrl(c.whatsapp.message)}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={c.whatsapp.ariaLabel}
    class="flex items-center justify-center gap-2 bg-ds-whatsapp hover:bg-ds-whatsapp-hover text-white px-6 py-3 text-[15px] rounded-md font-semibold transition-colors"
  >
    <BrandIcon name="whatsapp" class="w-4 h-4 shrink-0" />
    <span>{c.whatsapp.label}</span>
  </a>
  <a
    href="#contact"
    class="flex items-center justify-center border border-ds-border bg-ds-surface text-ds-fg hover:border-ds-accent/60 hover:text-ds-accent px-6 py-3 text-[15px] rounded-md font-medium transition-colors"
  >
    {c.details.ui.bookConsultation}
  </a>
</div>
