<script lang="ts">
  import type { Component } from 'svelte';
  import { t } from '$lib/data/content';
  import { localizePath, whatsappUrl } from '$lib/config/site';
  import BrandIcon from './BrandIcon.svelte';
  import GearWatermark from './GearWatermark.svelte';
  import ferris from '$lib/assets/ferris.svg';
  import rustGearWhite from '$lib/assets/rust-gear-white.png';
  import rustGearBlack from '$lib/assets/rust-gear-black.png';

  const c = $derived(t());
  const hero = $derived(c.hero);
</script>

<section class="relative overflow-hidden ds-grain bg-ds-bg pt-28 sm:pt-36">
  <GearWatermark class="pointer-events-none select-none absolute -right-28 -top-10 sm:-right-24 sm:-top-8 w-[340px] sm:w-[460px] lg:w-[540px] text-ds-fg opacity-[0.045]" />

  <div class="relative z-10 max-w-6xl mx-auto px-6 pb-12 sm:pb-16">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      <!-- Left: clear two-lane positioning -->
      <div class="lg:col-span-7 flex flex-col items-start text-left">
        <p class="inline-flex items-center gap-2.5 text-xs font-mono text-ds-fg-muted mb-5">
          <span class="cm-flag" aria-hidden="true"></span>
          <span>{hero.badge}</span>
          <img src={rustGearWhite} alt={hero.gearAlt} width="20" height="20" class="gear-dark w-5 h-5" />
          <img src={rustGearBlack} alt={hero.gearAlt} width="20" height="20" class="gear-light w-5 h-5" />
        </p>

        <h1 class="font-heading font-semibold text-[2.15rem] sm:text-5xl lg:text-[3.35rem] leading-[1.08] tracking-[-0.025em] text-ds-fg max-w-[17ch]">
          {hero.headline}
        </h1>

        <p class="mt-5 text-[15px] sm:text-lg text-ds-fg-muted max-w-[54ch] leading-relaxed">
          {hero.subheadline}
        </p>

        <div class="mt-8 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <a
            href={whatsappUrl(c.whatsapp.message)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={c.whatsapp.ariaLabel}
            class="inline-flex items-center justify-center gap-2 bg-ds-primary text-ds-on-primary px-6 py-3 text-[15px] rounded-md font-semibold hover:bg-ds-primary-hover transition-colors"
          >
            <BrandIcon name="whatsapp" class="w-4 h-4 shrink-0" />
            <span>{c.whatsapp.label}</span>
          </a>
          <a
            href={hero.cta.secondary.href}
            class="inline-flex items-center justify-center border border-ds-border bg-ds-surface text-ds-fg hover:border-ds-accent/60 hover:text-ds-accent px-6 py-3 text-[15px] rounded-md font-medium transition-colors"
          >
            {hero.cta.secondary.text}
          </a>
        </div>

        <p class="mt-3.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-ds-fg-muted">
          <span class="w-1.5 h-1.5 rounded-full bg-ds-whatsapp-icon inline-block" aria-hidden="true"></span>
          <span>{c.footer.contact.whatsapp.text}</span>
          <span aria-hidden="true">·</span>
          <a
            href="#contact"
            class="underline underline-offset-4 decoration-ds-border hover:text-ds-accent hover:decoration-ds-accent transition-colors"
          >
            {c.whatsapp.helper} →
          </a>
        </p>
      </div>

      <!-- Right: Ferris + direct links to the two lanes -->
      <div class="lg:col-span-5 flex flex-col items-center lg:items-end gap-5">
        <div class="w-full max-w-[360px] rounded-lg border border-ds-border bg-ds-surface p-6 flex flex-col items-center">
          <img
            src={ferris}
            alt={hero.ferrisAlt}
            width="240"
            height="160"
            class="w-[210px] sm:w-[240px] h-auto"
          />

          <div class="w-full mt-5 pt-4 border-t border-ds-border divide-y divide-ds-border">
            {#each c.services.items as lane (lane.slug)}
              {@const Icon = lane.icon as Component<{ class?: string }>}
              <a
                href={localizePath(`/services/${lane.slug}`, c.meta.lang)}
                class="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0 text-sm font-medium text-ds-fg hover:text-ds-accent transition-colors group"
              >
                <span class="flex items-center gap-2.5">
                  <Icon class="w-4 h-4 text-ds-accent shrink-0" />
                  <span>{lane.title}</span>
                </span>
                <span aria-hidden="true" class="text-ds-fg-subtle group-hover:text-ds-accent transition-colors">→</span>
              </a>
            {/each}
          </div>
        </div>
      </div>
    </div>

    <!-- Single-row factual proof bar -->
    <ul class="mt-12 pt-6 border-t border-ds-border grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {#each hero.proof as item (item)}
        <li class="font-mono text-xs text-ds-fg-muted">{item}</li>
      {/each}
    </ul>
  </div>
</section>

<style>
  .gear-light { display: none; }
  :global(.light) .gear-dark { display: none; }
  :global(.light) .gear-light { display: inline-block; }
</style>
