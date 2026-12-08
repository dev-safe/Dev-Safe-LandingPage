<script lang="ts">
  import { Mail } from '@lucide/svelte';
  import { t, type ServiceOption } from '$lib/data/content';
  import { whatsappUrl } from '$lib/config/site';
  import BrandIcon from './BrandIcon.svelte';
  import GearWatermark from './GearWatermark.svelte';

  /** Pre-selects the service in the form, e.g. on a service page. */
  let { defaultService = 'general' }: { defaultService?: ServiceOption } = $props();

  const c = $derived(t());
  const ctaBanner = $derived(c.ctaBanner);
  const form = $derived(ctaBanner.form);

  let name = $state('');
  let email = $state('');
  // svelte-ignore state_referenced_locally
  let service = $state<ServiceOption>(defaultService);
  $effect(() => {
    service = defaultService;
  });
  let message = $state('');

  let isSubmitting = $state(false);
  let isSubmitted = $state(false);
  let errorMessage = $state('');

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    isSubmitting = true;
    errorMessage = '';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: '96a7e880-b78f-4c60-b59b-08a153022f04',
          name,
          email,
          subject: `DevSafe Consultation Inquiry - ${name}`,
          from_name: 'DevSafe Landing Page',
          service,
          message
        })
      });

      const result = await response.json();
      if (response.ok && result.success) {
        isSubmitted = true;
      } else {
        errorMessage = result.message || form.errorFailed;
      }
    } catch (error) {
      console.error('Submission error:', error);
      errorMessage = form.errorNetwork;
    } finally {
      isSubmitting = false;
    }
  }
</script>

<section id="contact" class="relative overflow-hidden ds-grain py-16 sm:py-24 bg-ds-elevated/55 border-t border-ds-border">
  <GearWatermark class="pointer-events-none select-none absolute -left-28 -bottom-24 w-[320px] sm:w-[400px] text-ds-fg opacity-[0.035]" />

  <div class="relative z-10 max-w-6xl mx-auto px-6">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <!-- Left: direct contact details with WhatsApp featured -->
      <div class="lg:col-span-5">
        <h2 class="font-heading text-[1.75rem] sm:text-4xl font-semibold tracking-tight text-ds-fg">
          {ctaBanner.heading}
        </h2>
        <p class="mt-4 font-body text-ds-fg-muted text-sm sm:text-base leading-relaxed max-w-md">
          {ctaBanner.subtext}
        </p>

        <div class="mt-7 rounded-lg border border-ds-whatsapp/40 bg-ds-surface p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="inline-flex items-center gap-2 text-xs font-mono text-ds-whatsapp-icon">
              <span class="w-1.5 h-1.5 rounded-full bg-ds-whatsapp-icon inline-block" aria-hidden="true"></span>
              {c.whatsapp.badge}
            </span>
            <span class="text-xs font-mono text-ds-fg-muted">{c.footer.contact.whatsapp.text}</span>
          </div>

          <div class="space-y-1">
            <p class="font-body text-base font-semibold text-ds-fg">{c.whatsapp.cardTitle}</p>
            <p class="text-xs sm:text-sm text-ds-fg-muted leading-relaxed">{c.whatsapp.cardSubtitle}</p>
          </div>

          <a
            href={whatsappUrl(c.whatsapp.message)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={c.whatsapp.ariaLabel}
            class="w-full inline-flex items-center justify-center gap-2 bg-ds-whatsapp hover:bg-ds-whatsapp-hover text-white px-4 py-3 rounded-md text-sm font-semibold transition-colors"
          >
            <BrandIcon name="whatsapp" class="w-4 h-4 shrink-0" />
            <span>{c.whatsapp.label}</span>
          </a>

          <div class="flex flex-wrap gap-2 pt-1">
            {#each c.whatsapp.quickTopics as topic (topic.label)}
              <a
                href={whatsappUrl(topic.message)}
                target="_blank"
                rel="noopener noreferrer"
                class="text-xs font-mono px-2.5 py-1.5 rounded border border-ds-border bg-ds-bg text-ds-fg-muted hover:border-ds-whatsapp/60 hover:text-ds-fg transition-colors"
              >
                {topic.label} ↗
              </a>
            {/each}
          </div>
        </div>

        <div class="mt-5">
          <a
            href={ctaBanner.action.href}
            class="inline-flex items-center gap-2.5 text-sm font-mono text-ds-fg hover:text-ds-accent transition-colors w-fit"
          >
            <Mail class="w-4 h-4 text-ds-accent shrink-0" aria-hidden="true" />
            <span>{ctaBanner.action.text}</span>
          </a>
        </div>
      </div>

      <!-- Right: clean form -->
      <div class="lg:col-span-7">
        <div class="rounded-lg border border-ds-border bg-ds-surface p-6 sm:p-8">
          <p class="font-mono text-xs text-ds-fg-subtle mb-4">{ctaBanner.formHeading}</p>
          {#if isSubmitted}
            <div class="text-center py-10 flex flex-col items-center justify-center">
              <h3 class="font-heading text-2xl font-semibold text-ds-fg mb-2">{ctaBanner.success.heading}</h3>
              <p class="font-body text-sm text-ds-fg-muted max-w-xs leading-relaxed mb-6">
                {ctaBanner.success.thanks} <strong class="text-ds-fg">{name}</strong>. {ctaBanner.success.sent} <span class="text-ds-accent">{email}</span> {ctaBanner.success.within}
              </p>
              <button
                type="button"
                onclick={() => (isSubmitted = false)}
                class="text-xs font-mono text-ds-fg-subtle hover:text-ds-accent transition-colors"
              >
                {ctaBanner.success.again}
              </button>
            </div>
          {:else}
            <form onsubmit={handleSubmit} class="space-y-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="form-name" class="font-mono text-xs text-ds-fg-muted mb-1.5 block">{form.name.label}</label>
                  <input
                    type="text"
                    id="form-name"
                    bind:value={name}
                    required
                    placeholder={form.name.placeholder}
                    class="w-full bg-ds-bg border border-ds-border focus:border-ds-accent focus:outline-none focus:ring-1 focus:ring-ds-accent/30 text-ds-fg placeholder:text-ds-fg-subtle rounded-md p-3 text-sm transition-colors"
                  />
                </div>
                <div>
                  <label for="form-email" class="font-mono text-xs text-ds-fg-muted mb-1.5 block">{form.email.label}</label>
                  <input
                    type="email"
                    id="form-email"
                    bind:value={email}
                    required
                    placeholder={form.email.placeholder}
                    class="w-full bg-ds-bg border border-ds-border focus:border-ds-accent focus:outline-none focus:ring-1 focus:ring-ds-accent/30 text-ds-fg placeholder:text-ds-fg-subtle rounded-md p-3 text-sm transition-colors"
                  />
                </div>
              </div>

              <div>
                <label for="form-service" class="font-mono text-xs text-ds-fg-muted mb-1.5 block">{form.service.label}</label>
                <select
                  id="form-service"
                  bind:value={service}
                  class="w-full bg-ds-bg border border-ds-border focus:border-ds-accent focus:outline-none focus:ring-1 focus:ring-ds-accent/30 text-ds-fg rounded-md p-3 text-sm transition-colors cursor-pointer"
                >
                  {#each form.service.options as option (option.value)}
                    <option value={option.value}>{option.label}</option>
                  {/each}
                </select>
              </div>

              <div>
                <label for="form-message" class="font-mono text-xs text-ds-fg-muted mb-1.5 block">{form.message.label}</label>
                <textarea
                  id="form-message"
                  bind:value={message}
                  required
                  rows="3"
                  placeholder={form.message.placeholder}
                  class="w-full bg-ds-bg border border-ds-border focus:border-ds-accent focus:outline-none focus:ring-1 focus:ring-ds-accent/30 text-ds-fg placeholder:text-ds-fg-subtle rounded-md p-3 text-sm transition-colors"
                ></textarea>
              </div>

              {#if errorMessage}
                <div class="text-xs font-mono text-ds-danger text-center bg-ds-danger/10 border border-ds-danger/30 py-2.5 px-3 rounded-md space-y-1">
                  <p>{form.errorPrefix} {errorMessage}</p>
                  <a
                    href={whatsappUrl(c.whatsapp.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 text-ds-fg underline underline-offset-4 hover:text-ds-whatsapp-icon transition-colors"
                  >
                    <BrandIcon name="whatsapp" class="w-3.5 h-3.5 text-ds-whatsapp-icon shrink-0" />
                    <span>{c.whatsapp.label}</span>
                  </a>
                </div>
              {/if}

              <button
                type="submit"
                disabled={isSubmitting}
                class="w-full flex items-center justify-center bg-ds-primary text-ds-on-primary px-4 py-3 rounded-md text-sm font-semibold hover:bg-ds-primary-hover disabled:opacity-50 disabled:pointer-events-none transition-colors"
              >
                {isSubmitting ? form.submitting : form.submit}
              </button>
            </form>
          {/if}
        </div>
      </div>
    </div>
  </div>
</section>
