<template>
  <div class="min-h-screen bg-[#07070a] text-white font-sans">
    <section class="relative pt-16 pb-20 lg:pt-24 lg:pb-28 border-b border-zinc-900 overflow-hidden">
      <div class="absolute top-0 left-1/3 w-[650px] h-[650px] bg-red-600/15 rounded-full blur-[160px] pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs text-zinc-400 mb-8">
          <NuxtLink to="/fr" class="hover:text-white transition-colors">Accueil</NuxtLink>
          <i class="bi bi-chevron-right text-[10px]"></i>
          <span class="text-red-500 font-bold">Conseil Logiciel &amp; Audit IT (France / UE)</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-7 space-y-6">
            <h1 class="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.03]">
              Conseil Logiciel
              <span class="block bg-gradient-to-r from-red-500 via-rose-500 to-red-600 bg-clip-text text-transparent">
                &amp; Audit d'Architecture.
              </span>
            </h1>

            <p class="text-zinc-300 text-base sm:text-xl leading-relaxed max-w-2xl">
              Audit de code, optimisation de bases de données PostgreSQL critiques, <strong class="text-white">Due Diligence technique</strong> et accompagnement <strong class="text-white">CTO Fractionnel</strong> pour les startups, PME et ETI en <strong class="text-white">France et dans l'Union Européenne</strong>.
            </p>

            <div class="flex flex-wrap gap-4 pt-2">
              <NuxtLink to="/fr#contact" class="px-7 py-4 rounded-2xl bg-[#E7000B] hover:bg-red-700 text-white font-extrabold text-sm transition-all shadow-xl shadow-red-950/40 inline-flex items-center gap-2">
                <span>Réserver un Audit Technique</span>
                <i class="bi bi-arrow-right"></i>
              </NuxtLink>
              <NuxtLink to="/fr/services/developpement-logiciel" class="px-7 py-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-sm transition-all inline-flex items-center gap-2">
                <span>Voir le Développement Logiciel</span>
              </NuxtLink>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="p-8 rounded-[32px] bg-[#0e0e14] border border-white/15 shadow-2xl space-y-5">
              <div class="flex items-center gap-2 pb-4 border-b border-white/10">
                <span class="w-3 h-3 rounded-full bg-red-500"></span>
                <span class="w-3 h-3 rounded-full bg-amber-500"></span>
                <span class="w-3 h-3 rounded-full bg-emerald-500"></span>
                <span class="ml-2 text-xs text-zinc-400">codevs-advisory://eu-audit</span>
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div class="p-4 rounded-2xl bg-black/50 border border-white/10">
                  <div class="text-2xl font-black text-red-500">-60%</div>
                  <div class="text-xs text-zinc-400 mt-1">Latence SQL moyenne après tuning</div>
                </div>
                <div class="p-4 rounded-2xl bg-black/50 border border-white/10">
                  <div class="text-2xl font-black text-white">RGPD</div>
                  <div class="text-xs text-zinc-400 mt-1">Audit sécurité &amp; souveraineté UE</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-20 bg-zinc-950/60">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="(item, idx) in advisoryLines" :key="idx" class="p-7 rounded-3xl bg-[#0e0e14] border border-white/10 hover:border-red-500/40 transition-all space-y-4">
            <div class="w-12 h-12 rounded-2xl bg-red-600/15 border border-red-500/30 flex items-center justify-center text-red-500 text-xl">
              <i :class="item.icon"></i>
            </div>
            <h2 class="text-xl font-bold text-white">{{ item.title }}</h2>
            <p class="text-zinc-400 text-sm leading-relaxed">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const advisoryLines = [
  {
    icon: 'bi bi-search',
    title: 'Audit de Code & Architecture',
    desc: 'Évaluation complète de la dette technique, de la sécurité applicative, de la maintenabilité et des goulots d\'étranglement.'
  },
  {
    icon: 'bi bi-database-fill-gear',
    title: 'Optimisation PostgreSQL & SQL',
    desc: 'Analyse des plans d\'exécution (EXPLAIN ANALYZE), indexation avancée, partitionnement et élimination des requêtes lentes.'
  },
  {
    icon: 'bi bi-person-badge',
    title: 'CTO Fractionnel (France & UE)',
    desc: 'Un directeur technique senior dans votre comité de direction pour piloter votre roadmap, vos choix cloud et vos recrutements.'
  },
  {
    icon: 'bi bi-life-preserver',
    title: 'Sauvetage de Projets Logiciels',
    desc: 'Reprise rapide de systèmes bloqués ou mal livrés par d\'anciens prestataires avec plan de stabilisation chiffré.'
  },
  {
    icon: 'bi bi-shield-lock',
    title: 'Conformité RGPD & Cloud Souverain',
    desc: 'Mise en conformité technique RGPD, chiffrement, migration vers AWS Paris / Francfort, OVHcloud ou Scaleway.'
  },
  {
    icon: 'bi bi-graph-up',
    title: 'Due Diligence Technique VC / M&A',
    desc: 'Rapport indépendant d\'évaluation technologique pour investisseurs, fonds européens et fondateurs en phase de levée.'
  }
];

useHead({
  htmlAttrs: { lang: 'fr' },
  title: 'Conseil Logiciel, Audit IT & CTO Fractionnel — France & Union Européenne | CODEVS',
  meta: [
    {
      name: 'description',
      content: 'Conseil en ingénierie logicielle, audit de code, optimisation PostgreSQL et CTO fractionnel pour les entreprises en France et dans l\'Union Européenne.'
    },
    { property: 'og:locale', content: 'fr_FR' },
    { property: 'og:url', content: 'https://www.codevs.dev/fr/services/conseil-logiciel' }
  ],
  link: [
    { rel: 'canonical', href: 'https://www.codevs.dev/fr/services/conseil-logiciel' },
    { rel: 'alternate', hreflang: 'fr', href: 'https://www.codevs.dev/fr/services/conseil-logiciel' },
    { rel: 'alternate', hreflang: 'es', href: 'https://www.codevs.dev/servicios/consultoria-software' },
    { rel: 'alternate', hreflang: 'en', href: 'https://www.codevs.dev/en/servicios/consultoria-software' }
  ]
});
</script>
