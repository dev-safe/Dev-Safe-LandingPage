<script lang="ts">
  import type { Component } from 'svelte';
  import { t } from '$lib/data/content';
  import { localizePath } from '$lib/config/site';

  const c = $derived(t());
  const services = $derived(c.services);
</script>

<section id="services" class="py-16 sm:py-24 bg-ds-surface border-t border-ds-border">
  <div class="max-w-6xl mx-auto px-6 w-full">
    <div class="max-w-2xl mb-10 sm:mb-12">
      <h2 class="font-heading text-[1.75rem] sm:text-4xl font-semibold tracking-tight text-ds-fg">
        {services.heading}
      </h2>
      <p class="mt-3 font-body text-ds-fg-muted text-sm sm:text-base leading-relaxed">
        {services.subtitle}
      </p>
    </div>

    <!-- Two equal agency lanes anchored in Rust Blue (Cybersecurity) and Rust Orange (Software) -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {#each services.items as item (item.slug)}
        {@const Icon = item.icon as Component<{ class?: string }>}
        {@const isSecurity = item.slug === 'cybersecurity'}
        <article class="rounded-lg border border-ds-border bg-ds-bg p-6 sm:p-8 flex flex-col">
          <div class="flex items-center gap-3 mb-4">
            <span class="w-10 h-10 rounded-md bg-ds-surface border border-ds-border flex items-center justify-center shrink-0">
              <Icon class="w-5 h-5 {isSecurity ? 'text-ds-accent-2' : 'text-ds-accent'}" />
            </span>
            <h3 class="font-heading text-xl sm:text-2xl font-semibold text-ds-fg">
              {item.title}
            </h3>
          </div>

          <p class="font-body text-sm sm:text-[15px] text-ds-fg-muted leading-relaxed mb-6">
            {item.description}
          </p>

          <ul class="space-y-2.5 mb-6">
            {#each item.points as point (point)}
              <li class="flex items-start gap-2.5 text-sm text-ds-fg">
                <span class="mt-2 w-1.5 h-1.5 rounded-full {isSecurity ? 'bg-ds-accent-2' : 'bg-ds-accent'} shrink-0" aria-hidden="true"></span>
                <span>{point}</span>
              </li>
            {/each}
          </ul>

          <div class="mt-auto pt-5 border-t border-ds-border flex flex-col items-start gap-4">
            <ul class="flex flex-wrap gap-1.5">
              {#each item.tags as tag (tag)}
                <li class="px-2 py-0.5 rounded bg-ds-surface border border-ds-border text-[11px] font-mono text-ds-fg-muted">
                  {tag}
                </li>
              {/each}
            </ul>

            <a
              href={localizePath(`/services/${item.slug}`, c.meta.lang)}
              class="inline-flex items-center gap-1.5 text-sm font-semibold {isSecurity ? 'text-ds-accent-2' : 'text-ds-accent'} hover:underline underline-offset-4 whitespace-nowrap"
            >
              {c.details.ui.learnMore}<span class="sr-only">: {item.title}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </article>
      {/each}
    </div>
  </div>
</section>
