<script lang="ts">
  import { CheckCircle2, AlertTriangle, XCircle, ShieldCheck, Loader2 } from '@lucide/svelte';
  import Navbar from '$lib/components/Navbar.svelte';
  import PageHeader from '$lib/components/detail/PageHeader.svelte';
  import CTABanner from '$lib/components/CTABanner.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import Seo from '$lib/components/Seo.svelte';
  import BrandIcon from '$lib/components/BrandIcon.svelte';
  import { t } from '$lib/data/content';
  import { whatsappUrl } from '$lib/config/site';
  import { toolsPageJsonLd } from '$lib/seo/schema';
  import type { CheckStatus, EvaluationResult, Grade } from '$lib/security/header-check';

  const c = $derived(t());
  const tools = $derived(c.tools);
  const lang = $derived(c.meta.lang);

  let targetInput = $state('');
  let isLoading = $state(false);
  let errorCode = $state<string | null>(null);
  let result = $state<EvaluationResult | null>(null);

  const errorText = $derived.by(() => {
    if (!errorCode) return null;
    const map = tools.errors as Record<string, string>;
    return map[errorCode] ?? tools.errors.network;
  });

  function gradeTone(grade: Grade): string {
    if (grade === 'A+' || grade === 'A') return 'text-ds-success border-ds-success/40 bg-ds-success/10';
    if (grade === 'B' || grade === 'C') return 'text-ds-warning border-ds-warning/40 bg-ds-warning/10';
    return 'text-ds-danger border-ds-danger/40 bg-ds-danger/10';
  }

  function barTone(score: number): string {
    if (score >= 85) return 'bg-ds-success';
    if (score >= 55) return 'bg-ds-warning';
    return 'bg-ds-danger';
  }

  function statusTone(status: CheckStatus): string {
    if (status === 'pass') return 'text-ds-success bg-ds-success/10 border-ds-success/30';
    if (status === 'warn') return 'text-ds-warning bg-ds-warning/10 border-ds-warning/30';
    return 'text-ds-danger bg-ds-danger/10 border-ds-danger/30';
  }

  async function runCheck(value: string) {
    const trimmed = value.trim();
    if (!trimmed) {
      errorCode = 'invalid_url';
      result = null;
      return;
    }

    isLoading = true;
    errorCode = null;

    try {
      const response = await fetch('/api/security-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ url: trimmed })
      });
      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        result = null;
        errorCode = typeof payload?.errorCode === 'string' ? payload.errorCode : 'network';
        return;
      }
      result = payload.result as EvaluationResult;
    } catch {
      result = null;
      errorCode = 'network';
    } finally {
      isLoading = false;
    }
  }

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    runCheck(targetInput);
  }

  function tryExample() {
    targetInput = 'devsafe.cm';
    runCheck('devsafe.cm');
  }
</script>

<Seo
  title={tools.seoTitle}
  description={tools.seoDescription}
  path="/tools"
  {lang}
  jsonLd={toolsPageJsonLd(c)}
/>

<Navbar />
<main>
  <PageHeader
    crumbs={[
      { name: c.details.ui.home, href: c.meta.home },
      { name: tools.navLabel }
    ]}
    eyebrow={tools.eyebrow}
    title={tools.heading}
    lead={tools.lead}
  />

  <section class="py-12 sm:py-16 bg-ds-surface">
    <div class="max-w-4xl mx-auto px-6">
      <!-- Input Card -->
      <div class="rounded-lg border border-ds-border bg-ds-bg p-6 sm:p-8">
        <form onsubmit={handleSubmit} class="space-y-4">
          <label for="security-target" class="font-mono text-xs text-ds-fg-muted block">
            {tools.form.label}
          </label>
          <div class="flex flex-col sm:flex-row gap-3">
            <input
              id="security-target"
              type="text"
              bind:value={targetInput}
              placeholder={tools.form.placeholder}
              autocomplete="off"
              spellcheck="false"
              inputmode="url"
              required
              class="flex-1 min-w-0 bg-ds-surface border border-ds-border focus:border-ds-accent focus:outline-none focus:ring-1 focus:ring-ds-accent/30 text-ds-fg placeholder:text-ds-fg-subtle rounded-md px-4 py-3 text-sm font-mono transition-colors"
            />
            <button
              type="submit"
              disabled={isLoading}
              class="inline-flex items-center justify-center gap-2 bg-ds-primary hover:bg-ds-primary-hover disabled:opacity-60 disabled:pointer-events-none text-ds-on-primary px-6 py-3 rounded-md text-sm font-semibold transition-colors whitespace-nowrap"
            >
              {#if isLoading}
                <Loader2 class="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                <span>{tools.form.submitting}</span>
              {:else}
                <ShieldCheck class="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{tools.form.submit}</span>
              {/if}
            </button>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
            <p class="text-xs text-ds-fg-subtle leading-relaxed max-w-xl">
              {tools.disclaimer}
            </p>
            <button
              type="button"
              onclick={tryExample}
              disabled={isLoading}
              class="text-xs font-mono text-ds-accent hover:underline underline-offset-4 shrink-0"
            >
              {tools.form.tryExample} →
            </button>
          </div>
        </form>

        {#if errorText}
          <div
            role="alert"
            class="mt-5 flex items-start gap-2.5 rounded-md border border-ds-danger/40 bg-ds-danger/10 px-4 py-3 text-sm text-ds-danger"
          >
            <XCircle class="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
            <span>{errorText}</span>
          </div>
        {/if}
      </div>

      <!-- Results -->
      {#if result}
        <div class="mt-8 space-y-6" aria-live="polite">
          <!-- Summary Grade Card -->
          <div class="rounded-lg border border-ds-border bg-ds-bg p-6 sm:p-8">
            <div class="flex flex-col sm:flex-row sm:items-center gap-6">
              <div
                class="w-20 h-20 rounded-xl border-2 flex items-center justify-center font-heading text-4xl font-semibold shrink-0 {gradeTone(
                  result.grade
                )}"
              >
                {result.grade}
              </div>

              <div class="flex-1 min-w-0 space-y-3">
                <div class="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 class="font-heading text-xl sm:text-2xl font-semibold text-ds-fg break-all">
                    {result.hostname}
                  </h2>
                  <span class="font-mono text-sm font-semibold text-ds-fg">
                    {tools.summary.scoreLabel}: {result.score}/{result.maxScore}
                  </span>
                </div>

                <div class="w-full h-2 rounded-full bg-ds-elevated overflow-hidden">
                  <div
                    class="h-full transition-all duration-300 {barTone(result.score)}"
                    style="width: {result.score}%"
                  ></div>
                </div>

                <dl class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs font-mono">
                  <div class="min-w-0">
                    <dt class="text-ds-fg-subtle">{tools.summary.finalUrlLabel}</dt>
                    <dd class="text-ds-fg truncate mt-0.5" title={result.finalUrl}>{result.finalUrl}</dd>
                  </div>
                  <div>
                    <dt class="text-ds-fg-subtle">{tools.summary.statusLabel}</dt>
                    <dd class="text-ds-fg mt-0.5">{result.statusCode}</dd>
                  </div>
                  <div>
                    <dt class="text-ds-fg-subtle">{tools.summary.redirectsLabel}</dt>
                    <dd class="text-ds-fg mt-0.5">
                      {result.redirectCount}
                      {#if result.upgradedToHttps}
                        · {tools.summary.upgradedLabel}: {tools.summary.yes}
                      {/if}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          <!-- Individual Header Checks -->
          <ul class="grid grid-cols-1 md:grid-cols-2 gap-4">
            {#each result.checks as check (check.id)}
              {@const copy = tools.checks[check.id]}
              <li class="rounded-lg border border-ds-border bg-ds-bg p-5 flex flex-col gap-3">
                <div class="flex items-start justify-between gap-3">
                  <div class="flex items-start gap-2.5 min-w-0">
                    {#if check.status === 'pass'}
                      <CheckCircle2 class="w-4 h-4 mt-0.5 text-ds-success shrink-0" aria-hidden="true" />
                    {:else if check.status === 'warn'}
                      <AlertTriangle class="w-4 h-4 mt-0.5 text-ds-warning shrink-0" aria-hidden="true" />
                    {:else}
                      <XCircle class="w-4 h-4 mt-0.5 text-ds-danger shrink-0" aria-hidden="true" />
                    {/if}
                    <h3 class="font-body text-sm font-bold text-ds-fg leading-snug">{copy.title}</h3>
                  </div>

                  <span
                    class="px-2 py-0.5 rounded border text-[11px] font-mono font-medium shrink-0 {statusTone(
                      check.status
                    )}"
                  >
                    {tools.statusLabels[check.status]}
                  </span>
                </div>

                <p class="text-xs sm:text-sm text-ds-fg-muted leading-relaxed">
                  {copy.description}
                </p>

                <div class="mt-auto space-y-2 pt-2 border-t border-ds-border">
                  <div>
                    <p class="text-[11px] font-mono text-ds-fg-subtle">{tools.summary.observedLabel}</p>
                    <p class="mt-0.5 font-mono text-[11px] text-ds-fg bg-ds-surface border border-ds-border rounded px-2.5 py-1.5 break-all">
                      {check.value ?? tools.summary.noneLabel}
                    </p>
                  </div>

                  {#if check.status !== 'pass'}
                    <p class="text-xs text-ds-fg-muted leading-relaxed">
                      <strong class="text-ds-fg">{tools.summary.recommendationLabel}:</strong>
                      {copy.fix}
                    </p>
                  {/if}
                </div>
              </li>
            {/each}
          </ul>

          <!-- WhatsApp Conversion Card -->
          <div class="rounded-lg border border-ds-whatsapp/40 bg-ds-bg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div class="max-w-xl">
              <h3 class="font-heading text-xl font-semibold text-ds-fg">
                {tools.summary.ctaHeading}
              </h3>
              <p class="mt-1.5 text-sm text-ds-fg-muted leading-relaxed">
                {tools.summary.ctaText}
              </p>
            </div>
            <a
              href={whatsappUrl(tools.summary.whatsappTemplate(result.hostname, result.grade, result.score))}
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 bg-ds-whatsapp hover:bg-ds-whatsapp-hover text-white px-5 py-3 rounded-md text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <BrandIcon name="whatsapp" class="w-4 h-4 shrink-0" />
              <span>{tools.summary.ctaButton}</span>
            </a>
          </div>
        </div>
      {/if}
    </div>
  </section>

  <CTABanner defaultService="security" />
</main>
<Footer />
