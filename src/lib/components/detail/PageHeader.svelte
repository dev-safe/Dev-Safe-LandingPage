<script lang="ts">
  import type { Snippet } from 'svelte';

  type Crumb = { name: string; href?: string };

  let {
    crumbs,
    eyebrow,
    title,
    lead,
    children,
    aside
  }: {
    crumbs: Crumb[];
    eyebrow: string;
    title: string;
    lead: string;
    /** Calls to action under the lead. */
    children?: Snippet;
    /** Optional visual on the right (e.g. a phone screenshot). */
    aside?: Snippet;
  } = $props();
</script>

<section class="pt-24 sm:pt-32 pb-12 sm:pb-16 bg-ds-bg border-b border-ds-border">
  <div class="max-w-6xl mx-auto px-6 grid gap-10 {aside ? 'lg:grid-cols-[1fr_auto] lg:items-center' : ''}">
    <div class="max-w-3xl">
      <nav aria-label="Breadcrumb" class="mb-6">
        <ol class="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-ds-fg-subtle">
          {#each crumbs as crumb, i (crumb.name)}
            <li class="flex items-center gap-2">
              {#if i > 0}<span aria-hidden="true">/</span>{/if}
              {#if crumb.href}
                <a href={crumb.href} class="hover:text-ds-accent transition-colors">{crumb.name}</a>
              {:else}
                <span aria-current="page" class="text-ds-fg-muted">{crumb.name}</span>
              {/if}
            </li>
          {/each}
        </ol>
      </nav>

      <p class="font-mono text-xs text-ds-accent mb-3">{eyebrow}</p>

      <h1 class="font-heading font-semibold text-[2rem] sm:text-5xl leading-[1.1] tracking-[-0.025em] text-ds-fg">
        {title}
      </h1>

      <p class="mt-4 sm:mt-5 text-[15px] sm:text-lg text-ds-fg-muted max-w-2xl leading-relaxed">
        {lead}
      </p>

      {#if children}
        <div class="mt-7 sm:mt-8">
          {@render children()}
        </div>
      {/if}
    </div>

    {#if aside}
      <div>
        {@render aside()}
      </div>
    {/if}
  </div>
</section>
