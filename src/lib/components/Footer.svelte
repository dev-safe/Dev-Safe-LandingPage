<script lang="ts">
  import { Mail, Globe } from '@lucide/svelte';
  import { t } from '$lib/data/content';
  import { localizePath, site, whatsappUrl } from '$lib/config/site';
  import logoDark from '$lib/assets/devsafe-logo-dark.webp';
  import logoLight from '$lib/assets/devsafe-logo-light.webp';
  import ferris from '$lib/assets/ferris.svg';
  import BrandIcon from './BrandIcon.svelte';

  const c = $derived(t());
  const footer = $derived(c.footer);
</script>

<footer class="bg-ds-bg border-t border-ds-border">
  <div class="max-w-6xl mx-auto px-6 pt-12 pb-24 sm:pt-14 sm:pb-24">
    <div class="grid grid-cols-1 md:grid-cols-12 gap-8">
      <!-- Column 1: Brand + Ferris nod -->
      <div class="md:col-span-5 space-y-3">
        <a href={c.meta.home} class="flex items-center gap-2.5 w-fit">
          <img src={logoDark} alt={c.ui.logoAlt} width="673" height="527" loading="lazy" class="logo-dark h-8 w-auto" />
          <img src={logoLight} alt={c.ui.logoAlt} width="673" height="527" loading="lazy" class="logo-light h-8 w-auto" />
          <span class="font-body text-lg font-bold tracking-tight">
            <span class="text-ds-fg">DEV</span><span class="text-ds-accent">SAFE</span>
          </span>
        </a>
        <p class="font-body text-sm text-ds-fg-muted max-w-xs leading-relaxed">
          {footer.tagline}
        </p>
        <img src={ferris} alt={c.hero.ferrisAlt} width="32" height="21" loading="lazy" class="w-8 h-auto opacity-85" />
      </div>

      <!-- Column 2: Services & Case Studies -->
      <div class="md:col-span-4 space-y-3">
        <h2 class="font-mono text-xs text-ds-fg-subtle">{footer.linksHeading}</h2>
        <ul class="font-body text-sm space-y-2">
          {#each c.services.items as item (item.slug)}
            <li>
              <a href={localizePath(`/services/${item.slug}`, c.meta.lang)} class="text-ds-fg-muted hover:text-ds-accent transition-colors">
                {item.title}
              </a>
            </li>
          {/each}
          {#each [...c.clientWork.projects, ...c.products.projects] as project (project.slug)}
            <li>
              <a href={localizePath(`/work/${project.slug}`, c.meta.lang)} class="text-ds-fg-muted hover:text-ds-accent transition-colors">
                {project.title}
              </a>
            </li>
          {/each}
          <li>
            <a href={localizePath('/tools', c.meta.lang)} class="text-ds-fg-muted hover:text-ds-accent transition-colors">
              {c.tools.navLabel}
            </a>
          </li>
        </ul>
      </div>

      <!-- Column 3: Contact -->
      <div class="md:col-span-3 space-y-3">
        <h2 class="font-mono text-xs text-ds-fg-subtle">{footer.contactHeading}</h2>
        <div class="flex flex-col gap-2.5 text-sm">
          <a
            href={whatsappUrl(c.whatsapp.message)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={c.whatsapp.ariaLabel}
            class="flex items-center gap-2 text-ds-fg font-medium hover:text-ds-accent transition-colors w-fit"
          >
            <BrandIcon name="whatsapp" class="w-4 h-4 text-ds-whatsapp-icon shrink-0" />
            <span>{footer.contact.whatsapp.text}</span>
          </a>
          <a href="mailto:{footer.contact.email.text}" class="flex items-center gap-2 text-ds-fg-muted hover:text-ds-accent transition-colors w-fit">
            <Mail class="w-4 h-4 text-ds-accent shrink-0" />
            <span>{footer.contact.email.text}</span>
          </a>
          <a href={c.meta.home} class="flex items-center gap-2 text-ds-fg-muted hover:text-ds-accent transition-colors w-fit">
            <Globe class="w-4 h-4 text-ds-accent shrink-0" />
            <span>{footer.contact.website.text}</span>
          </a>
          <a
            href={site.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center gap-2 text-ds-fg-muted hover:text-ds-accent transition-colors w-fit"
          >
            <BrandIcon name="linkedin" class="w-4 h-4 text-ds-accent shrink-0" />
            <span>{footer.contact.linkedin.text}</span>
          </a>
          <a
            href={site.social.github}
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center gap-2 text-ds-fg-muted hover:text-ds-accent transition-colors w-fit"
          >
            <BrandIcon name="github" class="w-4 h-4 text-ds-accent shrink-0" />
            <span>{footer.contact.github.text}</span>
          </a>
        </div>
      </div>
    </div>

    <div class="border-t border-ds-border mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-ds-fg-subtle">
      <div class="flex items-center gap-3">
        <span>{footer.bottom.copyright}</span>
        <span class="inline-flex items-center gap-1.5">
          <span class="cm-flag" aria-hidden="true"></span>
          {footer.bottom.pride}
        </span>
      </div>
      <p>{footer.bottom.trademark}</p>
    </div>
  </div>
</footer>

<style>
  .logo-light { display: none; }
  :global(.light) .logo-dark { display: none; }
  :global(.light) .logo-light { display: block; }
</style>
