<template>
  <div class="min-h-screen bg-[#07070a] text-white font-sans">
    <!-- Hero Section -->
    <section class="relative pt-16 pb-20 lg:pt-24 lg:pb-28 border-b border-zinc-900 overflow-hidden">
      <div class="absolute top-0 left-1/3 w-[650px] h-[650px] bg-red-600/15 rounded-full blur-[160px] pointer-events-none"></div>
      <div class="absolute bottom-0 right-10 w-[450px] h-[450px] bg-rose-950/20 rounded-full blur-[130px] pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs text-zinc-400 mb-8">
          <NuxtLink to="/fr" class="hover:text-white transition-colors">Accueil</NuxtLink>
          <i class="bi bi-chevron-right text-[10px]"></i>
          <span class="text-red-500 font-bold">Développement Logiciel France &amp; Union Européenne</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-7 space-y-6">
            <h1 class="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.03]">
              Développement Logiciel
              <span class="block bg-gradient-to-r from-red-500 via-rose-500 to-red-600 bg-clip-text text-transparent">
                France &amp; Union Européenne.
              </span>
            </h1>

            <p class="text-zinc-300 text-base sm:text-xl leading-relaxed max-w-2xl">
              Nous concevons des <strong class="text-white">logiciels métier sur mesure, ERP/CRM, plateformes SaaS, bases de données PostgreSQL haute charge et agents IA</strong> pour les entreprises en France et dans les 27 pays de l'Union Européenne. Conformité <strong class="text-white">RGPD</strong> native, hébergement souverain UE et 100% de propriété intellectuelle.
            </p>

            <div class="flex flex-wrap gap-4 pt-2">
              <NuxtLink to="/fr#contact" class="px-7 py-4 rounded-2xl bg-[#E7000B] hover:bg-red-700 text-white font-extrabold text-sm transition-all shadow-xl shadow-red-950/40 inline-flex items-center gap-2">
                <span>Demander un Diagnostic Gratuit</span>
                <i class="bi bi-arrow-right"></i>
              </NuxtLink>
              <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="px-7 py-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-sm transition-all inline-flex items-center gap-2">
                <i class="bi bi-whatsapp text-red-500"></i>
                <span>Parler à un Architecte</span>
              </a>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="p-8 rounded-[32px] bg-[#0e0e14] border border-white/15 shadow-2xl space-y-5">
              <div class="flex items-center gap-2 pb-4 border-b border-white/10">
                <span class="w-3 h-3 rounded-full bg-red-500"></span>
                <span class="w-3 h-3 rounded-full bg-amber-500"></span>
                <span class="w-3 h-3 rounded-full bg-emerald-500"></span>
                <span class="ml-2 text-xs text-zinc-400">codevs-eu://delivery-standards</span>
              </div>
              <ul class="space-y-4 text-sm text-zinc-300">
                <li class="flex items-start gap-3">
                  <i class="bi bi-shield-check text-red-500 text-lg shrink-0"></i>
                  <span><strong class="text-white">Conformité RGPD &amp; Hébergement UE :</strong> AWS Paris (eu-west-3), Francfort (eu-central-1), OVHcloud &amp; Scaleway.</span>
                </li>
                <li class="flex items-start gap-3">
                  <i class="bi bi-clock-history text-red-500 text-lg shrink-0"></i>
                  <span><strong class="text-white">Alignement Horaire Paris (CET/CEST) :</strong> Dailys, revues de sprint et support en direct sur vos horaires.</span>
                </li>
                <li class="flex items-start gap-3">
                  <i class="bi bi-currency-euro text-red-500 text-lg shrink-0"></i>
                  <span><strong class="text-white">Facturation en Euros (SEPA) :</strong> Paiements sécurisés par jalons livrés avec SLA contractuel.</span>
                </li>
                <li class="flex items-start gap-3">
                  <i class="bi bi-code-slash text-red-500 text-lg shrink-0"></i>
                  <span><strong class="text-white">100% Propriété Intellectuelle :</strong> Code source propre livré sur votre GitHub / GitLab sous NDA mutuel.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Engineering Capabilities -->
    <section class="py-20 border-b border-zinc-900 bg-zinc-950/60">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <h2 class="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Ingénierie Logicielle de <span class="text-red-500">Haute Précision</span>
          </h2>
          <p class="text-zinc-400 text-base sm:text-lg mt-4">
            Des architectures robustes conçues pour les exigences réglementaires et de performance du marché français et européen.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="(cap, idx) in capabilities" :key="idx" class="p-7 rounded-3xl bg-[#0e0e14] border border-white/10 hover:border-red-500/40 transition-all space-y-4">
            <div class="w-12 h-12 rounded-2xl bg-red-600/15 border border-red-500/30 flex items-center justify-center text-red-500 text-xl">
              <i :class="cap.icon"></i>
            </div>
            <h3 class="text-xl font-bold text-white">{{ cap.title }}</h3>
            <p class="text-zinc-400 text-sm leading-relaxed">{{ cap.desc }}</p>
          </div>
        </div>

        <!-- Callout Consulting -->
        <div class="mt-12 p-8 rounded-3xl bg-gradient-to-r from-zinc-900 via-zinc-950 to-zinc-900 border border-red-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div class="space-y-2">
            <h3 class="text-2xl font-black text-white">Besoin d'un Audit de Code, d'Optimisation PostgreSQL ou d'un CTO Fractionnel ?</h3>
            <p class="text-zinc-400 text-sm max-w-2xl">
              Nous intervenons également en conseil logiciel en France et en Europe : due diligence technique, sauvetage de systèmes critiques et optimisation de performances.
            </p>
          </div>
          <NuxtLink to="/fr/services/conseil-logiciel" class="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm transition-all">
            <span>Découvrir le Conseil Logiciel</span>
            <i class="bi bi-arrow-right"></i>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Geographic Coverage Hub: France & European Union -->
    <section id="couverture" class="py-20 border-b border-zinc-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-14">
          <h2 class="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Couverture en <span class="text-red-500">France &amp; Union Européenne</span>
          </h2>
          <p class="text-zinc-400 text-base sm:text-lg mt-4">
            Sélectionnez votre ville ou zone géographique pour découvrir nos services dédiés et nos modalités d'intervention.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <NuxtLink
            v-for="region in regions"
            :key="region.slug"
            :to="`/fr/services/developpement-logiciel/${region.slug}`"
            class="group p-7 rounded-3xl bg-[#0e0e14] border border-white/10 hover:border-red-500/50 transition-all hover:-translate-y-1 flex flex-col justify-between space-y-4"
          >
            <div class="space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-black uppercase tracking-wider text-red-500">{{ region.zone }}</span>
                <i class="bi bi-arrow-up-right text-zinc-500 group-hover:text-red-500 transition-colors"></i>
              </div>
              <h3 class="text-2xl font-black text-white group-hover:text-red-400 transition-colors">{{ region.name }}</h3>
              <p class="text-zinc-400 text-sm leading-relaxed">{{ region.desc }}</p>
            </div>
            <span class="text-xs font-bold text-zinc-300 group-hover:text-white">Voir la page dédiée →</span>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const whatsappUrl = 'https://wa.me/573138066800?text=Bonjour%20CODEVS%2C%20je%20souhaite%20discuter%20d%27un%20projet%20de%20d%C3%A9veloppement%20logiciel%20en%20France%20/%20Union%20Europ%C3%A9enne.';

const capabilities = [
  {
    icon: 'bi bi-building-gear',
    title: 'ERP, CRM & Outils Métier Sur Mesure',
    desc: 'Logiciels conçus autour de vos processus réels : facturation, gestion de dossiers, logistique, portails B2B et automatisations.'
  },
  {
    icon: 'bi bi-cloud-check',
    title: 'Plateformes SaaS Multi-Tenant RGPD',
    desc: 'Architecture cloud évolutive (Spring Boot, Nuxt 3, Docker, Kubernetes) hébergée en Union Européenne avec isolation stricte des données.'
  },
  {
    icon: 'bi bi-database-fill-gear',
    title: 'Bases de Données PostgreSQL & Vectorielles',
    desc: 'Modélisation avancée, optimisation de requêtes critiques, réplication haute disponibilité et recherche sémantique pgvector pour l\'IA.'
  },
  {
    icon: 'bi bi-robot',
    title: 'Agents IA & Omnicanalité 24/7',
    desc: 'Agents IA conversationnels et RAG connectés à WhatsApp Cloud API, Slack, ERP et bases documentaires internes.'
  },
  {
    icon: 'bi bi-phone',
    title: 'Applications Mobiles iOS & Android',
    desc: 'Apps natives Swift et cross-platform Flutter haute fluidité, prêtes pour l\'App Store et Google Play.'
  },
  {
    icon: 'bi bi-rocket-takeoff',
    title: 'Lancement de MVPs pour Startups UE',
    desc: 'Prototype interactif en 7 jours et MVP prêt pour la production et les levées de fonds Seed / Série A en 4 à 8 semaines.'
  }
];

const regions = [
  { slug: 'france', zone: 'Couverture Nationale', name: 'France', desc: 'Développement logiciel sur mesure, IA et bases de données conformes RGPD pour toute la France.' },
  { slug: 'union-europeenne', zone: '27 Pays Membres', name: 'Union Européenne', desc: 'Ingénierie logicielle cloud, facturation EUR/SEPA et livraison multi-pays dans toute l\'UE.' },
  { slug: 'paris', zone: 'Île-de-France', name: 'Paris', desc: 'Accompagnement des scaleups, cabinets, FinTechs et grands comptes parisiens.' },
  { slug: 'lyon', zone: 'Auvergne-Rhône-Alpes', name: 'Lyon', desc: 'Logiciels industriels, santé, logistique et plateformes SaaS pour l\'écosystème lyonnais.' },
  { slug: 'marseille', zone: 'Provence-Alpes-Côte d\'Azur', name: 'Marseille', desc: 'Solutions maritimes, logistiques, e-commerce et cloud haute disponibilité en région Sud.' },
  { slug: 'toulouse', zone: 'Occitanie', name: 'Toulouse', desc: 'Ingénierie logicielle haute fiabilité, data & IA pour l\'aérospatiale et la DeepTech.' },
  { slug: 'bordeaux', zone: 'Nouvelle-Aquitaine', name: 'Bordeaux', desc: 'Plateformes SaaS, e-commerce sur mesure et transformation numérique en Nouvelle-Aquitaine.' },
  { slug: 'bruxelles', zone: 'Belgique & Benelux', name: 'Bruxelles', desc: 'Logiciels conformes aux directives européennes, LegalTech et solutions B2B francophones.' },
  { slug: 'geneve', zone: 'Suisse Romande', name: 'Genève', desc: 'Ingénierie logicielle de précision, sécurité avancée et architectures financières pour la Suisse.' }
];

useHead({
  htmlAttrs: { lang: 'fr' },
  title: 'Développement Logiciel Sur Mesure en France & Union Européenne | CODEVS',
  meta: [
    {
      name: 'description',
      content: 'Agence de développement logiciel sur mesure en France et dans l\'Union Européenne. ERP/CRM, SaaS, PostgreSQL et Agents IA conformes RGPD avec 100% de cession IP.'
    },
    { property: 'og:locale', content: 'fr_FR' },
    { property: 'og:url', content: 'https://www.codevs.dev/fr/services/developpement-logiciel' }
  ],
  link: [
    { rel: 'canonical', href: 'https://www.codevs.dev/fr/services/developpement-logiciel' },
    { rel: 'alternate', hreflang: 'fr', href: 'https://www.codevs.dev/fr/services/developpement-logiciel' },
    { rel: 'alternate', hreflang: 'fr-FR', href: 'https://www.codevs.dev/fr/services/developpement-logiciel' },
    { rel: 'alternate', hreflang: 'es', href: 'https://www.codevs.dev/servicios/desarrollo-software' },
    { rel: 'alternate', hreflang: 'en', href: 'https://www.codevs.dev/en/servicios/desarrollo-software' }
  ]
});
</script>
