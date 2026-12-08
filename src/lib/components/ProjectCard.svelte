<script lang="ts">
  import { Trophy } from '@lucide/svelte';
  import PhoneFrame from './PhoneFrame.svelte';
  import StoreBadgeLink from './StoreBadgeLink.svelte';
  import { t, type Project } from '$lib/data/content';
  import { localizePath } from '$lib/config/site';

  let { project, owned = false }: { project: Project; owned?: boolean } = $props();
  const c = $derived(t());
  const kindLabel = $derived(owned ? c.details.ui.ownedProduct : c.details.ui.clientProject);
</script>

<article class="bg-ds-surface border border-ds-border rounded-lg p-6 sm:p-8">
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
    <div class="lg:col-span-7 space-y-5">
      <div>
        <p class="font-mono text-xs text-ds-fg-subtle mb-2">
          <span>{kindLabel}</span>
          <span aria-hidden="true"> · </span>
          <span class={project.isLive ? 'text-ds-success' : 'text-ds-accent'}>{project.statusBadge}</span>
        </p>

        <h3 class="font-heading text-2xl sm:text-3xl font-semibold text-ds-fg tracking-tight">
          {project.title}
        </h3>

        <p class="font-body text-sm text-ds-accent mt-1 font-medium">
          {project.tagline}
        </p>
      </div>

      <p class="font-body text-ds-fg-muted text-sm sm:text-base leading-relaxed">
        {project.description}
      </p>

      {#if project.highlights?.length}
        <ul class="flex flex-wrap gap-2">
          {#each project.highlights as highlight (highlight)}
            <li class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-ds-bg border border-ds-border text-xs font-medium text-ds-fg">
              <Trophy class="w-3.5 h-3.5 text-ds-warning shrink-0" aria-hidden="true" />
              {highlight}
            </li>
          {/each}
        </ul>
      {/if}

      <ul class="flex flex-wrap gap-1.5">
        {#each project.tags as tag (tag)}
          <li class="px-2.5 py-1 bg-ds-bg border border-ds-border rounded text-xs font-mono text-ds-fg-muted">
            {tag}
          </li>
        {/each}
      </ul>

      <div class="pt-1 flex flex-wrap items-center gap-x-6 gap-y-3">
        <a
          href={localizePath(`/work/${project.slug}`, c.meta.lang)}
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-ds-border bg-ds-bg text-sm text-ds-fg font-semibold hover:border-ds-accent/60 hover:text-ds-accent transition-colors"
        >
          {c.details.ui.readCaseStudy}<span class="sr-only">: {project.title}</span>
          <span aria-hidden="true">→</span>
        </a>
        {#if project.link?.badge}
          <StoreBadgeLink link={project.link} badge={project.link.badge} />
        {:else if project.link}
          <a
            href={project.link.href}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 text-sm text-ds-accent font-semibold hover:underline underline-offset-4"
          >
            {project.link.text}
            <span aria-hidden="true">→</span>
          </a>
        {/if}
      </div>
    </div>

    {#if project.screenshot}
      <div class="lg:col-span-5 w-full">
        <PhoneFrame screenshot={project.screenshot} />
      </div>
    {/if}
  </div>
</article>
