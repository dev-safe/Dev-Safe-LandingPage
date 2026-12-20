<script lang="ts">
  import Navbar from '$lib/components/Navbar.svelte';
  import Hero from '$lib/components/Hero.svelte';
  import Services from '$lib/components/Services.svelte';
  import ProjectShowcase from '$lib/components/ProjectShowcase.svelte';
  import Team from '$lib/components/Team.svelte';
  import ProcessAndModels from '$lib/components/ProcessAndModels.svelte';
  import HomeFaq from '$lib/components/HomeFaq.svelte';
  import CTABanner from '$lib/components/CTABanner.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import Seo from '$lib/components/Seo.svelte';
  import { t } from '$lib/data/content';
  import { homeJsonLd } from '$lib/seo/schema';

  const c = $derived(t());
</script>

<Seo title={c.seo.title} description={c.seo.description} path="/" lang={c.meta.lang} jsonLd={homeJsonLd(c)} />

<Navbar />
<main>
  <Hero />
  <Services />
  <ProjectShowcase />
  <Team />
  <ProcessAndModels />
  <HomeFaq />
  <CTABanner />
</main>
<Footer />
