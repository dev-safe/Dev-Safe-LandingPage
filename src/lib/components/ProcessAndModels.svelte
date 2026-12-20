<script lang="ts">
  import { t, type EngagementModel } from '$lib/data/content';
  import { whatsappUrl } from '$lib/config/site';
  import BrandIcon from './BrandIcon.svelte';

  const c = $derived(t());
  const process = $derived(c.process);

  const topAccent: Record<EngagementModel['id'], string> = {
    security: 'border-t-2 border-t-ds-accent-2',
    software: 'border-t-2 border-t-ds-accent',
    care: 'border-t-2 border-t-ds-whatsapp'
  };

  const badgeColor: Record<EngagementModel['id'], string> = {
    security: 'text-ds-accent-2',
    software: 'text-ds-accent',
    care: 'text-ds-whatsapp-icon'
  };

  const bulletColor: Record<EngagementModel['id'], string> = {
    security: 'bg-ds-accent-2',
    software: 'bg-ds-accent',
    care: 'bg-ds-whatsapp-icon'
  };
</script>

<section id="process" class="py-16 sm:py-24 bg-ds-bg border-t border-ds-border">
  <div class="max-w-6xl mx-auto px-6 w-full">
    <div class="max-w-2xl mb-10 sm:mb-12">
      <h2 class="font-heading text-[1.75rem] sm:text-4xl font-semibold tracking-tight text-ds-fg">
        {process.heading}
      </h2>
      <p class="mt-3 font-body text-ds-fg-muted text-sm sm:text-base leading-relaxed">
        {process.subtitle}
      </p>
    </div>

    <!-- 4-step pipeline; orange-bordered cards mark release/commitment gates -->
    <ol class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {#each process.steps as step (step.number)}
        <li
          class="rounded-lg border bg-ds-surface p-5 flex flex-col gap-2 {step.isGate
            ? 'border-ds-accent/45'
            : 'border-ds-border'}"
        >
          <span class="font-mono text-xs font-semibold text-ds-accent">{step.number}</span>
          <h3 class="font-body text-base font-bold text-ds-fg leading-snug">{step.title}</h3>
          <p class="font-body text-sm text-ds-fg-muted leading-relaxed">{step.text}</p>
        </li>
      {/each}
    </ol>

    <!-- 3 engagement models -->
    <div class="mt-12 sm:mt-16">
      <p class="font-mono text-xs uppercase tracking-wider text-ds-fg-subtle mb-5">
        {process.modelsHeading}
      </p>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {#each process.models as model (model.id)}
          <article
            class="rounded-lg border border-ds-border bg-ds-surface p-6 flex flex-col {topAccent[
              model.id
            ]}"
          >
            <p class="font-mono text-xs {badgeColor[model.id]} mb-2">{model.badge}</p>
            <h3 class="font-heading text-xl font-semibold text-ds-fg leading-snug">
              {model.title}
            </h3>
            <p class="font-mono text-xs text-ds-fg-subtle mt-1.5">{model.timeline}</p>

            <p class="font-body text-sm text-ds-fg-muted leading-relaxed mt-4 mb-5">
              {model.description}
            </p>

            <ul class="space-y-2 mb-6">
              {#each model.deliverables as item (item)}
                <li class="flex items-start gap-2.5 text-sm text-ds-fg">
                  <span
                    class="mt-2 w-1.5 h-1.5 rounded-full shrink-0 {bulletColor[model.id]}"
                    aria-hidden="true"
                  ></span>
                  <span>{item}</span>
                </li>
              {/each}
            </ul>

            <a
              href={whatsappUrl(model.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              class="mt-auto w-full inline-flex items-center justify-center gap-2 rounded-md border border-ds-border bg-ds-bg hover:border-ds-whatsapp/60 hover:text-ds-fg text-ds-fg px-4 py-2.5 text-sm font-medium transition-colors"
            >
              <BrandIcon name="whatsapp" class="w-4 h-4 text-ds-whatsapp-icon shrink-0" />
              <span>{model.ctaLabel}</span>
            </a>
          </article>
        {/each}
      </div>

      <p class="mt-6 text-xs sm:text-sm font-mono text-ds-fg-muted leading-relaxed">
        {process.priceNote}
      </p>
    </div>
  </div>
</section>
