<script lang="ts">
  import { onMount } from 'svelte';
  import { Menu, X, Sun, Moon, Languages } from '@lucide/svelte';
  import { page } from '$app/state';
  import { localizePath, sectionHref, stripLangPrefix, whatsappUrl } from '$lib/config/site';
  import { t } from '$lib/data/content';
  import BrandIcon from './BrandIcon.svelte';
  import logoDark from '$lib/assets/devsafe-logo-dark.webp';
  import logoLight from '$lib/assets/devsafe-logo-light.webp';

  const c = $derived(t());
  const navigation = $derived(c.navigation);
  const switchHref = $derived(localizePath(stripLangPrefix(page.url.pathname), c.ui.languageSwitch.hreflang));
  const linkHref = (href: string) => sectionHref(href, c.meta.lang, page.url.pathname);

  let mobileOpen = $state(false);
  let isLight = $state(false);

  onMount(() => {
    isLight = document.documentElement.classList.contains('light');
  });

  function toggleTheme() {
    isLight = !isLight;
    if (isLight) {
      document.documentElement.classList.add('light');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    }
  }

  function toggleMobile() {
    mobileOpen = !mobileOpen;
  }

  function closeMobile() {
    mobileOpen = false;
  }
</script>

<nav class="fixed top-0 left-0 w-full z-50 bg-ds-bg/95 backdrop-blur-md border-b border-ds-border">
  <div class="max-w-6xl mx-auto px-6 py-3.5 flex justify-between items-center">
    <a href={c.meta.home} class="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ds-accent rounded-md" onclick={closeMobile}>
      <img src={logoDark} alt={c.ui.logoAlt} width="673" height="527" class="logo-dark h-8 sm:h-9 w-auto" />
      <img src={logoLight} alt={c.ui.logoAlt} width="673" height="527" class="logo-light h-8 sm:h-9 w-auto" />
      <span class="font-body text-lg font-bold tracking-tight">
        <span class="text-ds-fg">{navigation.logo.textDev}</span><span class="text-ds-accent">{navigation.logo.textSafe}</span>
      </span>
    </a>

    <div class="hidden lg:flex items-center gap-7">
      {#each navigation.links as link}
        <a
          href={linkHref(link.href)}
          class="whitespace-nowrap text-sm font-body font-medium text-ds-fg-muted hover:text-ds-fg transition-colors"
        >
          {link.name}
        </a>
      {/each}
    </div>

    <div class="hidden lg:flex items-center gap-2.5">
      <a
        href={switchHref}
        hreflang={c.ui.languageSwitch.hreflang}
        lang={c.ui.languageSwitch.hreflang}
        aria-label={c.ui.languageSwitch.label}
        title={c.ui.languageSwitch.label}
        data-sveltekit-noscroll
        class="inline-flex shrink-0 items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-ds-border text-xs font-mono font-medium text-ds-fg-muted hover:text-ds-fg hover:border-ds-accent/60 transition-colors"
      >
        <Languages class="w-3.5 h-3.5" aria-hidden="true" />
        {c.ui.languageSwitch.text}
      </a>

      <button
        onclick={toggleTheme}
        class="text-ds-fg-muted hover:text-ds-fg p-2 rounded-md border border-ds-border hover:border-ds-accent/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ds-accent"
        aria-label={c.ui.themeToggle}
      >
        {#if isLight}
          <Moon class="w-4 h-4" />
        {:else}
          <Sun class="w-4 h-4" />
        {/if}
      </button>

      <a
        href={whatsappUrl(c.whatsapp.message)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={c.whatsapp.ariaLabel}
        class="whitespace-nowrap inline-flex items-center gap-1.5 bg-ds-whatsapp text-white px-3.5 py-2 rounded-md text-xs font-semibold hover:bg-ds-whatsapp-hover transition-colors"
      >
        <BrandIcon name="whatsapp" class="w-3.5 h-3.5 shrink-0" />
        <span>{c.whatsapp.short}</span>
      </a>
    </div>

    <div class="flex items-center gap-2 lg:hidden">
      <a
        href={switchHref}
        hreflang={c.ui.languageSwitch.hreflang}
        lang={c.ui.languageSwitch.hreflang}
        aria-label={c.ui.languageSwitch.label}
        title={c.ui.languageSwitch.label}
        data-sveltekit-noscroll
        onclick={closeMobile}
        class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-ds-border text-xs font-mono font-medium text-ds-fg-muted hover:text-ds-fg transition-colors"
      >
        <Languages class="w-3.5 h-3.5" aria-hidden="true" />
        {c.ui.languageSwitch.text}
      </a>

      <button
        onclick={toggleTheme}
        class="text-ds-fg-muted hover:text-ds-fg p-2 rounded-md border border-ds-border transition-colors focus:outline-none"
        aria-label={c.ui.themeToggle}
      >
        {#if isLight}
          <Moon class="w-4 h-4" />
        {:else}
          <Sun class="w-4 h-4" />
        {/if}
      </button>

      <button
        class="text-ds-fg p-1.5 rounded-md bg-ds-surface border border-ds-border"
        onclick={toggleMobile}
        aria-label={c.ui.menuToggle}
        aria-expanded={mobileOpen}
      >
        {#if mobileOpen}
          <X class="w-5 h-5" />
        {:else}
          <Menu class="w-5 h-5" />
        {/if}
      </button>
    </div>
  </div>
</nav>

{#if mobileOpen}
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div
    class="fixed inset-0 bg-black/60 z-40 lg:hidden"
    onclick={closeMobile}
  ></div>

  <div class="fixed top-[63px] left-0 w-full bg-ds-surface border-b border-ds-border z-40 lg:hidden p-6 flex flex-col gap-4">
    <div class="flex flex-col gap-2">
      {#each navigation.links as link}
        <a
          href={linkHref(link.href)}
          class="text-base font-body font-medium text-ds-fg hover:text-ds-accent transition-colors py-2 border-b border-ds-border"
          onclick={closeMobile}
        >
          {link.name}
        </a>
      {/each}
    </div>

    <a
      href={whatsappUrl(c.whatsapp.message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={c.whatsapp.ariaLabel}
      class="w-full inline-flex items-center justify-center gap-2 bg-ds-whatsapp text-white py-3 rounded-md text-sm font-semibold hover:bg-ds-whatsapp-hover transition-colors"
      onclick={closeMobile}
    >
      <BrandIcon name="whatsapp" class="w-4 h-4 shrink-0" />
      <span>{c.whatsapp.label}</span>
    </a>
  </div>
{/if}

<style>
  .logo-light { display: none; }
  :global(.light) .logo-dark { display: none; }
  :global(.light) .logo-light { display: block; }
</style>
