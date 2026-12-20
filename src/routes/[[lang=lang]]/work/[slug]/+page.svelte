<script lang="ts">
  import { CheckCircle2, Trophy } from '@lucide/svelte';
  import { page } from '$app/state';
  import { localizePath, sectionHref } from '$lib/config/site';
  import { t } from '$lib/data/content';
  import { findProject, projectPageJsonLd, projectPath } from '$lib/seo/schema';
  import Navbar from '$lib/components/Navbar.svelte';
  import CTABanner from '$lib/components/CTABanner.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import Seo from '$lib/components/Seo.svelte';
  import PhoneFrame from '$lib/components/PhoneFrame.svelte';
  import StoreBadgeLink from '$lib/components/StoreBadgeLink.svelte';
  import PageHeader from '$lib/components/detail/PageHeader.svelte';
  import HeaderActions from '$lib/components/detail/HeaderActions.svelte';
  import DetailSection from '$lib/components/detail/DetailSection.svelte';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  const c = $derived(t());
  const ui = $derived(c.details.ui);
  const lang = $derived(c.meta.lang);
  const found = $derived(findProject(c, data.slug)!);
  const project = $derived(found.project);
  const detail = $derived(c.details.projects[data.slug]);
  const others = $derived(
    [...c.clientWork.projects, ...c.products.projects].filter((p) => p.slug !== data.slug)
  );
</script>

<Seo
  title={detail.seoTitle}
  description={detail.seoDescription}
  path={projectPath(data.slug)}
  {lang}
  jsonLd={projectPageJsonLd(c, data.slug)}
/>

<Navbar />
<main>
  <PageHeader
    crumbs={[
      { name: ui.home, href: c.meta.home },
      found.owned
        ? { name: ui.products, href: sectionHref('#products', lang, page.url.pathname) }
        : { name: ui.work, href: sectionHref('#work', lang, page.url.pathname) },
      { name: project.title }
    ]}
    eyebrow={project.tagline}
    title={project.title}
    lead={project.description}
  >
    <div class="flex flex-wrap items-center gap-2 mb-7">
      <span class="inline-flex items-center px-2.5 py-1 rounded-md border border-ds-border bg-ds-surface text-xs font-mono text-ds-fg-muted">
        {found.owned ? ui.ownedProduct : ui.clientProject}
      </span>
      <span class="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono font-medium {project.isLive ? 'bg-ds-success/15 border border-ds-success/30 text-ds-success' : 'bg-ds-accent/15 border border-ds-accent/30 text-ds-accent'}">
        {project.statusBadge}
      </span>
    </div>

    <HeaderActions />

    {#if detail.links?.length}
      <ul class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        {#each detail.links as link (link.href)}
          <li>
            {#if link.badge}
              <StoreBadgeLink {link} badge={link.badge} />
            {:else}
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-sm font-semibold text-ds-accent hover:underline underline-offset-4"
              >
                {link.text}<span aria-hidden="true">↗</span>
              </a>
            {/if}
          </li>
        {/each}
      </ul>
    {/if}

    {#snippet aside()}
      {#if project.screenshot}
        <div class="mx-auto lg:mx-0 {project.screenshot.width > project.screenshot.height ? 'w-full max-w-[460px] lg:w-[440px]' : ''}">
          <PhoneFrame screenshot={project.screenshot} priority />
        </div>
      {/if}
    {/snippet}
  </PageHeader>

  <section aria-label={project.title} class="bg-ds-surface border-b border-ds-border py-8">
    <div class="max-w-6xl mx-auto px-6">
      <dl class="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {#each detail.metrics as metric (metric.label)}
          <div>
            <dt class="font-mono text-xs text-ds-fg-subtle">{metric.label}</dt>
            <dd class="mt-1 font-heading text-2xl sm:text-3xl font-semibold text-ds-fg tracking-tight">
              {metric.value}
            </dd>
          </div>
        {/each}
      </dl>
    </div>
  </section>

  {#if detail.story}
    <DetailSection heading={detail.story.heading}>
      <div class="max-w-3xl space-y-4">
        {#each detail.story.paragraphs as paragraph (paragraph)}
          <p class="text-base sm:text-lg text-ds-fg-muted leading-relaxed">
            {paragraph}
          </p>
        {/each}
      </div>
    </DetailSection>
  {/if}

  <DetailSection heading={detail.challenge.heading} surface={!!detail.story}>
    <p class="max-w-3xl text-base sm:text-lg text-ds-fg-muted leading-relaxed mb-8">
      {detail.challenge.summary}
    </p>
    <ol class="grid gap-4 md:grid-cols-3">
      {#each detail.challenge.approaches as approach, i (approach.title)}
        <li class="card p-5 sm:p-6 flex flex-col gap-2 {detail.story ? 'bg-ds-bg' : 'bg-ds-surface'}">
          <span class="font-mono text-xs font-semibold text-ds-accent">0{i + 1}</span>
          <h3 class="font-body text-base font-bold text-ds-fg leading-snug">{approach.title}</h3>
          <p class="text-sm text-ds-fg-muted leading-relaxed">{approach.text}</p>
        </li>
      {/each}
    </ol>
  </DetailSection>

  <DetailSection heading={detail.features.heading} surface={!detail.story}>
    <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {#each detail.features.items as feature (feature.title)}
        <li class="card p-5 sm:p-6 flex gap-4 {detail.story ? 'bg-ds-surface' : 'bg-ds-bg'}">
          <CheckCircle2 class="w-5 h-5 mt-0.5 text-ds-success shrink-0" aria-hidden="true" />
          <div>
            <h3 class="font-body text-base font-bold text-ds-fg">{feature.title}</h3>
            <p class="mt-1.5 text-sm text-ds-fg-muted leading-relaxed">{feature.text}</p>
          </div>
        </li>
      {/each}
    </ul>
  </DetailSection>

  <DetailSection heading={detail.build.heading} surface={!!detail.story}>
    <div class="grid gap-10 {project.highlights?.length ? 'lg:grid-cols-2' : ''}">
      <div>
        <ul class="space-y-3">
          {#each detail.build.items as point (point)}
            <li class="flex items-start gap-3 text-[15px] text-ds-fg-muted">
              <span class="mt-2 w-1.5 h-1.5 rounded-full bg-ds-accent shrink-0" aria-hidden="true"></span>
              {point}
            </li>
          {/each}
        </ul>
        <ul class="mt-6 flex flex-wrap gap-2">
          {#each project.tags as tag (tag)}
            <li class="px-2.5 py-1 bg-ds-surface border border-ds-border rounded-md text-xs font-mono font-medium text-ds-fg-muted">{tag}</li>
          {/each}
        </ul>
      </div>

      {#if project.highlights?.length}
        <div>
          <h3 class="text-xs font-mono text-ds-fg-subtle mb-3">{ui.recognitionHeading}</h3>
          <ul class="space-y-2.5">
            {#each project.highlights as highlight (highlight)}
              <li class="flex items-center gap-2.5 px-4 py-3 rounded-md bg-ds-bg border border-ds-border text-sm font-semibold text-ds-fg">
                <Trophy class="w-4 h-4 text-ds-warning shrink-0" aria-hidden="true" />
                {highlight}
              </li>
            {/each}
          </ul>
        </div>
      {/if}
    </div>
  </DetailSection>

  <DetailSection heading={ui.moreWork} surface={!detail.story}>
    <ul class="grid gap-4 sm:grid-cols-2">
      {#each others as other (other.slug)}
        <li>
          <a href={localizePath(projectPath(other.slug), lang)} class="card group flex items-start gap-4 p-5 sm:p-6 h-full {detail.story ? 'bg-ds-surface' : 'bg-ds-bg'}">
            <span class="flex-1">
              <span class="block font-heading text-lg font-semibold text-ds-fg group-hover:text-ds-accent transition-colors">{other.title}</span>
              <span class="mt-1 block text-sm text-ds-fg-muted leading-relaxed">{other.tagline}</span>
            </span>
            <span class="text-ds-accent transition-transform duration-150 group-hover:translate-x-1" aria-hidden="true">→</span>
          </a>
        </li>
      {/each}
      {#each c.services.items as service (service.slug)}
        <li>
          <a href={localizePath(`/services/${service.slug}`, lang)} class="card group flex items-start gap-4 p-5 sm:p-6 h-full {detail.story ? 'bg-ds-surface' : 'bg-ds-bg'}">
            <span class="flex-1">
              <span class="block font-heading text-lg font-semibold text-ds-fg group-hover:text-ds-accent transition-colors">{service.title}</span>
              <span class="mt-1 block text-sm text-ds-fg-muted leading-relaxed">{service.description}</span>
            </span>
            <span class="text-ds-accent transition-transform duration-150 group-hover:translate-x-1" aria-hidden="true">→</span>
          </a>
        </li>
      {/each}
    </ul>
  </DetailSection>

  <CTABanner defaultService="software" />
</main>
<Footer />
