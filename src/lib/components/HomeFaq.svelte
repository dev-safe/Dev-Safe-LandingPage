<script lang="ts">
  import { ChevronDown } from '@lucide/svelte';
  import { t } from '$lib/data/content';

  const c = $derived(t());
  const faq = $derived(c.faq);

  let openIndex = $state<number | null>(null);

  function toggle(index: number) {
    openIndex = openIndex === index ? null : index;
  }
</script>

<section id="faq" class="py-16 sm:py-24 bg-ds-surface border-t border-ds-border">
  <div class="max-w-6xl mx-auto px-6 w-full">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      <div class="lg:col-span-4">
        <h2 class="font-heading text-[1.75rem] sm:text-4xl font-semibold tracking-tight text-ds-fg">
          {faq.heading}
        </h2>
        <p class="mt-3 font-body text-ds-fg-muted text-sm sm:text-base leading-relaxed">
          {faq.subtitle}
        </p>
      </div>

      <div class="lg:col-span-8 divide-y divide-ds-border border-y border-ds-border">
        {#each faq.items as item, i (item.q)}
          {@const isOpen = openIndex === i}
          <div>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls="home-faq-{i}"
                onclick={() => toggle(i)}
                class="w-full py-5 flex items-center justify-between gap-4 text-left font-body text-base font-semibold text-ds-fg hover:text-ds-accent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ds-accent rounded-sm"
              >
                <span>{item.q}</span>
                <ChevronDown
                  class="w-5 h-5 text-ds-fg-subtle shrink-0 transition-transform duration-200 {isOpen
                    ? 'rotate-180 text-ds-accent'
                    : ''}"
                  aria-hidden="true"
                />
              </button>
            </h3>

            {#if isOpen}
              <div id="home-faq-{i}" class="pb-5 pr-8 font-body text-sm sm:text-[15px] text-ds-fg-muted leading-relaxed">
                {item.a}
              </div>
            {/if}
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>
