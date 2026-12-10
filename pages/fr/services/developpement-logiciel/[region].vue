<template>
  <div class="min-h-screen bg-[#07070a] text-white font-sans">
    <section class="relative pt-16 pb-20 lg:pt-24 lg:pb-28 border-b border-zinc-900 overflow-hidden">
      <div class="absolute top-0 left-1/3 w-[650px] h-[650px] bg-red-600/15 rounded-full blur-[160px] pointer-events-none"></div>
      <div class="absolute bottom-0 right-10 w-[450px] h-[450px] bg-rose-950/20 rounded-full blur-[130px] pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-2 text-xs text-zinc-400 mb-8">
          <NuxtLink to="/fr" class="hover:text-white transition-colors">Accueil</NuxtLink>
          <i class="bi bi-chevron-right text-[10px]"></i>
          <NuxtLink to="/fr/services/developpement-logiciel" class="hover:text-white transition-colors">Développement Logiciel</NuxtLink>
          <i class="bi bi-chevron-right text-[10px]"></i>
          <span class="text-red-500 font-bold">{{ regionData.name }}</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-7 space-y-6">
            <h1 class="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.03]">
              {{ regionData.h1Prefix }}
              <span class="block bg-gradient-to-r from-red-500 via-rose-500 to-red-600 bg-clip-text text-transparent">
                {{ regionData.h1Highlight }}
              </span>
            </h1>

            <p class="text-zinc-300 text-base sm:text-xl leading-relaxed max-w-2xl">
              {{ regionData.intro }}
            </p>

            <div class="flex flex-wrap gap-4 pt-2">
              <NuxtLink to="/fr#contact" class="px-7 py-4 rounded-2xl bg-[#E7000B] hover:bg-red-700 text-white font-extrabold text-sm transition-all shadow-xl shadow-red-950/40 inline-flex items-center gap-2">
                <span>Chiffrer Mon Projet à {{ regionData.shortName }}</span>
                <i class="bi bi-arrow-right"></i>
              </NuxtLink>
              <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="px-7 py-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-sm transition-all inline-flex items-center gap-2">
                <i class="bi bi-whatsapp text-red-500"></i>
                <span>WhatsApp Architecte</span>
              </a>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="p-8 rounded-[32px] bg-[#0e0e14] border border-white/15 shadow-2xl space-y-5">
              <div class="flex items-center gap-2 pb-4 border-b border-white/10">
                <span class="w-3 h-3 rounded-full bg-red-500"></span>
                <span class="w-3 h-3 rounded-full bg-amber-500"></span>
                <span class="w-3 h-3 rounded-full bg-emerald-500"></span>
                <span class="ml-2 text-xs text-zinc-400">codevs://{{ slug }}</span>
              </div>
              <div class="space-y-3">
                <div class="text-xs font-bold uppercase tracking-wider text-red-500">Garanties {{ regionData.name }}</div>
                <ul class="space-y-3 text-sm text-zinc-300">
                  <li v-for="(benefit, idx) in regionData.benefits" :key="idx" class="flex items-start gap-2.5">
                    <i class="bi bi-check-circle-fill text-red-500 mt-0.5 shrink-0"></i>
                    <span>{{ benefit }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sectors Served -->
    <section class="py-20 border-b border-zinc-900 bg-zinc-950/60">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl mb-14">
          <h2 class="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Secteurs clés accompagnés — <span class="text-red-500">{{ regionData.name }}</span>
          </h2>
          <p class="text-zinc-400 text-base sm:text-lg mt-4">
            Nos architectes seniors conçoivent des solutions sur mesure conformes RGPD adaptées aux exigences de votre marché.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="(sector, sIdx) in regionData.sectors" :key="sIdx" class="p-7 rounded-3xl bg-[#0e0e14] border border-white/10 hover:border-red-500/40 transition-all space-y-3">
            <i :class="sector.icon" class="text-2xl text-red-500 block"></i>
            <h3 class="text-xl font-bold text-white">{{ sector.title }}</h3>
            <p class="text-zinc-400 text-sm leading-relaxed">{{ sector.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Other European Regions -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 class="text-xl font-black text-white mb-6">Autres zones couvertes en France &amp; Union Européenne</h3>
        <div class="flex flex-wrap gap-3">
          <NuxtLink
            v-for="r in otherRegions"
            :key="r.slug"
            :to="`/fr/services/developpement-logiciel/${r.slug}`"
            class="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-red-600 border border-white/10 text-xs font-bold text-zinc-200 hover:text-white transition-all"
          >
            {{ r.name }}
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const slug = computed(() => String(route.params.region || 'france').toLowerCase());

const regionsMap = {
  france: {
    name: 'France',
    shortName: 'France',
    h1Prefix: 'Développement Logiciel',
    h1Highlight: 'Sur Mesure en France.',
    intro: 'CODEVS accompagne les startups, PME, ETI et grands groupes partout en France : logiciels métier ERP/CRM, plateformes SaaS, optimisation PostgreSQL et agents IA 24/7 conformes RGPD avec facturation en Euros.',
    benefits: [
      'Conformité RGPD native & hébergement souverain (AWS Paris, OVHcloud, Scaleway)',
      'Synchronisation quotidienne sur l\'heure de Paris (CET / CEST)',
      'Facturation transparente en Euros (€) par virement SEPA selon jalons',
      '100% de cession de propriété intellectuelle & NDA mutuel'
    ],
    sectors: [
      { icon: 'bi bi-rocket-takeoff', title: 'Startups & French Tech', desc: 'MVPs rapides, architectures SaaS multi-tenant et due diligence technique pour levées de fonds.' },
      { icon: 'bi bi-briefcase', title: 'LegalTech, Finance & Conseil', desc: 'ERP/CRM métier, gestion documentaire sécurisée et agents IA conformes aux règles européennes.' },
      { icon: 'bi bi-boxes', title: 'Industrie, Retail & Logistique', desc: 'Systèmes d\'inventaire temps réel, connecteurs ERP et automatisation des flux opérationnels.' }
    ]
  },
  'union-europeenne': {
    name: 'Union Européenne',
    shortName: 'l\'Union Européenne',
    h1Prefix: 'Ingénierie Logicielle',
    h1Highlight: 'pour l\'Union Européenne.',
    intro: 'Nous déployons des plateformes cloud, des architectures de bases de données haute concurrence et des agents IA dans les 27 États membres de l\'Union Européenne, avec une rigueur absolue sur le RGPD et la sécurité.',
    benefits: [
      'Déploiement multi-régions UE (Paris, Francfort, Dublin, Amsterdam)',
      'Architecture multilingue (FR / EN / ES / DE) prête pour l\'expansion européenne',
      'Conformité RGPD, DPA contractuel et chiffrement de bout en bout',
      'Équipes seniors alignées sur le fuseau horaire européen (CET/CEST)'
    ],
    sectors: [
      { icon: 'bi bi-globe-europe-africa', title: 'Scaleups Pan-Européennes', desc: 'Plateformes B2B/B2C conçues pour absorber des pics de trafic dans toute l\'Europe.' },
      { icon: 'bi bi-shield-check', title: 'Secteurs Réglementés (FinTech / HealthTech)', desc: 'Sécurité applicative, auditabilité complète et isolation stricte des données sensibles.' },
      { icon: 'bi bi-cpu', title: 'IA & Automatisation d\'Entreprise', desc: 'Agents IA RAG, bases vectorielles pgvector et intégrations APIs critiques.' }
    ]
  },
  paris: {
    name: 'Paris & Île-de-France',
    shortName: 'Paris',
    h1Prefix: 'Agence Développement',
    h1Highlight: 'Logiciel & IA — Paris.',
    intro: 'Accélérez votre roadmap produit à Paris et en Île-de-France avec nos architectes logiciels seniors. Plateformes SaaS, FinTech, LegalTech et bases de données haute performance livrées sans compromis.',
    benefits: [
      'Hébergement cloud AWS Paris (eu-west-3) ou OVHcloud pour une latence minimale',
      'Prototype interactif & modèle de base de données livrés en 7 jours',
      'Sprints agiles hebdomadaires synchronisés avec vos équipes parisiennes',
      'Code 100% propriétaire auditable par les fonds VC et investisseurs'
    ],
    sectors: [
      { icon: 'bi bi-bank', title: 'FinTech & Services Financiers', desc: 'Architectures transactionnelles haute fiabilité, PostgreSQL optimisé et APIs sécurisées.' },
      { icon: 'bi bi-building', title: 'Sièges Sociaux & ETI', desc: 'Modernisation d\'ERP legacy, portails clients et automatisations IA métier.' },
      { icon: 'bi bi-stars', title: 'Startups Station F & Scaleups', desc: 'Développement rapide de MVPs et renfort d\'architectes seniors.' }
    ]
  },
  lyon: {
    name: 'Lyon',
    shortName: 'Lyon',
    h1Prefix: 'Développement Logiciel',
    h1Highlight: 'Sur Mesure — Lyon.',
    intro: 'Partenaire technologique des entreprises industrielles, HealthTech, logistiques et startups de Lyon et d\'Auvergne-Rhône-Alpes. Architectures sur mesure, bases de données critiques et agents IA.',
    benefits: [
      'Ingénierie robuste pour l\'industrie, la santé et le B2B',
      'Conformité RGPD et hébergement des données en France / UE',
      'Paiements par jalons vérifiables en Euros (€)',
      'Support direct par des architectes seniors'
    ],
    sectors: [
      { icon: 'bi bi-gear-wide-connected', title: 'Industrie 4.0 & Logistique', desc: 'ERP de production, suivi temps réel et tableaux de bord analytiques.' },
      { icon: 'bi bi-heart-pulse', title: 'HealthTech & Biotech', desc: 'Plateformes sécurisées de gestion de données et portails praticiens.' },
      { icon: 'bi bi-graph-up-arrow', title: 'SaaS B2B & E-Commerce', desc: 'Applications web ultra-rapides Nuxt 3 et microservices Spring Boot.' }
    ]
  },
  marseille: {
    name: 'Marseille',
    shortName: 'Marseille',
    h1Prefix: 'Ingénierie Logicielle',
    h1Highlight: '& Cloud — Marseille.',
    intro: 'Solutions logicielles sur mesure pour le bassin Marseille-Provence : logistique portuaire, commerce international, tourisme digital et plateformes SaaS haute disponibilité.',
    benefits: [
      'Systèmes distribués haute disponibilité 99.9% SLA',
      'Intégration d\'APIs logistiques, ERP et passerelles de paiement',
      'Conformité RGPD et cession complète de propriété intellectuelle',
      'Livraison rapide avec prototype en 7 jours'
    ],
    sectors: [
      { icon: 'bi bi-truck', title: 'Transport & Logistique Maritime', desc: 'Traçabilité en temps réel, automatisation documentaire et portails partenaires.' },
      { icon: 'bi bi-shop', title: 'Commerce & Distribution', desc: 'Plateformes e-commerce sur mesure et omnicanalité WhatsApp IA.' },
      { icon: 'bi bi-cloud-arrow-up', title: 'Startups & Digital Sud', desc: 'MVPs scalables et applications mobiles Flutter / iOS.' }
    ]
  },
  toulouse: {
    name: 'Toulouse',
    shortName: 'Toulouse',
    h1Prefix: 'Logiciel Critique & IA',
    h1Highlight: 'Sur Mesure — Toulouse.',
    intro: 'Ingénierie logicielle de haute rigueur pour les entreprises DeepTech, aéronautiques, data et SaaS de Toulouse et d\'Occitanie.',
    benefits: [
      'Architecture logicielle propre, testée et documentée',
      'Maîtrise avancée de PostgreSQL, Python IA, Java Spring Boot et Nuxt 3',
      'Respect strict de la confidentialité (NDA mutuel & RGPD)',
      'Synchronisation quotidienne sur le fuseau horaire français'
    ],
    sectors: [
      { icon: 'bi bi-cpu', title: 'DeepTech & Data Engineering', desc: 'Pipelines de données haute performance et moteurs analytiques.' },
      { icon: 'bi bi-airplane', title: 'Écosystème Industriel & Aéro', desc: 'Outils internes sécurisés, gestion de conformité et portails fournisseurs.' },
      { icon: 'bi bi-robot', title: 'Agents IA & RAG Métier', desc: 'Recherche intelligente sur documentation technique volumineuse.' }
    ]
  },
  bordeaux: {
    name: 'Bordeaux',
    shortName: 'Bordeaux',
    h1Prefix: 'Développement Logiciel',
    h1Highlight: '& SaaS — Bordeaux.',
    intro: 'Conception de plateformes web, logiciels métier, applications mobiles et agents IA pour les PME, négoce, e-commerce et startups de Bordeaux et Nouvelle-Aquitaine.',
    benefits: [
      'Performance Core Web Vitals sub-seconde et SEO technique #1',
      'Automatisation des ventes et du support client 24/7 par IA',
      'Facturation EUR / SEPA et accompagnement de proximité à distance',
      '100% code source propriétaire'
    ],
    sectors: [
      { icon: 'bi bi-bag-check', title: 'E-Commerce & WineTech', desc: 'Portails B2B/B2C sur mesure, gestion des stocks et intégrations ERP.' },
      { icon: 'bi bi-laptop', title: 'Startups SaaS', desc: 'Développement full-stack évolutif prêt pour la croissance européenne.' },
      { icon: 'bi bi-chat-dots', title: 'Omnicanalité & CRM', desc: 'Centralisation WhatsApp, web et CRM avec qualification IA.' }
    ]
  },
  bruxelles: {
    name: 'Bruxelles & Belgique',
    shortName: 'Bruxelles',
    h1Prefix: 'Ingénierie Logicielle',
    h1Highlight: 'UE — Bruxelles.',
    intro: 'CODEVS accompagne les entreprises, cabinets juridiques et organisations internationales de Bruxelles et de Belgique dans la création de logiciels sur mesure, plateformes multilingues et solutions IA conformes RGPD.',
    benefits: [
      'Architectures multilingues (FR / NL / EN) natives',
      'Conformité rigoureuse aux normes européennes et RGPD',
      'Facturation européenne en Euros (SEPA)',
      'Prototype interactif et architecture livrés sous 7 jours'
    ],
    sectors: [
      { icon: 'bi bi-building-check', title: 'LegalTech & Affaires Européennes', desc: 'Gestion documentaire, portails sécurisés et agents IA d\'analyse.' },
      { icon: 'bi bi-diagram-3', title: 'PME & Services B2B', desc: 'ERP/CRM sur mesure et automatisation des processus internes.' },
      { icon: 'bi bi-shield-lock', title: 'Cloud & Bases de Données', desc: 'Optimisation PostgreSQL et migration cloud souverain UE.' }
    ]
  },
  geneve: {
    name: 'Genève & Suisse Romande',
    shortName: 'Genève',
    h1Prefix: 'Développement Logiciel',
    h1Highlight: 'de Précision — Genève.',
    intro: 'Solutions logicielles sur mesure, sécurité applicative avancée et optimisation de bases de données pour les entreprises, cabinets et scaleups de Genève et de Suisse romande.',
    benefits: [
      'Standards de sécurité bancaire, chiffrement et NDA strict',
      'Conformité RGPD et LPD suisse intégrée dès l\'architecture',
      'Qualité d\'ingénierie senior sans surcoût structurel',
      '100% de propriété intellectuelle sur le code livré'
    ],
    sectors: [
      { icon: 'bi bi-safe', title: 'Finance, WealthTech & Juridique', desc: 'Plateformes sécurisées, auditabilité complète et bases SQL haute fiabilité.' },
      { icon: 'bi bi-globe', title: 'Organisations Internationales', desc: 'Portails multilingues haute disponibilité et gestion de flux complexes.' },
      { icon: 'bi bi-lightning-charge', title: 'Startups & Innovation Romande', desc: 'MVPs rapides, apps mobiles et intégrations IA.' }
    ]
  }
};

const regionData = computed(() => regionsMap[slug.value] || regionsMap.france);
const otherRegions = computed(() =>
  Object.entries(regionsMap)
    .filter(([key]) => key !== slug.value)
    .map(([key, val]) => ({ slug: key, name: val.name }))
);

const whatsappUrl = computed(() =>
  `https://wa.me/573138066800?text=${encodeURIComponent(`Bonjour CODEVS, je vous contacte pour un projet de développement logiciel (${regionData.value.name}).`)}`
);

useHead(() => ({
  htmlAttrs: { lang: 'fr' },
  title: `Développement Logiciel Sur Mesure — ${regionData.value.name} | CODEVS`,
  meta: [
    {
      name: 'description',
      content: `${regionData.value.intro}`
    },
    { property: 'og:locale', content: 'fr_FR' },
    { property: 'og:url', content: `https://www.codevs.dev/fr/services/developpement-logiciel/${slug.value}` }
  ],
  link: [
    { rel: 'canonical', href: `https://www.codevs.dev/fr/services/developpement-logiciel/${slug.value}` }
  ]
}));
</script>
