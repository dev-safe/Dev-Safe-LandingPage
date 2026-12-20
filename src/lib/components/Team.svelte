<script lang="ts">
  import { t, type TeamMember } from '$lib/data/content';
  import BrandIcon, { type Brand } from './BrandIcon.svelte';

  const c = $derived(t());
  const team = $derived(c.team);

  function memberLinks(member: TeamMember): { network: string; brand: Brand; href: string }[] {
    const links: { network: string; brand: Brand; href: string }[] = [
      { network: 'LinkedIn', brand: 'linkedin', href: member.profiles.linkedin }
    ];
    if (member.profiles.github) {
      links.push({ network: 'GitHub', brand: 'github', href: member.profiles.github });
    }
    if (member.profiles.medium) {
      links.push({ network: 'Medium', brand: 'medium', href: member.profiles.medium });
    }
    return links;
  }
</script>

<section id="team" class="py-16 sm:py-24 bg-ds-surface border-t border-ds-border">
  <div class="max-w-6xl mx-auto px-6 w-full">
    <div class="max-w-2xl mb-10 sm:mb-12">
      <h2 class="font-heading text-[1.75rem] sm:text-4xl font-semibold tracking-tight text-ds-fg">
        {team.heading}
      </h2>
      <p class="mt-3 font-body text-ds-fg-muted text-sm sm:text-base leading-relaxed">
        {team.subtitle}
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      {#each team.members as member (member.name)}
        <article class="flex flex-col p-6 bg-ds-bg border border-ds-border rounded-lg">
          <div class="flex items-center gap-4">
            <div class="w-[72px] h-[72px] rounded-lg overflow-hidden shrink-0 border border-ds-border bg-ds-surface flex items-center justify-center font-heading text-xl text-ds-fg">
              {#if member.image}
                <img
                  src={member.image}
                  alt={c.ui.portraitAlt(member.name, member.role)}
                  width="72"
                  height="72"
                  loading="lazy"
                  decoding="async"
                  class="w-full h-full object-cover"
                />
              {:else}
                {member.initials}
              {/if}
            </div>

            <div class="min-w-0">
              <h3 class="font-body text-base font-bold text-ds-fg leading-snug">
                {member.name}
              </h3>
              <p class="font-mono text-xs text-ds-accent mt-0.5">
                {member.role}
              </p>
            </div>
          </div>

          <p class="mt-4 font-body text-sm text-ds-fg-muted leading-relaxed">
            {member.description}
          </p>

          {#if member.certifications}
            <p class="mt-3 font-mono text-xs text-ds-accent-2">
              {team.certificationsLabel}: {member.certifications}
            </p>
          {/if}

          <div class="mt-auto pt-5 flex flex-col gap-4">
            <ul class="flex flex-wrap gap-1.5">
              {#each member.tags as tag (tag)}
                <li class="px-2 py-0.5 bg-ds-surface border border-ds-border rounded text-[11px] font-mono text-ds-fg-muted">
                  {tag}
                </li>
              {/each}
            </ul>

            <div class="flex gap-2 pt-3 border-t border-ds-border">
              {#each memberLinks(member) as profile (profile.brand)}
                <a
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label={c.ui.profileLabel(member.name, profile.network)}
                  title={profile.network}
                  class="w-8 h-8 flex items-center justify-center rounded-md border border-ds-border bg-ds-surface text-ds-fg-muted hover:text-ds-accent hover:border-ds-accent/60 transition-colors"
                >
                  <BrandIcon name={profile.brand} class="w-4 h-4" />
                </a>
              {/each}
            </div>
          </div>
        </article>
      {/each}
    </div>

    <div class="mt-8 rounded-lg border border-ds-border bg-ds-bg p-6 sm:p-8">
      <p class="font-mono text-xs uppercase tracking-wider text-ds-accent mb-5">
        {team.ethos.eyebrow}
      </p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        {#each team.ethos.pillars as pillar (pillar.title)}
          <div>
            <h3 class="font-body text-sm sm:text-base font-bold text-ds-fg leading-snug">
              {pillar.title}
            </h3>
            <p class="mt-1.5 font-body text-sm text-ds-fg-muted leading-relaxed">
              {pillar.text}
            </p>
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>
