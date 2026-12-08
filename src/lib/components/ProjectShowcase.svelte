<script lang="ts">
  import ProjectCard from './ProjectCard.svelte';
  import { t } from '$lib/data/content';

  const c = $derived(t());
  const workSection = $derived(c.workSection);
  const nda = $derived(c.clientWork.confidential);
</script>

<section id="work" class="py-16 sm:py-24 bg-ds-bg border-t border-ds-border">
  <div class="max-w-6xl mx-auto px-6 w-full">
    <div class="max-w-2xl mb-10 sm:mb-12">
      <h2 class="font-heading text-[1.75rem] sm:text-4xl font-semibold tracking-tight text-ds-fg">
        {workSection.heading}
      </h2>
      <p class="mt-3 font-body text-ds-fg-muted text-sm sm:text-base leading-relaxed">
        {workSection.subtitle}
      </p>
    </div>

    <div class="space-y-6">
      {#each c.clientWork.projects as project (project.slug)}
        <ProjectCard {project} owned={false} />
      {/each}

      {#each c.products.projects as project (project.slug)}
        <div id={project.slug === 'bookbridge' ? 'products' : undefined}>
          <ProjectCard {project} owned={true} />
        </div>
      {/each}
    </div>

    {#if nda}
      <p class="mt-6 rounded-lg border border-ds-border bg-ds-surface px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm text-ds-fg-muted">
        <span>
          <strong class="font-mono text-ds-fg">{nda.count}</strong> {nda.title} — {nda.text}
        </span>
        <a href={nda.link.href} class="text-ds-accent font-semibold hover:underline underline-offset-4 shrink-0">
          {nda.link.text} →
        </a>
      </p>
    {/if}
  </div>
</section>
