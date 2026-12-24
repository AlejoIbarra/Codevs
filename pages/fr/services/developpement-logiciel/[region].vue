<template>
  <div class="min-h-screen bg-black text-white font-sans">
    <!-- 1. Hero Section (Dark Resend) -->
    <section class="relative pt-20 pb-20 lg:pt-24 lg:pb-24 border-b border-white/[0.08] overflow-hidden bg-black">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-2 text-xs text-zinc-500 mb-8">
          <NuxtLink to="/fr" class="hover:text-white transition-colors">Accueil</NuxtLink>
          <i class="bi bi-chevron-right text-[10px]"></i>
          <NuxtLink to="/fr/services/developpement-logiciel" class="hover:text-white transition-colors">Développement Logiciel</NuxtLink>
          <i class="bi bi-chevron-right text-[10px]"></i>
          <span class="text-[#E7000B] font-semibold">{{ regionData.name }}</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div class="lg:col-span-7 space-y-6">
            <div class="resend-badge">
              <span class="w-1.5 h-1.5 rounded-full bg-[#E7000B]"></span>
              <span>CODEVS // {{ regionData.name }} &amp; Union Européenne</span>
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] text-white">
              {{ regionData.h1Prefix }}
              <span class="block text-[#E7000B]">
                {{ regionData.h1Highlight }}
              </span>
            </h1>

            <p class="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-2xl">
              {{ regionData.intro }}
            </p>

            <div class="flex flex-wrap gap-3 pt-2">
              <NuxtLink to="/fr#contact" class="resend-btn-brand group">
                <span>Chiffrer Mon Projet à {{ regionData.shortName }}</span>
                <i class="bi bi-arrow-right text-xs group-hover:translate-x-0.5 transition-transform"></i>
              </NuxtLink>
              <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="resend-btn-primary">
                <i class="bi bi-whatsapp text-sm text-[#E7000B]"></i>
                <span>WhatsApp Architecte</span>
              </a>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="resend-card p-3 shadow-2xl space-y-4 group">
              <div class="resend-hairline-top"></div>
              <div class="flex items-center justify-between px-2 pb-2 border-b border-white/[0.08] gap-2">
                <div class="flex items-center gap-1.5 shrink-0">
                  <span class="w-2.5 h-2.5 rounded-full bg-[#E7000B]"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-zinc-700"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-zinc-800"></span>
                </div>
                <div class="flex items-center gap-1 bg-black p-0.5 rounded-lg border border-white/[0.08]">
                  <button
                    v-for="tab in frPreviewTabs"
                    :key="tab.id"
                    @click="activePreviewTab = tab.id"
                    class="px-2.5 py-1 rounded-md text-[10px] font-semibold transition-colors cursor-pointer"
                    :class="activePreviewTab === tab.id ? 'bg-[#E7000B] text-white' : 'text-zinc-400 hover:text-white'"
                  >
                    {{ tab.label }}
                  </button>
                </div>
                <span class="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 shrink-0">RGPD</span>
              </div>

              <!-- Tab 1: Dashboard Preview -->
              <div v-if="activePreviewTab === 'ui'" class="relative rounded-xl overflow-hidden border border-white/[0.06] bg-zinc-950 h-44">
                <img src="/assets/img/projects/sin-huellas-dossier.jpg" alt="Architecture Logicielle CODEVS France et UE" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div class="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px]">
                  <span class="text-white font-semibold">Cloud Souverain UE • AWS Paris / OVH</span>
                  <span class="px-2 py-0.5 rounded-full bg-[#E7000B] text-white font-bold text-[10px]">100% IP</span>
                </div>
              </div>

              <!-- Tab 2: Architecture & RGPD Config -->
              <div v-else class="rounded-xl bg-black border border-white/[0.06] p-4 h-44 flex flex-col justify-between font-mono text-[11px] overflow-hidden">
                <div class="space-y-1 text-zinc-300">
                  <div class="text-zinc-500">// eu-sovereign.config.ts</div>
                  <div>region: <span class="text-emerald-400">'eu-west-3 (Paris)'</span>,</div>
                  <div>compliance: <span class="text-emerald-400">'RGPD + DPA + SEPA'</span>,</div>
                  <div>database: <span class="text-amber-300">'PostgreSQL + pgvector'</span>,</div>
                  <div>ownership: <span class="text-[#E7000B]">'100% Client IP'</span></div>
                </div>
                <div class="text-[10px] font-sans text-emerald-400 font-semibold">✓ Prêt pour l'audit technique</div>
              </div>

              <div class="px-2 pb-2 space-y-2.5">
                <div class="text-[11px] font-bold uppercase tracking-wider text-[#E7000B]">Garanties {{ regionData.name }}</div>
                <ul class="space-y-2 text-xs text-zinc-300">
                  <li v-for="(benefit, idx) in regionData.benefits" :key="idx" class="flex items-start gap-2">
                    <i class="bi bi-check-circle-fill text-[#E7000B] mt-0.5 shrink-0"></i>
                    <span>{{ benefit }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Secteurs Clés & 6 Expertises Techniques Déployées (Light Contrast #FAFAFA) -->
    <section class="py-20 lg:py-24 border-b border-zinc-200 bg-[#FAFAFA] text-zinc-950">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div>
          <div class="max-w-3xl mb-12">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-zinc-200 text-xs font-semibold text-zinc-700 mb-4">
              <span class="w-1.5 h-1.5 rounded-full bg-[#E7000B]"></span>
              <span>Secteurs &amp; Cas d'Usage</span>
            </div>
            <h2 class="text-3xl sm:text-5xl font-extrabold text-zinc-950 tracking-tight">
              Secteurs clés accompagnés — <span class="text-[#E7000B]">{{ regionData.name }}</span>
            </h2>
            <p class="text-zinc-600 text-base sm:text-lg mt-4">
              Nos architectes seniors conçoivent des solutions sur mesure conformes RGPD adaptées aux exigences réglementaires et économiques de votre marché.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div v-for="(sector, sIdx) in regionData.sectors" :key="sIdx" class="p-7 rounded-2xl bg-white border border-zinc-200 hover:border-zinc-400 shadow-sm transition-colors space-y-3">
              <div class="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-[#E7000B]">
                <i :class="sector.icon" class="text-xl"></i>
              </div>
              <h3 class="text-xl font-bold text-zinc-950">{{ sector.title }}</h3>
              <p class="text-zinc-600 text-sm leading-relaxed">{{ sector.desc }}</p>
            </div>
          </div>
        </div>

        <!-- 6 Expertises Techniques -->
        <div class="pt-8 border-t border-zinc-200">
          <div class="max-w-3xl mb-10">
            <h3 class="text-2xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
              Solutions logicielles livrées en <span class="text-[#E7000B]">{{ regionData.name }}</span>
            </h3>
            <p class="text-zinc-600 text-sm sm:text-base mt-2">
              De l'architecture back-end haute disponibilité jusqu'aux interfaces web ultrarrapides et agents IA autonomes.
            </p>
          </div>

          <!-- Visual Product Bento Showcase (TurboStarter Style) -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            <div class="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm group">
              <div class="h-48 overflow-hidden border-b border-zinc-200 bg-zinc-100">
                <img src="/img/UI/pantalla-principal.png" alt="Plateformes SaaS et Web France" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div class="p-6 space-y-2">
                <span class="text-[11px] font-bold uppercase tracking-wider text-[#E7000B]">SaaS &amp; Portails B2B</span>
                <h3 class="text-lg font-extrabold text-zinc-950">Interfaces Modernes &amp; SEO #1</h3>
                <p class="text-zinc-600 text-sm leading-relaxed">Applications web Nuxt/Next ultra-rapides, score Lighthouse 100/100 et conformité RGPD native.</p>
              </div>
            </div>

            <div class="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm group">
              <div class="h-48 overflow-hidden border-b border-zinc-200 bg-zinc-100">
                <img src="/assets/img/services/omnichannel-dashboard.jpg" alt="Agents IA et Omnicanalité France" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div class="p-6 space-y-2">
                <span class="text-[11px] font-bold uppercase tracking-wider text-[#E7000B]">IA &amp; RAG Souverains</span>
                <h3 class="text-lg font-extrabold text-zinc-950">Agents IA 24/7 &amp; pgvector</h3>
                <p class="text-zinc-600 text-sm leading-relaxed">Automatisation WhatsApp Business API, CRM et bases vectorielles sécurisées sans fuite de données hors UE.</p>
              </div>
            </div>

            <div class="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm group">
              <div class="h-48 overflow-hidden border-b border-zinc-200 bg-zinc-100">
                <img src="/assets/img/projects/sin-huellas-inbox.jpg" alt="ERP CRM et Bases de Données PostgreSQL" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div class="p-6 space-y-2">
                <span class="text-[11px] font-bold uppercase tracking-wider text-[#E7000B]">ERP / CRM Sur Mesure</span>
                <h3 class="text-lg font-extrabold text-zinc-950">Architecture PostgreSQL Haute Charge</h3>
                <p class="text-zinc-600 text-sm leading-relaxed">Systèmes métier robustes, facturation SEPA/Stripe et requêtes SQL optimisées à la milliseconde.</p>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div v-for="(exp, eIdx) in frExpertises" :key="eIdx" class="p-6 rounded-2xl bg-white border border-zinc-200 shadow-sm space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wider text-[#E7000B]">{{ exp.tag }}</span>
                <i :class="exp.icon" class="text-zinc-400 text-lg"></i>
              </div>
              <h4 class="text-lg font-bold text-zinc-950">{{ exp.title }}</h4>
              <p class="text-zinc-600 text-sm leading-relaxed">{{ exp.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Méthodologie en 4 Étapes & Avantage CODEVS (Dark Resend) -->
    <section class="py-20 lg:py-24 bg-black text-white border-b border-white/[0.08]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div class="max-w-3xl">
          <div class="resend-badge mb-4">
            <span class="w-1.5 h-1.5 rounded-full bg-[#E7000B]"></span>
            <span>Méthodologie &amp; Livraison UE</span>
          </div>
          <h2 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            De l'architecture à la production en <span class="text-[#E7000B]">4 étapes claires.</span>
          </h2>
          <p class="text-zinc-400 text-base sm:text-lg mt-4">
            Synchronisation sur le fuseau horaire de Paris (CET/CEST), livraisons hebdomadaires et transparence totale sur le code source.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div class="resend-card p-6 space-y-3">
            <div class="resend-hairline-top"></div>
            <span class="text-xs font-bold text-[#E7000B] uppercase tracking-wider">Étape 01 • Jour 1</span>
            <h3 class="text-lg font-bold text-white">Cadrage Technique 15 min</h3>
            <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">Échange direct avec un Architecte Senior : objectifs, périmètre fonctionnel, budget EUR et planning exact.</p>
          </div>
          <div class="resend-card p-6 space-y-3">
            <div class="resend-hairline-top"></div>
            <span class="text-xs font-bold text-[#E7000B] uppercase tracking-wider">Étape 02 • 7 Jours</span>
            <h3 class="text-lg font-bold text-white">Prototype Figma &amp; BDD</h3>
            <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">Validation des maquettes UX/UI interactives et du schéma PostgreSQL/SQL avant le développement intensif.</p>
          </div>
          <div class="resend-card p-6 space-y-3">
            <div class="resend-hairline-top"></div>
            <span class="text-xs font-bold text-[#E7000B] uppercase tracking-wider">Étape 03 • Sprints</span>
            <h3 class="text-lg font-bold text-white">Sprints Hebdomadaires</h3>
            <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">Démos chaque semaine à l'heure de Paris, tests automatisés, revue de code et intégration continue CI/CD.</p>
          </div>
          <div class="resend-card p-6 space-y-3">
            <div class="resend-hairline-top"></div>
            <span class="text-xs font-bold text-[#E7000B] uppercase tracking-wider">Étape 04 • Clé en main</span>
            <h3 class="text-lg font-bold text-white">Déploiement UE &amp; 100% IP</h3>
            <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">Mise en production sur serveurs européens (OVHcloud, Scaleway, AWS Paris) et cession totale de la propriété intellectuelle.</p>
          </div>
        </div>

        <!-- Configurateur Interactif de Projet France & UE -->
        <div class="resend-card p-6 sm:p-10 shadow-2xl space-y-6">
          <div class="resend-hairline-top"></div>
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-[#E7000B]">Configurateur Interactif</span>
              <h3 class="text-2xl sm:text-3xl font-extrabold text-white mt-1">Composez votre architecture {{ regionData.shortName }}</h3>
              <p class="text-zinc-400 text-sm mt-1">Sélectionnez vos briques techniques pour estimer le délai de mise en production.</p>
            </div>
            <div class="px-5 py-3 rounded-xl bg-black border border-white/[0.08] text-right shrink-0">
              <div class="text-[11px] text-zinc-400 uppercase tracking-wider font-semibold">Délai Estimé</div>
              <div class="text-2xl font-extrabold text-[#E7000B]">{{ estimatedFrWeeks }} semaines</div>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <button
              v-for="mod in frBuilderModules"
              :key="mod.id"
              type="button"
              @click="toggleFrModule(mod.id)"
              class="p-4 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-3"
              :class="selectedFrModules.includes(mod.id)
                ? 'bg-[#E7000B]/10 border-[#E7000B] text-white'
                : 'bg-black border-white/[0.08] text-zinc-400 hover:border-white/[0.2]'"
            >
              <i class="bi mt-0.5 text-base" :class="selectedFrModules.includes(mod.id) ? 'bi-check-square-fill text-[#E7000B]' : 'bi-square text-zinc-600'"></i>
              <div>
                <div class="text-sm font-bold text-white">{{ mod.label }}</div>
                <div class="text-xs text-zinc-400 mt-0.5">{{ mod.desc }}</div>
              </div>
            </button>
          </div>

          <div class="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            <div class="text-xs text-zinc-400">
              <strong class="text-white">{{ selectedFrModules.length }} modules</strong> sélectionnés • Prototype en 7 jours • Facturation EUR / SEPA.
            </div>
            <a
              :href="whatsappFrConfiguredUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="resend-btn-brand group"
            >
              <i class="bi bi-whatsapp text-sm"></i>
              <span>Chiffrer cette Architecture</span>
              <i class="bi bi-arrow-right text-xs group-hover:translate-x-0.5 transition-transform"></i>
            </a>
          </div>
        </div>

        <!-- Visual Studio Showcase: Figma to Cloud EU -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div class="lg:col-span-7 resend-card p-3 group">
            <div class="resend-hairline-top"></div>
            <div class="flex items-center justify-between px-2 pb-2.5 text-[11px] text-zinc-400">
              <span>design-system.fig → cloud-eu</span>
              <span class="text-[#E7000B] font-semibold">Prototype livré en 7 jours</span>
            </div>
            <div class="rounded-xl overflow-hidden border border-white/[0.06] bg-zinc-950 h-64 sm:h-72">
              <img src="/img/UI/figma.png" alt="Design UX/UI Figma et Développement Full-Stack CODEVS" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
          </div>

          <div class="lg:col-span-5 resend-card p-3 group flex flex-col justify-between">
            <div class="resend-hairline-top"></div>
            <div class="flex items-center justify-between px-2 pb-2.5 text-[11px] text-zinc-400">
              <span>engineering.squad // CET/CEST</span>
              <span class="text-white font-semibold">RGPD &amp; EUR</span>
            </div>
            <div class="rounded-xl overflow-hidden border border-white/[0.06] bg-zinc-950 h-48 sm:h-52">
              <img src="/img/hero-trust.jpg" alt="Équipe Senior CODEVS dédiée à la France et l'UE" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div class="px-2 pt-3 pb-1 text-xs text-zinc-400">
              Équipe senior dédiée sur l'heure de Paris avec suivi direct et facturation SEPA en Euros.
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. FAQ Dédiée France & Union Européenne (Light White) -->
    <section class="py-20 lg:py-24 bg-white text-zinc-950 border-b border-zinc-200">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-xs font-semibold text-zinc-700 mb-4">
            <span class="w-1.5 h-1.5 rounded-full bg-[#E7000B]"></span>
            <span>FAQ {{ regionData.name }}</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
            Questions fréquentes — <span class="text-[#E7000B]">{{ regionData.name }} &amp; UE</span>
          </h2>
        </div>

        <div class="space-y-3">
          <div v-for="(faq, fIdx) in frFaqs" :key="fIdx" class="bg-[#FAFAFA] border border-zinc-200 rounded-2xl overflow-hidden">
            <button
              @click="openFaq = openFaq === fIdx ? null : fIdx"
              class="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-zinc-950 text-base cursor-pointer"
            >
              <span>{{ faq.question }}</span>
              <i class="bi text-[#E7000B] text-lg" :class="openFaq === fIdx ? 'bi-dash-lg' : 'bi-plus-lg'"></i>
            </button>
            <div v-show="openFaq === fIdx" class="px-5 pb-5 text-zinc-600 text-sm leading-relaxed border-t border-zinc-200 pt-3">
              {{ faq.answer }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. Autres Zones & CTA Final (Dark) -->
    <section class="py-20 bg-black text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div>
          <h3 class="text-xl font-extrabold text-white mb-5">Autres zones couvertes en France &amp; Union Européenne</h3>
          <div class="flex flex-wrap gap-2.5">
            <NuxtLink
              v-for="r in otherRegions"
              :key="r.slug"
              :to="`/fr/services/developpement-logiciel/${r.slug}`"
              class="px-4 py-2 rounded-full bg-[#09090b] hover:bg-[#E7000B] border border-white/[0.08] text-xs font-semibold text-zinc-300 hover:text-white transition-colors"
            >
              {{ r.name }}
            </NuxtLink>
          </div>
        </div>

        <div class="resend-card p-8 sm:p-12 text-center">
          <div class="resend-hairline-top"></div>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-white mb-3">
            Prêt à lancer votre projet à <span class="text-[#E7000B]">{{ regionData.shortName }}</span> ?
          </h2>
          <p class="text-zinc-400 text-base mb-8 max-w-xl mx-auto">
            Recevez un diagnostic technique gratuit et un devis détaillé en Euros sous 24 heures ouvrées.
          </p>
          <div class="flex flex-wrap items-center justify-center gap-3">
            <NuxtLink to="/fr#contact" class="resend-btn-brand group">
              <span>Demander un Devis Gratuit</span>
              <i class="bi bi-arrow-right text-xs group-hover:translate-x-0.5 transition-transform"></i>
            </NuxtLink>
            <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="resend-btn-primary">
              <i class="bi bi-whatsapp text-sm text-[#E7000B]"></i>
              <span>WhatsApp Architecte</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const slug = computed(() => String(route.params.region || 'france').toLowerCase());
const openFaq = ref(0);
const activePreviewTab = ref('ui');

const frPreviewTabs = [
  { id: 'ui', label: 'Aperçu UI' },
  { id: 'code', label: 'RGPD Stack' }
];

const frBuilderModules = [
  { id: 'ux', label: 'Design UX/UI Figma', desc: 'Prototype interactif en 7 jours', weeks: 1 },
  { id: 'saas', label: 'Plateforme SaaS / Web', desc: 'Nuxt / Next.js SSR sub-seconde', weeks: 2 },
  { id: 'db', label: 'Base PostgreSQL UE', desc: 'Hébergement Paris / OVHcloud', weeks: 1 },
  { id: 'ai', label: 'Agent IA & RAG pgvector', desc: 'IA souveraine sans fuite RGPD', weeks: 2 },
  { id: 'erp', label: 'Connecteurs ERP / SEPA', desc: 'Stripe, facturation EUR & APIs', weeks: 1 },
  { id: 'seo', label: 'SEO Technique Google FR', desc: 'Schema.org + Core Web Vitals', weeks: 1 }
];

const selectedFrModules = ref(['ux', 'saas', 'db']);
const toggleFrModule = (id) => {
  if (selectedFrModules.value.includes(id)) {
    if (selectedFrModules.value.length > 1) {
      selectedFrModules.value = selectedFrModules.value.filter(m => m !== id);
    }
  } else {
    selectedFrModules.value.push(id);
  }
};

const estimatedFrWeeks = computed(() => {
  const total = frBuilderModules
    .filter(m => selectedFrModules.value.includes(m.id))
    .reduce((acc, m) => acc + m.weeks, 0);
  return Math.max(2, Math.min(10, total));
});

const whatsappFrConfiguredUrl = computed(() => {
  const names = frBuilderModules
    .filter(m => selectedFrModules.value.includes(m.id))
    .map(m => m.label)
    .join(', ');
  return `https://wa.me/573138066800?text=${encodeURIComponent(`Bonjour CODEVS, je souhaite chiffrer un projet (${regionData.value.name}) avec ces modules : ${names}. Délai estimé : ${estimatedFrWeeks.value} semaines.`)}`;
});

const frExpertises = [
  { tag: 'ERP / CRM', icon: 'bi bi-building-gear', title: 'Logiciels Métier Sur Mesure', desc: 'Systèmes de gestion internes, facturation, workflows juridiques et tableaux de bord temps réel adaptés à vos processus.' },
  { tag: 'SaaS Cloud', icon: 'bi bi-layers', title: 'Plateformes SaaS Multi-Tenant', desc: 'Architectures évolutives (Nuxt 3, Spring Boot, Node.js) prêtes pour la montée en charge et la monétisation Stripe.' },
  { tag: 'Bases de Données', icon: 'bi bi-database-check', title: 'PostgreSQL & Haute Concurrence', desc: 'Modélisation relationnelle avancée, indexation, réplication et requêtes optimisées sous la milliseconde.' },
  { tag: 'IA & RAG', icon: 'bi bi-cpu', title: 'Agents IA & RAG Souverains', desc: 'Intégration d\'assistants IA 24/7 sur WhatsApp API et base documentaire vectorielle (pgvector) sans fuite de données.' },
  { tag: 'Web & SEO #1', icon: 'bi bi-globe', title: 'Sites Web & Portails Ultra-Rapides', desc: 'Rendu SSR sub-seconde, score 100/100 Core Web Vitals et SEO sémantique pour dominer Google France.' },
  { tag: 'Mobile', icon: 'bi bi-phone', title: 'Applications iOS & Android', desc: 'Applications natives et multiplateformes Flutter fluides à 60 FPS avec notifications push et mode hors-ligne.' }
];

const frFaqs = [
  {
    question: 'Comment garantissez-vous la conformité RGPD et l\'hébergement souverain en France ?',
    answer: 'Toutes nos architectures destinées à la France et à l\'Union Européenne sont déployées exclusivement sur des datacenters situés en UE (AWS Paris eu-west-3, OVHcloud, Scaleway ou Hetzner), avec DPA contractuel, chiffrement AES-256/TLS et zéro transfert hors UE non autorisé.'
  },
  {
    question: 'Comment fonctionne la facturation en Euros et le paiement par jalons ?',
    answer: 'Nous émettons des factures conformes en Euros (€) payables par virement SEPA selon des jalons vérifiables (prototype à 7 jours, sprints de développement, mise en production). Aucun paiement intégral à l\'avance.'
  },
  {
    question: 'Qui détient la propriété intellectuelle du code source développé ?',
    answer: 'Votre entreprise détient 100% de la propriété intellectuelle (IP) dès la livraison de chaque jalon, incluant les dépôts Git, la documentation technique, les schémas de bases de données et les maquettes Figma, sous NDA mutuel.'
  },
  {
    question: 'Travaillez-vous sur le fuseau horaire de Paris (CET / CEST) ?',
    answer: 'Oui. Nos architectes seniors et chefs de projet assurent un chevauchement quotidien sur les heures ouvrées françaises (Paris, Lyon, Marseille, Bruxelles, Genève) avec des points hebdomadaires en direct.'
  }
];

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
      content: `${regionData.value.intro} Conformité RGPD, facturation EUR/SEPA, hébergement souverain UE et propriété intellectuelle 100%.`
    },
    {
      name: 'keywords',
      content: `développement logiciel sur mesure ${regionData.value.name}, agence développement web ${regionData.value.shortName}, création logiciel métier erp crm france, architecture base de données postgresql rgpd, codevs`
    },
    { property: 'og:locale', content: 'fr_FR' },
    { property: 'og:url', content: `https://www.codevs.dev/fr/services/developpement-logiciel/${slug.value}` }
  ],
  link: [
    { rel: 'canonical', href: `https://www.codevs.dev/fr/services/developpement-logiciel/${slug.value}` }
  ]
}));

useJsonld(() => [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'name': `Développement Logiciel Sur Mesure — ${regionData.value.name}`,
    'description': regionData.value.intro,
    'provider': {
      '@type': 'ProfessionalService',
      'name': 'CODEVS',
      'url': 'https://www.codevs.dev/fr'
    },
    'areaServed': {
      '@type': 'Place',
      'name': regionData.value.name
    }
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': frFaqs.map(f => ({
      '@type': 'Question',
      'name': f.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': f.answer
      }
    }))
  }
]);
</script>
