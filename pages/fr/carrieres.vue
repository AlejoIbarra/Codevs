<template>
  <div class="min-h-screen bg-[#07070a] text-white pt-10 pb-24 relative overflow-hidden">
    <!-- Ambient High-Tech Glow -->
    <div class="absolute top-10 -left-40 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[170px] pointer-events-none"></div>
    <div class="absolute bottom-20 -right-40 w-[600px] h-[600px] bg-red-700/10 rounded-full blur-[180px] pointer-events-none"></div>

    <div class="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
      <!-- Breadcrumb Navigation -->
      <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs text-zinc-400 mb-6">
        <NuxtLink to="/fr" class="hover:text-white transition-colors">Accueil</NuxtLink>
        <i class="bi bi-chevron-right text-[10px]"></i>
        <span class="text-red-500 font-bold">Carrières &amp; Studios d'Ingénierie</span>
      </nav>

      <!-- Integrated Careers Core Component (Auto-detects /fr) -->
      <CareersSection />

      <!-- Transparent Hiring Roadmap -->
      <section class="mt-20 pt-16 border-t border-white/10">
        <div class="max-w-3xl mb-12">
          <h2 class="text-3xl sm:text-4xl font-black text-white">Notre Processus de Recrutement Rapide &amp; Transparent</h2>
          <p class="text-zinc-400 text-sm sm:text-base mt-2">
            Nous respectons votre temps. Pas de processus bureaucratique sur 8 semaines : notre recrutement dure entre 3 et 7 jours ouvrés et vous échangez directement avec nos architectes logiciels principaux.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="p-6 rounded-2xl bg-[#0e0e14] border border-white/10 space-y-3 hover:border-red-500/40 transition">
            <div class="text-red-500 font-black text-2xl">01</div>
            <h3 class="text-white font-bold text-lg">Revue du CV &amp; Code</h3>
            <p class="text-zinc-400 text-xs leading-relaxed">
              Nos architectes techniques analysent votre CV, votre GitHub ou votre portfolio sous 48 heures ouvrées.
            </p>
          </div>

          <div class="p-6 rounded-2xl bg-[#0e0e14] border border-white/10 space-y-3 hover:border-red-500/40 transition">
            <div class="text-red-500 font-black text-2xl">02</div>
            <h3 class="text-white font-bold text-lg">Échange Technique (30 min)</h3>
            <p class="text-zinc-400 text-xs leading-relaxed">
              Discussion directe sur votre architecture, vos choix de bases de données et vos projets en production.
            </p>
          </div>

          <div class="p-6 rounded-2xl bg-[#0e0e14] border border-white/10 space-y-3 hover:border-red-500/40 transition">
            <div class="text-red-500 font-black text-2xl">03</div>
            <h3 class="text-white font-bold text-lg">Cas Pratique Réel</h3>
            <p class="text-zinc-400 text-xs leading-relaxed">
              Un atelier d'architecture concret sur un cas métier réel (zéro exercice théorique déconnecté du terrain).
            </p>
          </div>

          <div class="p-6 rounded-2xl bg-[#0e0e14] border border-white/10 space-y-3 hover:border-red-500/40 transition">
            <div class="text-red-500 font-black text-2xl">04</div>
            <h3 class="text-white font-bold text-lg">Offre &amp; Onboarding</h3>
            <p class="text-zinc-400 text-xs leading-relaxed">
              Proposition contractuelle transparente, télétravail 100% et intégration immédiate sur nos projets France, UE &amp; Amériques.
            </p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import CareersSection from '~/components/CareersSection.vue';

useHead({
  htmlAttrs: { lang: 'fr' },
  title: 'Carrières & Recrutement | Rejoindre CODEVS — France & Union Européenne',
  meta: [
    {
      name: 'description',
      content: 'Rejoignez les studios d\'ingénierie CODEVS. Postes ouverts en télétravail pour Architectes Full-Stack, Ingénieurs PostgreSQL, Experts IA et Designers Produit sur des projets en France, dans l\'UE et aux États-Unis.'
    },
    {
      name: 'keywords',
      content: 'carrières codevs, recrutement développeur senior france, emploi architecte logiciel télétravail, ingénieur ia remote europe, offres emploi tech codevs'
    },
    { property: 'og:locale', content: 'fr_FR' },
    { property: 'og:title', content: 'Carrières & Recrutement | CODEVS Engineering Studios' },
    { property: 'og:description', content: 'Concevez des plateformes cloud haute concurrence et des agents IA autonomes avec CODEVS.' },
    { property: 'og:url', content: 'https://www.codevs.dev/fr/carrieres' }
  ],
  link: [
    { rel: 'canonical', href: 'https://www.codevs.dev/fr/carrieres' },
    { rel: 'alternate', hreflang: 'fr', href: 'https://www.codevs.dev/fr/carrieres' },
    { rel: 'alternate', hreflang: 'fr-FR', href: 'https://www.codevs.dev/fr/carrieres' },
    { rel: 'alternate', hreflang: 'es', href: 'https://www.codevs.dev/carreras' },
    { rel: 'alternate', hreflang: 'en', href: 'https://www.codevs.dev/en/careers' },
    { rel: 'alternate', hreflang: 'x-default', href: 'https://www.codevs.dev/carreras' }
  ]
});
</script>
