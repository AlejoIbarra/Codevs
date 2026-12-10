<template>
  <div class="fr-landing bg-[#07070a] text-white min-h-screen font-sans selection:bg-red-600 selection:text-white">
    
    <!-- 1. HERO SECTION (France & Union Européenne) -->
    <section
      id="hero"
      class="mesh-gradient-container relative min-h-[100dvh] w-full flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-8 overflow-x-clip bg-[#07070a]"
    >
      <div class="relative z-10 w-full max-w-7xl mx-auto">
        
        <!-- Solid Flat Dark Frame -->
        <div class="mesh-glass-card relative rounded-[32px] sm:rounded-[48px] px-6 sm:px-12 lg:px-16 py-8 sm:py-12 lg:py-14 overflow-hidden border border-white/15 bg-[#0e0e13]">
          
          <!-- Ambient Background Photo Layer -->
          <div class="absolute inset-0 z-0 pointer-events-none opacity-25 overflow-hidden">
            <img
              src="/img/working-3.jpg"
              alt="Équipe d'ingénierie logicielle CODEVS France et Union Européenne"
              fetchpriority="high"
              loading="eager"
              decoding="async"
              class="w-full h-full object-cover object-center filter grayscale contrast-125"
            />
            <div class="absolute inset-0 bg-gradient-to-r from-[#0e0e13] via-[#0e0e13]/90 to-[#0e0e13]/75"></div>
          </div>

          <!-- High-Conversion Split Grid -->
          <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center text-left my-2">

            <!-- Primary Content Column (Left - 7 cols) -->
            <div class="lg:col-span-7 space-y-5 sm:space-y-6">

              <!-- Monumental Headline -->
              <h1 class="text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-extrabold text-white tracking-tight leading-[1.08]">
                Développement <br />
                <span class="text-[#E7000B]">Logiciel Sur Mesure</span>
                <span class="block text-lg sm:text-2xl lg:text-2xl font-light text-zinc-300 tracking-normal mt-2">
                  France &amp; Union Européenne • Cloud, Bases de Données &amp; IA
                </span>
              </h1>

              <!-- Kinetic Rotating Title (2-Line Fixed Height: Zero Layout Shift) -->
              <div class="py-1">
                <div class="text-lg sm:text-2xl lg:text-[1.65rem] font-extrabold tracking-tight leading-snug">
                  <span class="block text-white/95">Nous créons la technologie qui accélère les</span>
                  <span class="relative block text-[#E7000B] overflow-hidden h-[1.35em] text-left mt-0.5">
                    <Transition name="huge-slide" mode="out-in">
                      <span
                        :key="currentRotatingWord"
                        class="inline-block font-black bg-gradient-to-r from-red-500 via-rose-500 to-red-400 bg-clip-text text-transparent underline decoration-red-600/40 decoration-2 underline-offset-8"
                      >
                        {{ currentRotatingWord }}
                      </span>
                    </Transition>
                  </span>
                </div>
              </div>

              <!-- Value Narrative + France & EU Authority -->
              <p class="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed max-w-xl">
                Nous sommes <strong class="text-white font-semibold">CODEVS</strong> : votre partenaire d'ingénierie logicielle en <strong class="text-white font-semibold">France et dans toute l'Union Européenne</strong>. Dirigé par des <strong class="text-white font-semibold">architectes logiciels seniors et spécialistes en bases de données</strong>, nous concevons des plateformes SaaS, ERP/CRM, moteurs PostgreSQL et agents IA 24/7 conformes <strong class="text-white font-semibold">RGPD</strong> avec 100% de propriété intellectuelle.
              </p>

              <!-- Action Buttons -->
              <div class="flex flex-wrap items-center gap-3.5 pt-1">
                <a href="#contact" class="mm-btn">
                  <span class="mm-btn-icon -hover">
                    <i class="bi bi-arrow-up-right text-xs"></i>
                  </span>
                  <span class="mm-btn-label">Demander un Devis Gratuit</span>
                  <span class="mm-btn-icon -default">
                    <i class="bi bi-arrow-up-right text-xs"></i>
                  </span>
                </a>

                <a
                  :href="whatsappFRUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="mm-btn -white"
                >
                  <span class="mm-btn-icon -hover">
                    <i class="bi bi-whatsapp text-xs"></i>
                  </span>
                  <span class="mm-btn-label">Parler à un Architecte (WhatsApp)</span>
                  <span class="mm-btn-icon -default">
                    <i class="bi bi-whatsapp text-xs"></i>
                  </span>
                </a>
              </div>

              <!-- Direct Proof Link -->
              <div class="pt-1">
                <a href="#clients" class="inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-white transition-colors group">
                  <i class="bi bi-star-fill text-[#E7000B]"></i>
                  <span class="underline underline-offset-4 decoration-white/25 group-hover:decoration-red-500">Voir nos Études de Cas &amp; Couverture France / UE</span>
                  <i class="bi bi-arrow-right group-hover:translate-x-1 transition-transform"></i>
                </a>
              </div>
            </div>

            <!-- Right Column: Visual Authority Frame -->
            <div class="lg:col-span-5">
              <div class="relative group rounded-[28px] sm:rounded-[32px] p-2 bg-gradient-to-b from-white/15 to-white/5 border border-white/20 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:border-[#E7000B]/50 hover:shadow-[0_20px_50px_rgba(231,0,11,0.2)]">
                
                <div class="relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-[22px] sm:rounded-[26px] overflow-hidden bg-black/60 shadow-inner">
                  <img
                    src="/img/hero-trust.jpg"
                    alt="Équipe d'ingénieurs seniors et architectes logiciels CODEVS pour la France et l'UE"
                    fetchpriority="high"
                    loading="eager"
                    decoding="async"
                    class="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

              </div>
            </div>

          </div>

          <!-- Integrated Tech Stack Carousel -->
          <div class="relative z-10 mt-10 pt-8 border-t border-white/15 max-w-5xl mx-auto">
            <p class="text-xs sm:text-sm font-bold uppercase tracking-widest text-zinc-300 mb-6 text-center">
              Maîtrise Experte des Agents IA Autonomes, Langages, Frameworks &amp; Moteurs de Bases de Données
            </p>

            <Swiper
              :modules="[Autoplay, Pagination]"
              :loop="true"
              :speed="600"
              :autoplay="{ delay: 2800, disableOnInteraction: false }"
              :slides-per-view="'auto'"
              :pagination="{ el: '.tech-swiper-pagination-fr', clickable: true, type: 'bullets' }"
              :breakpoints="breakpoints"
              class="init-swiper max-w-5xl mx-auto"
            >
              <SwiperSlide v-for="(logo, index) in logos" :key="index" class="flex justify-center items-center px-4">
                <div class="h-16 w-32 flex items-center justify-center p-2 group/logo transition duration-300">
                  <img 
                    :src="logo.src" 
                    :alt="logo.alt"
                    decoding="async"
                    class="max-h-11 max-w-full object-contain filter brightness-0 invert opacity-85 group-hover/logo:opacity-100 group-hover/logo:filter-none transition-opacity duration-300" 
                  />
                </div>
              </SwiperSlide>

              <div class="tech-swiper-pagination-fr flex justify-center gap-1.5 mt-5"></div>
            </Swiper>
          </div>

        </div>

      </div>

      <!-- Minimalist Scroll Down Indicator -->
      <div class="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-10 pointer-events-none opacity-60">
        <div class="w-4 h-7 border border-white/30 rounded-full flex justify-center p-1">
          <div class="w-1 h-1.5 bg-red-500 rounded-full animate-bounce"></div>
        </div>
      </div>
    </section>

    <!-- 2. TIMELINE SECTION (Auto-detects /fr) -->
    <MindMarketTimelineSection />

    <!-- 3. FRANCE & UNION EUROPÉENNE COVERAGE + FEATURED CLIENTS SECTION -->
    <section
      id="clients"
      class="relative bg-[#07070a] text-white py-24 lg:py-36 overflow-hidden border-t border-white/10"
    >
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">

        <!-- France & EU Service Guarantee Banner -->
        <div class="mb-20 p-8 sm:p-12 rounded-[32px] bg-[#0e0e14] border border-white/15 shadow-2xl">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-7 space-y-4">
              <span class="text-xs font-black uppercase tracking-widest text-[#E7000B]">
                Livraison Directe en France &amp; dans les 27 Pays de l'Union Européenne
              </span>
              <h2 class="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
                Votre partenaire tech pour la <span class="text-[#E7000B]">France &amp; l'Europe</span>.
              </h2>
              <p class="text-zinc-300 text-sm sm:text-base leading-relaxed">
                Nous accompagnons les startups, PME, ETI et grands comptes à <strong class="text-white">Paris, Lyon, Marseille, Toulouse, Bordeaux, Lille, Nantes</strong> ainsi qu'à <strong class="text-white">Bruxelles, Genève, Luxembourg, Madrid et Berlin</strong>. Hébergement souverain en UE (AWS Paris / Francfort, OVHcloud, Scaleway), conformité <strong class="text-white">RGPD</strong> stricte, facturation en Euros (€) et créneaux de synchronisation quotidiens sur l'heure de Paris (CET/CEST).
              </p>
              <div class="flex flex-wrap gap-2.5 pt-2">
                <NuxtLink
                  v-for="city in euRegions"
                  :key="city.slug"
                  :to="`/fr/services/developpement-logiciel/${city.slug}`"
                  class="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-[#E7000B] border border-white/10 hover:border-[#E7000B] text-xs font-bold text-zinc-200 hover:text-white transition-all"
                >
                  {{ city.label }}
                </NuxtLink>
              </div>
            </div>

            <div class="lg:col-span-5 grid grid-cols-2 gap-4">
              <div class="p-5 rounded-2xl bg-black/50 border border-white/10">
                <i class="bi bi-shield-lock-fill text-2xl text-[#E7000B] mb-2 block"></i>
                <div class="text-sm font-black text-white">100% Conforme RGPD</div>
                <p class="text-xs text-zinc-400 mt-1">Chiffrement, DPA, hébergement UE (Paris / Francfort / OVH).</p>
              </div>
              <div class="p-5 rounded-2xl bg-black/50 border border-white/10">
                <i class="bi bi-currency-euro text-2xl text-[#E7000B] mb-2 block"></i>
                <div class="text-sm font-black text-white">Facturation EUR / SEPA</div>
                <p class="text-xs text-zinc-400 mt-1">Contrats européens clairs, virements SEPA &amp; jalons livrés.</p>
              </div>
              <div class="p-5 rounded-2xl bg-black/50 border border-white/10">
                <i class="bi bi-clock-history text-2xl text-[#E7000B] mb-2 block"></i>
                <div class="text-sm font-black text-white">Synchro Heure de Paris</div>
                <p class="text-xs text-zinc-400 mt-1">Chevauchement quotidien CET/CEST pour vos dailys &amp; démos.</p>
              </div>
              <div class="p-5 rounded-2xl bg-black/50 border border-white/10">
                <i class="bi bi-file-earmark-code-fill text-2xl text-[#E7000B] mb-2 block"></i>
                <div class="text-sm font-black text-white">100% Cession IP</div>
                <p class="text-xs text-zinc-400 mt-1">Code source 100% propriétaire livré sur votre GitHub/GitLab.</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Section Header -->
        <div class="max-w-3xl mb-16">
          <h2 class="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.05]">
            Des entreprises qui <br />
            <span class="text-[#E7000B]">
              accélèrent avec CODEVS.
            </span>
          </h2>
          <p class="text-zinc-400 text-base sm:text-xl mt-5 leading-relaxed">
            Nous ne nous contentons pas d'écrire du code : nous réalisons un audit approfondi de vos processus métiers afin d'éliminer les goulots d'étranglement et de multiplier votre rentabilité.
          </p>
        </div>

        <!-- Featured Case Study: Sin Huellas -->
        <div class="relative rounded-[32px] sm:rounded-[40px] bg-[#0e0e13] border border-white/15 p-6 sm:p-10 lg:p-14 mb-16 shadow-2xl overflow-hidden">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            <!-- Left Column: Story & Metrics -->
            <div class="lg:col-span-7 space-y-6">
              
              <div class="text-xs font-bold tracking-wider uppercase text-red-500">
                Étude de Cas Phare • Cabinet LegalTech IA • +70% Temps Économisé
              </div>

              <!-- Official Client Logo -->
              <div class="pt-1">
                <a href="https://www.sinhuellas.co/" target="_blank" rel="noopener noreferrer" class="group/brand inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-white/95 hover:bg-white border border-white/30 shadow-lg transition-transform hover:scale-105" title="Visiter le site officiel">
                  <img src="/assets/img/clients/sin-huellas-logo.png" alt="Logo Sin Huellas Nuevas Oportunidades" loading="lazy" decoding="async" class="h-7 w-auto object-contain" />
                  <span class="text-xs font-bold text-zinc-800 border-l border-zinc-300 pl-3 group-hover/brand:text-red-600 transition-colors flex items-center gap-1">
                    <span>www.sinhuellas.co</span>
                    <i class="bi bi-box-arrow-up-right text-[10px]"></i>
                  </span>
                </a>
              </div>

              <div>
                <h3 class="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                  Sin Huellas Nuevas Oportunidades
                </h3>
                <p class="text-red-400 text-base sm:text-lg font-semibold mt-1">
                  Cabinet d'Avocats : Suite Omnicanale IA + ERP/CRM Juridique Sur Mesure
                </p>
              </div>

              <p class="text-zinc-300 text-sm sm:text-base leading-relaxed text-justify">
                <strong class="text-white font-bold">CODEVS</strong> a mené un audit approfondi de la gestion des dossiers et des flux de communication du cabinet <strong class="text-white">Sin Huellas Nuevas Oportunidades</strong>. Nous avons identifié de lourds goulots d'étranglement dans le traitement de centaines de demandes WhatsApp quotidiennes et le suivi des dossiers. Nous avons conçu un écosystème complet : un <strong class="text-white">agent juridique IA 24/7 sur WhatsApp Cloud API</strong> couplé à un <strong class="text-white">ERP/CRM centralisé</strong>, permettant d'économiser plus de 25 heures par semaine par avocat et de réduire de 70% les délais opérationnels.
              </p>

              <!-- Impact Metric Cards -->
              <div class="grid grid-cols-3 gap-3 sm:gap-4 pt-2">
                <div class="p-4 rounded-2xl bg-black/50 border border-white/10">
                  <div class="text-2xl sm:text-3xl font-black text-[#E7000B]">+70%</div>
                  <div class="text-[11px] sm:text-xs font-semibold text-zinc-400 mt-1">Temps économisé</div>
                </div>
                <div class="p-4 rounded-2xl bg-black/50 border border-white/10">
                  <div class="text-2xl sm:text-3xl font-black text-white">24/7</div>
                  <div class="text-[11px] sm:text-xs font-semibold text-zinc-400 mt-1">Agent IA WhatsApp</div>
                </div>
                <div class="p-4 rounded-2xl bg-black/50 border border-white/10">
                  <div class="text-2xl sm:text-3xl font-black text-[#E7000B]">+25h</div>
                  <div class="text-[11px] sm:text-xs font-semibold text-zinc-400 mt-1">Gagnées / juriste</div>
                </div>
              </div>

              <div class="flex flex-wrap items-center gap-4 pt-2">
                <NuxtLink
                  to="/proyectos/sin-huellas"
                  class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 hover:bg-red-500 text-white font-bold text-sm shadow-lg shadow-red-600/30 hover:scale-105 transition-all duration-300"
                >
                  <span>Lire l'Étude de Cas Complète</span>
                  <i class="bi bi-arrow-right"></i>
                </NuxtLink>
                <a
                  href="#contact"
                  class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition-all duration-300"
                >
                  <span>Je veux un système similaire</span>
                </a>
              </div>
            </div>

            <!-- Right Column: Visual Platform Preview -->
            <div class="lg:col-span-5">
              <NuxtLink to="/proyectos/sin-huellas" class="group block relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/20 shadow-2xl bg-zinc-900">
                <img
                  src="/assets/img/projects/sin-huellas.jpg"
                  alt="Sin Huellas ERP CRM Omnicanal IA - CODEVS"
                  loading="lazy"
                  decoding="async"
                  class="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div>
                    <span class="text-[10px] font-bold uppercase tracking-widest text-red-400 block">Écosystème en Production</span>
                    <span class="text-sm font-bold text-white">ERP Juridique + IA WhatsApp 24/7</span>
                  </div>
                  <div class="w-10 h-10 rounded-full bg-black/70 border border-white/30 flex items-center justify-center text-white group-hover:bg-red-600 transition-colors">
                    <i class="bi bi-arrow-up-right text-xs"></i>
                  </div>
                </div>
              </NuxtLink>
            </div>

          </div>
        </div>

        <!-- Marquee Ribbon -->
        <div class="relative w-full overflow-hidden py-5 mb-16 border-y border-white/10 bg-white/[0.02]">
          <div class="marquee-track flex items-center gap-12 whitespace-nowrap will-change-transform">
            <div v-for="loop in 2" :key="loop" class="flex items-center gap-12 shrink-0 text-sm font-semibold text-zinc-300">
              <span class="text-white font-bold">France &amp; Union Européenne</span>
              <span class="text-red-500">•</span>
              <span class="text-zinc-400">Conformité RGPD Native</span>
              <span class="text-red-500">•</span>
              <span class="text-white font-bold">Sin Huellas LegalTech</span>
              <span class="text-red-500">•</span>
              <span class="text-zinc-400">+70% Temps Économisé</span>
              <span class="text-red-500">•</span>
              <span class="text-white font-bold">Moments Gallery</span>
              <span class="text-red-500">•</span>
              <span class="text-zinc-400">Agents IA WhatsApp 24/7</span>
              <span class="text-red-500">•</span>
              <span class="text-white font-bold">100% Cession IP</span>
              <span class="text-red-500">•</span>
              <span class="text-zinc-400">Facturation EUR / SEPA</span>
              <span class="text-red-500">•</span>
            </div>
          </div>
        </div>

        <!-- Other Strategic Projects Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          
          <NuxtLink
            to="/proyectos/moments-gallery"
            class="group p-7 sm:p-8 rounded-3xl bg-[#0e0e13] border border-white/15 hover:border-red-500/40 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between space-y-6"
          >
            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 text-zinc-300 border border-white/10">
                  Startup Marketplace
                </span>
                <i class="bi bi-arrow-up-right text-zinc-500 group-hover:text-red-500 transition-colors"></i>
              </div>
              <h3 class="text-2xl font-black text-white group-hover:text-red-400 transition-colors">Moments Gallery</h3>
              <p class="text-zinc-400 text-sm leading-relaxed">
                Marketplace de photographie événementielle haute concurrence avec paiements automatisés, filigrane dynamique et livraison instantanée sur le cloud.
              </p>
            </div>
            <div class="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-zinc-300">
              <span>Vue.js + Spring Boot + Stripe</span>
              <span class="text-red-400">Voir le cas →</span>
            </div>
          </NuxtLink>

          <NuxtLink
            to="/proyectos/alacranes-afc"
            class="group p-7 sm:p-8 rounded-3xl bg-[#0e0e13] border border-white/15 hover:border-red-500/40 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between space-y-6"
          >
            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 text-zinc-300 border border-white/10">
                  Sport &amp; SEO #1
                </span>
                <i class="bi bi-arrow-up-right text-zinc-500 group-hover:text-red-500 transition-colors"></i>
              </div>
              <h3 class="text-2xl font-black text-white group-hover:text-red-400 transition-colors">Alacranes AFC</h3>
              <p class="text-zinc-400 text-sm leading-relaxed">
                Plateforme web officielle ultra-rapide avec identité sportive percutante, catalogue merchandising interactif et positionnement organique #1 sur Google.
              </p>
            </div>
            <div class="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-zinc-300">
              <span>Nuxt 3 SSR + SEO Technique</span>
              <span class="text-red-400">Voir le cas →</span>
            </div>
          </NuxtLink>

          <NuxtLink
            to="/proyectos/iptv-max-player"
            class="group p-7 sm:p-8 rounded-3xl bg-[#0e0e13] border border-white/15 hover:border-red-500/40 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between space-y-6"
          >
            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 text-zinc-300 border border-white/10">
                  Streaming &amp; UI/UX
                </span>
                <i class="bi bi-arrow-up-right text-zinc-500 group-hover:text-red-500 transition-colors"></i>
              </div>
              <h3 class="text-2xl font-black text-white group-hover:text-red-400 transition-colors">IPTV Max</h3>
              <p class="text-zinc-400 text-sm leading-relaxed">
                Lecteur vidéo natif ultra-basse latence et interface Smart TV calibrés pour une fluidité constante à 60 FPS sur des flux à forte audience.
              </p>
            </div>
            <div class="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-zinc-300">
              <span>Architecture Native &amp; 60 FPS</span>
              <span class="text-red-400">Voir le cas →</span>
            </div>
          </NuxtLink>

        </div>

      </div>
    </section>

    <!-- 4. SOLUTIONS SECTION (Stacking Cards in French) -->
    <section id="services" class="relative bg-white text-zinc-900 py-24 lg:py-36 border-t border-zinc-200">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <!-- Monumental Section Header -->
        <div class="max-w-3xl mb-16 lg:mb-24">
          <h2 class="text-5xl sm:text-7xl lg:text-8xl font-black text-zinc-950 tracking-tight leading-[0.98]">
            Solutions.
          </h2>
          <p class="text-zinc-600 text-lg sm:text-2xl mt-5 font-normal leading-relaxed">
            Développement logiciel sur mesure, architecture de bases de données haute concurrence et automatisation par IA pour la <strong class="text-zinc-950 font-bold">France et l'Union Européenne</strong>. Conçu par des <strong class="text-zinc-950 font-bold">architectes logiciels seniors</strong> pour maximiser votre ROI.
          </p>
        </div>

        <!-- Stacking Cards List -->
        <div class="space-y-8 relative pb-12">
          <article
            v-for="(item, index) in solutions"
            :key="index"
            class="sticky-stack-card group rounded-[32px] sm:rounded-[44px] bg-white border border-zinc-200/90 shadow-[0_20px_50px_rgba(0,0,0,0.08)] p-8 sm:p-12 lg:p-16 flex flex-col justify-between transition-all duration-300"
            :style="{
              top: `calc(5.5rem + ${index * 1.35}rem)`,
              zIndex: index + 1
            }"
          >
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              
              <div class="lg:col-span-5 flex flex-col justify-between space-y-6">
                <div class="flex items-center gap-4">
                  <span class="text-4xl sm:text-5xl font-black text-zinc-200 group-hover:text-red-500/40 transition-colors select-none">
                    0{{ index + 1 }}
                  </span>
                  <div class="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center text-2xl border border-red-100">
                    <i :class="item.icon"></i>
                  </div>
                </div>

                <h3 class="text-3xl sm:text-4xl lg:text-5xl font-black text-zinc-950 tracking-tight leading-[1.05]">
                  {{ item.title }}
                </h3>
              </div>

              <div class="lg:col-span-7 flex flex-col justify-between space-y-8">
                <p class="text-zinc-600 text-base sm:text-xl leading-relaxed font-normal">
                  {{ item.description }}
                </p>

                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="(tag, tIdx) in item.tags"
                    :key="tIdx"
                    class="px-3 py-1 rounded-full bg-zinc-100 text-zinc-700 text-xs font-semibold border border-zinc-200"
                  >
                    {{ tag }}
                  </span>
                </div>

                <div class="pt-4 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-4">
                  <NuxtLink
                    :to="item.link"
                    class="inline-flex items-center gap-2 text-zinc-950 font-extrabold text-sm sm:text-base group/link hover:text-red-600 transition-colors"
                  >
                    <span>{{ item.cta }}</span>
                    <i class="bi bi-arrow-right text-base group-hover/link:translate-x-1.5 transition-transform"></i>
                  </NuxtLink>

                  <a
                    href="#contact"
                    class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-red-600 hover:bg-zinc-950 text-white text-xs sm:text-sm font-bold transition-colors shadow-sm"
                  >
                    <span>Demander un devis</span>
                    <i class="bi bi-arrow-up-right text-[10px]"></i>
                  </a>
                </div>
              </div>

            </div>
          </article>
        </div>

      </div>
    </section>

    <!-- 5. NEVER DONE HORIZONTAL SHOWCASE (Auto-detects /fr) -->
    <NeverDoneSection />

    <!-- 6. PORTFOLIO SECTION -->
    <section id="portfolio" class="relative bg-[#FAFAFC] overflow-hidden py-24 lg:py-32 border-t border-zinc-200 text-zinc-900">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        
        <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
          <div class="max-w-2xl">
            <h2 class="text-4xl sm:text-6xl font-black text-zinc-950 tracking-tight leading-[1.05]">
              Réalisations <br />
              <span class="text-red-600">en Production.</span>
            </h2>
            <p class="text-zinc-600 text-base sm:text-lg mt-4 leading-relaxed">
              Découvrez nos architectures logicielles, plateformes SaaS et applications mobiles conçues pour générer un ROI mesurable et une scalabilité sans faille.
            </p>
          </div>

          <div class="hidden sm:flex items-center gap-4 px-5 py-3 rounded-2xl bg-white border border-zinc-200/80 shadow-sm">
            <div>
              <div class="text-2xl font-black text-zinc-950 leading-none">100%</div>
              <div class="text-[11px] font-bold text-zinc-500 uppercase tracking-wider mt-1">Cession IP</div>
            </div>
            <div class="w-px h-8 bg-zinc-200"></div>
            <div>
              <div class="text-2xl font-black text-red-600 leading-none">RGPD</div>
              <div class="text-[11px] font-bold text-zinc-500 uppercase tracking-wider mt-1">Conformité UE</div>
            </div>
          </div>
        </div>

        <!-- Category Filters -->
        <div class="flex items-center gap-2.5 overflow-x-auto pb-3 mb-10 no-scrollbar">
          <button
            v-for="cat in categories"
            :key="cat.key"
            @click="selectedCategory = cat.key"
            class="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 border"
            :class="[
              selectedCategory === cat.key
                ? 'bg-zinc-950 text-white border-zinc-950 shadow-md'
                : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400 hover:text-zinc-950'
            ]"
          >
            <span>{{ cat.label }}</span>
            <span
              class="text-[11px] px-1.5 py-0.5 rounded-full font-extrabold"
              :class="selectedCategory === cat.key ? 'bg-red-600 text-white' : 'bg-zinc-100 text-zinc-500'"
            >
              {{ getCategoryCount(cat.key) }}
            </span>
          </button>
        </div>

        <!-- Portfolio Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <NuxtLink
            v-for="(item, index) in filteredItems"
            :key="item.slug"
            :to="`/proyectos/${item.slug}`"
            class="group relative flex flex-col rounded-[28px] overflow-hidden bg-white border border-zinc-200/90 hover:border-red-500/40 shadow-sm hover:shadow-[0_24px_50px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1.5"
            :class="{ 'md:col-span-2 lg:col-span-2': index === 0 && selectedCategory === 'ALL' }"
          >
            <div
              class="relative w-full overflow-hidden bg-zinc-950"
              :class="index === 0 && selectedCategory === 'ALL' ? 'aspect-[16/9] sm:aspect-[21/10]' : 'aspect-[16/11]'"
            >
              <img
                :src="item.image"
                :alt="item.title"
                loading="lazy"
                decoding="async"
                class="w-full h-full object-cover transform transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>

              <div class="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
                <span class="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-white text-[11px] font-bold uppercase tracking-wider">
                  {{ item.categoryLabel }}
                </span>

                <span v-if="item.metric" class="px-3 py-1 rounded-full bg-red-600 text-white text-[11px] font-extrabold tracking-wide shadow-lg">
                  {{ item.metric }}
                </span>
              </div>

              <div class="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-white text-zinc-950 group-hover:bg-red-600 group-hover:text-white flex items-center justify-center shadow-xl transform transition-all duration-300 group-hover:scale-110 z-10">
                <i class="bi bi-arrow-up-right text-sm font-bold"></i>
              </div>
            </div>

            <div class="p-6 sm:p-8 flex flex-col flex-grow justify-between space-y-5">
              <div class="space-y-2.5">
                <h3 class="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight leading-snug group-hover:text-red-600 transition-colors">
                  {{ item.title }}
                </h3>
                <p class="text-zinc-600 text-sm leading-relaxed line-clamp-2">
                  {{ item.description }}
                </p>
              </div>

              <div class="pt-4 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-3">
                <div class="flex flex-wrap gap-1.5">
                  <span
                    v-for="(tech, tIdx) in item.stack"
                    :key="tIdx"
                    class="px-2.5 py-1 rounded-md bg-zinc-100 text-zinc-700 text-[11px] font-semibold"
                  >
                    {{ tech }}
                  </span>
                </div>
                <span class="text-xs font-extrabold text-zinc-900 group-hover:text-red-600 flex items-center gap-1 shrink-0 transition-colors">
                  Voir l'étude <i class="bi bi-arrow-right group-hover:translate-x-1 transition-transform"></i>
                </span>
              </div>
            </div>
          </NuxtLink>
        </div>

      </div>
    </section>

    <!-- 7. FAQ SECTION (Tailored for France & EU CTOs & Founders) -->
    <section id="faq" class="bg-white text-zinc-900 py-24 lg:py-32 border-t border-zinc-200">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <h2 class="text-3xl sm:text-5xl font-black text-zinc-950 tracking-tight">
            Questions Fréquentes <span class="text-red-600">(France &amp; UE)</span>
          </h2>
          <p class="text-zinc-600 text-base sm:text-lg mt-4">
            Tout ce que les CTOs, DSI et fondateurs en France et dans l'Union Européenne doivent savoir avant de collaborer avec CODEVS.
          </p>
        </div>

        <div class="space-y-4">
          <div
            v-for="(item, i) in faqs"
            :key="i"
            class="border border-zinc-200 rounded-2xl overflow-hidden bg-zinc-50 hover:border-red-500/40 transition-colors"
          >
            <button
              @click="activeFaq = activeFaq === i ? null : i"
              class="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-zinc-950 text-base sm:text-lg"
            >
              <span>{{ item.question }}</span>
              <i class="bi text-red-600 text-xl transition-transform" :class="activeFaq === i ? 'bi-dash-lg' : 'bi-plus-lg'"></i>
            </button>
            <div v-show="activeFaq === i" class="px-6 pb-6 text-zinc-600 text-sm sm:text-base leading-relaxed border-t border-zinc-200/60 pt-4">
              {{ item.answer }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 8. Careers Teaser Banner (Direct link to /fr/carrieres) -->
    <section class="py-16 bg-[#0a0a0f] border-t border-white/10 text-white relative overflow-hidden">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div class="space-y-2">
          <h3 class="text-2xl sm:text-3xl font-black text-white">Architecte Logiciel Senior ou Ingénieur IA ?</h3>
          <p class="text-zinc-400 text-sm max-w-2xl">
            Concevez des systèmes cloud haute concurrence et des agents IA autonomes avec nos équipes d'ingénierie. 100% télétravail pour des clients en France, dans l'UE et aux Amériques.
          </p>
        </div>
        <NuxtLink to="/fr/carrieres" class="shrink-0 px-6 py-3.5 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-extrabold text-sm flex items-center gap-2 transition-all shadow-xl group">
          <span>Découvrir nos Carrières &amp; Postuler</span>
          <i class="bi bi-arrow-right group-hover:translate-x-1 transition-transform"></i>
        </NuxtLink>
      </div>
    </section>

    <!-- 9. CONTACT & DISCOVERY FORM SECTION -->
    <section
      id="contact"
      class="contact-section bg-[#07070a] text-gray-200 py-28 lg:py-36 border-t border-zinc-900 relative overflow-hidden"
    >
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        
        <div class="max-w-3xl mb-16">
          <h2 class="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.05]">
            Chiffrez Votre Projet <br />
            <span class="text-[#E7000B]">
              Logiciel ou IA Aujourd'hui.
            </span>
          </h2>
          <p class="text-zinc-400 text-base sm:text-lg mt-5 leading-relaxed">
            Présentez-nous votre feuille de route technique, vos enjeux de bases de données ou vos besoins en France et dans l'Union Européenne. Un <strong class="text-white">Architecte Logiciel Senior &amp; Lead Bases de Données</strong> vous répondra sous 24 heures avec une proposition claire.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          <!-- Left Column: Coordinates & Direct EU Communication -->
          <div class="lg:col-span-5 space-y-6">
            
            <div class="bg-[#0e0e13] border border-white/15 p-8 rounded-[28px] shadow-xl">
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 rounded-2xl bg-red-600/15 border border-red-500/30 flex items-center justify-center text-red-500 shrink-0">
                  <i class="bi bi-globe-europe-africa text-2xl"></i>
                </div>
                <div class="space-y-1">
                  <span class="text-xs font-bold uppercase text-red-500 tracking-wider">France &amp; Union Européenne</span>
                  <h3 class="text-xl font-bold text-white">Architectes Seniors &amp; Conformité RGPD</h3>
                  <p class="text-zinc-400 text-sm">Synchronisation quotidienne heure de Paris (CET/CEST), hébergement souverain UE et contrats en Euros.</p>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <a :href="whatsappFRUrl" target="_blank" rel="noopener noreferrer" 
                 class="bg-[#0e0e13] border border-white/15 p-7 rounded-[28px] shadow-xl group hover:border-red-500/40 transition-colors block">
                <div class="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-white group-hover:bg-[#E7000B] group-hover:border-[#E7000B] transition-colors mb-4">
                  <i class="bi bi-whatsapp text-2xl"></i>
                </div>
                <span class="text-xs font-bold uppercase text-zinc-400 tracking-wider">WhatsApp Direct</span>
                <div class="text-base font-bold text-white mt-1 group-hover:text-red-400 transition-colors">+57 313 806 6800</div>
                <p class="text-red-400 text-xs mt-1 font-semibold">Réponse en &lt; 5 minutes</p>
              </a>

              <a href="mailto:comercial@codevs.dev" 
                 class="bg-[#0e0e13] border border-white/15 p-7 rounded-[28px] shadow-xl group hover:border-red-500/40 transition-colors block">
                <div class="w-12 h-12 rounded-2xl bg-red-600/15 border border-red-500/30 flex items-center justify-center text-red-500 mb-4">
                  <i class="bi bi-envelope-at text-2xl"></i>
                </div>
                <span class="text-xs font-bold uppercase text-zinc-400 tracking-wider">Email Direct</span>
                <div class="text-base font-bold text-white mt-1 group-hover:text-red-400 transition-colors">comercial@codevs.dev</div>
                <p class="text-zinc-500 text-xs mt-1">Appels d'offres &amp; Devis (NDA)</p>
              </a>
            </div>

            <div class="p-6 rounded-2xl bg-[#0e0e13] border border-white/15 text-xs text-zinc-300 space-y-2">
              <div class="flex items-center gap-2 font-bold text-red-500">
                <i class="bi bi-shield-check text-base"></i>
                <span>Pourquoi choisir CODEVS en France &amp; UE ?</span>
              </div>
              <ul class="space-y-1.5 text-zinc-300">
                <li>✓ Prototype interactif &amp; modèle de base de données livrés en 7 jours.</li>
                <li>✓ Paiements sécurisés par jalons (EUR / SEPA) &amp; SLA contractuel.</li>
                <li>✓ 100% de Propriété Intellectuelle (IP) cédée sous NDA mutuel &amp; RGPD.</li>
              </ul>
            </div>

          </div>

          <!-- Right Column: Interactive Proposal Form -->
          <div class="lg:col-span-7">
            <div class="bg-[#0e0e13] border border-white/15 p-8 sm:p-12 rounded-[32px] shadow-2xl">
              
              <form @submit.prevent="submitContact" class="space-y-6">
                
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div class="space-y-2">
                    <label class="text-xs font-bold uppercase tracking-wider text-zinc-300">Nom Complet *</label>
                    <input v-model="form.name" type="text" required placeholder="Claire Moreau"
                      class="w-full px-4 py-3.5 rounded-2xl bg-black/60 border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/30 transition-all text-sm" />
                  </div>

                  <div class="space-y-2">
                    <label class="text-xs font-bold uppercase tracking-wider text-zinc-300">Email Professionnel *</label>
                    <input v-model="form.email" type="email" required placeholder="claire@entreprise.fr"
                      class="w-full px-4 py-3.5 rounded-2xl bg-black/60 border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/30 transition-all text-sm" />
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div class="space-y-2">
                    <label class="text-xs font-bold uppercase tracking-wider text-zinc-300">Entreprise / Organisation</label>
                    <input v-model="form.company" type="text" placeholder="Société SAS — Paris / UE"
                      class="w-full px-4 py-3.5 rounded-2xl bg-black/60 border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/30 transition-all text-sm" />
                  </div>

                  <div class="space-y-2">
                    <label class="text-xs font-bold uppercase tracking-wider text-zinc-300">Budget Estimé (EUR)</label>
                    <select v-model="form.budget"
                      class="w-full px-4 py-3.5 rounded-2xl bg-black/60 border border-white/15 text-white focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/30 transition-all text-sm">
                      <option value="">Sélectionner une tranche</option>
                      <option value="5 000 € – 15 000 €">5 000 € – 15 000 € (MVP / Audit / IA)</option>
                      <option value="15 000 € – 35 000 €">15 000 € – 35 000 € (Plateforme Sur Mesure)</option>
                      <option value="35 000 € – 80 000 €">35 000 € – 80 000 € (ERP / SaaS Complet)</option>
                      <option value="+80 000 €">+80 000 € (Escouade Dédiée / Transformation)</option>
                    </select>
                  </div>
                </div>

                <div class="space-y-2">
                  <label class="text-xs font-bold uppercase tracking-wider text-zinc-300">Détails du Projet &amp; Objectifs *</label>
                  <textarea v-model="form.message" rows="4" required placeholder="Décrivez votre besoin logiciel, vos enjeux de bases de données, votre projet d'agent IA ou votre pays dans l'UE..."
                    class="w-full px-4 py-3.5 rounded-2xl bg-black/60 border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/30 transition-all text-sm resize-none"></textarea>
                </div>

                <div v-if="submitError" class="p-3 rounded-xl bg-red-950/30 border border-red-500/40 text-red-400 text-sm">
                  {{ submitError }}
                </div>

                <div v-if="submitted" class="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-400 text-sm font-semibold">
                  ✓ Demande reçue avec succès ! Un Architecte Senior vous contactera sous 24 heures ouvrées.
                </div>

                <button type="submit" :disabled="submitting"
                  class="w-full py-4 px-8 rounded-2xl bg-[#E7000B] hover:bg-red-700 disabled:opacity-50 text-white font-extrabold text-sm sm:text-base transition-all duration-300 shadow-xl shadow-red-950/40 flex items-center justify-center gap-2 cursor-pointer">
                  <span v-if="submitting">Envoi en cours...</span>
                  <span v-else>Recevoir mon Diagnostic &amp; Devis Gratuit</span>
                  <i v-if="!submitting" class="bi bi-arrow-right"></i>
                </button>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import emailjs from 'emailjs-com';
import MindMarketTimelineSection from '~/components/MindMarketTimelineSection.vue';
import NeverDoneSection from '~/components/NeverDoneSection.vue';

const whatsappFRUrl = 'https://wa.me/573138066800?text=Bonjour%20CODEVS%2C%20je%20souhaite%20chiffrer%20un%20projet%20de%20d%C3%A9veloppement%20logiciel%2C%20base%20de%20donn%C3%A9es%20ou%20IA%20pour%20la%20France%20/%20l%27Union%20Europ%C3%A9enne.';

const rotatingWords = [
  'écosystèmes cloud.',
  'startups européennes.',
  'PME & ETI en France.',
  'cabinets juridiques.',
  'opérations complexes.'
];
const currentWordIndex = ref(0);
const currentRotatingWord = ref(rotatingWords[0]);
let wordInterval = null;

onMounted(() => {
  wordInterval = setInterval(() => {
    currentWordIndex.value = (currentWordIndex.value + 1) % rotatingWords.length;
    currentRotatingWord.value = rotatingWords[currentWordIndex.value];
  }, 2400);
});

onBeforeUnmount(() => {
  if (wordInterval) clearInterval(wordInterval);
});

const euRegions = [
  { slug: 'france', label: 'France' },
  { slug: 'union-europeenne', label: 'Union Européenne (27 pays)' },
  { slug: 'paris', label: 'Paris & Île-de-France' },
  { slug: 'lyon', label: 'Lyon' },
  { slug: 'marseille', label: 'Marseille' },
  { slug: 'toulouse', label: 'Toulouse' },
  { slug: 'bordeaux', label: 'Bordeaux' },
  { slug: 'bruxelles', label: 'Bruxelles' },
  { slug: 'geneve', label: 'Genève' }
];

const breakpoints = {
  320: { slidesPerView: 2, spaceBetween: 25 },
  480: { slidesPerView: 3, spaceBetween: 35 },
  768: { slidesPerView: 4, spaceBetween: 50 },
  1024: { slidesPerView: 5, spaceBetween: 70 },
};

const logos = [
  { src: '/img/technologies/spring.png', alt: 'Spring Boot & Java Microservices - CODEVS' },
  { src: '/img/technologies/Angular.png', alt: 'Angular, Vue & Nuxt Frontend - CODEVS' },
  { src: '/img/technologies/mongo.png', alt: 'PostgreSQL, MySQL & MongoDB - CODEVS' },
  { src: '/img/technologies/php.png', alt: 'Backend APIs & Architecture - CODEVS' },
  { src: '/img/technologies/swift.png', alt: 'Swift iOS Native Apps - CODEVS' },
  { src: '/img/technologies/flutter.png', alt: 'Flutter Cross-Platform Apps - CODEVS' },
  { src: '/img/technologies/tailwind.png', alt: 'Tailwind CSS Design Systems - CODEVS' },
  { src: '/img/technologies/vue.png', alt: 'Vue.js & Nuxt 3 SSR - CODEVS' },
  { src: '/img/technologies/figma.png', alt: 'Figma UI/UX Engineering - CODEVS' },
  { src: '/img/technologies/wordpress.png', alt: 'Headless CMS & Performance - CODEVS' }
];

const solutions = [
  {
    icon: 'bi bi-code-square',
    title: 'Développement Logiciel Sur Mesure (FR / UE)',
    description: 'ERP métier, CRM avancés, plateformes SaaS multi-tenant et portails clients conçus de zéro en Spring Boot, Nuxt 3 et PostgreSQL. 100% conformes RGPD, hébergeables sur AWS Paris, OVHcloud ou Scaleway.',
    tags: ['Spring Boot / Java', 'Nuxt 3 / Vue / TypeScript', 'RGPD & Cloud UE', '100% Cession IP'],
    cta: 'Explorer le Développement Logiciel',
    link: '/fr/services/developpement-logiciel'
  },
  {
    icon: 'bi bi-database-fill-gear',
    title: 'Architecture & Optimisation de Bases de Données',
    description: 'Conception de schémas relationnels et vectoriels (PostgreSQL, pgvector, MySQL, MongoDB, Redis), audit de requêtes lentes, partitionnement et haute disponibilité pour charges critiques.',
    tags: ['PostgreSQL & pgvector', 'Tuning SQL', 'Haute Disponibilité', 'Migration Zéro Downtime'],
    cta: 'Découvrir notre Conseil Logiciel',
    link: '/fr/services/conseil-logiciel'
  },
  {
    icon: 'bi bi-robot',
    title: 'Agents IA Autonomes & Omnicanalité 24/7',
    description: 'Déploiement d\'agents IA connectés à WhatsApp Cloud API, CRM et bases documentaires RAG pour qualifier vos prospects, répondre instantanément et automatiser vos workflows en français, anglais et espagnol.',
    tags: ['Agents IA / RAG', 'WhatsApp Cloud API', 'Automatisation CRM', 'Confidentialité RGPD'],
    cta: 'Voir nos Solutions IA & Omnicanalité',
    link: '/servicios/automatizaciones-omnicanalidad'
  },
  {
    icon: 'bi bi-briefcase-fill',
    title: 'Conseil IT, Audit de Code & CTO Fractionnel',
    description: 'Audit d\'architecture avant levée de fonds (Due Diligence), sauvetage de projets logiciels en difficulté, réduction des coûts cloud et accompagnement stratégique de vos équipes techniques en France et en Europe.',
    tags: ['Audit Technique', 'CTO Fractionnel', 'Due Diligence VC', 'Scalabilité Cloud'],
    cta: 'Explorer le Conseil Logiciel',
    link: '/fr/services/conseil-logiciel'
  },
  {
    icon: 'bi bi-phone-fill',
    title: 'Applications Mobiles iOS & Android & MVPs',
    description: 'Applications natives et cross-platform (Flutter, Swift) fluides et hors-ligne, ainsi que lancements de MVPs pour startups françaises et européennes prêts à convaincre vos investisseurs.',
    tags: ['Flutter / Swift', 'MVP en 4–8 Semaines', 'UX/UI Premium', 'Architecture Scalable'],
    cta: 'Lancer votre MVP Startup',
    link: '/servicios/desarrollo-mvp-startups'
  }
];

const selectedCategory = ref('ALL');
const categories = [
  { key: 'ALL', label: 'Tous' },
  { key: 'IA_ERP', label: 'IA & ERP' },
  { key: 'WEB', label: 'Web & SaaS' },
  { key: 'MOBILE_UI', label: 'Mobile & UI/UX' }
];

const portfolioItems = [
  {
    slug: 'sin-huellas',
    title: 'Sin Huellas — ERP/CRM Juridique & Agent IA WhatsApp 24/7',
    description: 'Réingénierie complète pour un cabinet juridique : agent IA autonome sur WhatsApp Cloud API, pipeline de dossiers et automatisation de la facturation.',
    image: '/assets/img/projects/sin-huellas.jpg',
    category: 'IA_ERP',
    categoryLabel: 'LegalTech • IA & ERP',
    metric: '+70% Temps Économisé',
    stack: ['Spring Boot', 'PostgreSQL', 'WhatsApp AI', 'Nuxt 3']
  },
  {
    slug: 'moments-gallery',
    title: 'Moments Gallery — Marketplace Photo Événementielle',
    description: 'Plateforme transactionnelle haute concurrence avec paiements automatisés, filigrane en temps réel et livraison cloud instantanée.',
    image: '/assets/img/projects/moments.jpg',
    category: 'WEB',
    categoryLabel: 'Startup • Marketplace',
    metric: 'Haute Concurrence',
    stack: ['Vue.js', 'Spring Boot', 'PostgreSQL', 'Cloud CDN']
  },
  {
    slug: 'alacranes-afc',
    title: 'Alacranes AFC — Plateforme Officielle & SEO #1',
    description: 'Identité numérique sportive, boutique interactive de merchandising et architecture Nuxt SSR positionnée #1 sur Google.',
    image: '/assets/img/projects/alacranes.jpg',
    category: 'WEB',
    categoryLabel: 'Web & SEO #1',
    metric: '#1 Google SEO',
    stack: ['Nuxt 3', 'Tailwind CSS', 'SEO Technique']
  },
  {
    slug: 'iptv-max-ui',
    title: 'IPTV Max UI — Design System & Interfaces Smart TV',
    description: 'Architecture UX/UI haute précision conçue pour une navigation instantanée sur téléviseurs intelligents et écrans tactiles.',
    image: '/img/UI/pantalla-principal.png',
    category: 'MOBILE_UI',
    categoryLabel: 'UX/UI & Smart TV',
    metric: 'UX Primée',
    stack: ['Figma', 'Design Tokens', 'TV UX']
  },
  {
    slug: 'iptv-max-player',
    title: 'IPTV Max Player — Moteur de Streaming 60 FPS',
    description: 'Lecteur vidéo natif basse latence optimisé pour la diffusion continue sans coupure sur des flux multimédias exigeants.',
    image: '/img/iptv/iptv-max.png',
    category: 'MOBILE_UI',
    categoryLabel: 'Streaming & Natif',
    metric: '60 FPS Natif',
    stack: ['Native Player', 'HLS/DASH', 'Low Latency']
  }
];

const filteredItems = computed(() => {
  if (selectedCategory.value === 'ALL') return portfolioItems;
  return portfolioItems.filter(item => item.category === selectedCategory.value);
});

const getCategoryCount = (key) => {
  if (key === 'ALL') return portfolioItems.length;
  return portfolioItems.filter(item => item.category === key).length;
};

const activeFaq = ref(0);
const faqs = [
  {
    question: 'CODEVS intervient-il directement en France et dans toute l\'Union Européenne ?',
    answer: 'Oui. Nous accompagnons des startups, PME, ETI et entreprises en France (Paris, Lyon, Marseille, Toulouse, Bordeaux, Lille, Nantes) ainsi que dans l\'ensemble de l\'Union Européenne (Belgique, Luxembourg, Espagne, Allemagne, Pays-Bas) et en Suisse. Tous nos projets sont pilotés avec des points de synchronisation quotidiens sur l\'heure de Paris (CET/CEST).'
  },
  {
    question: 'Vos logiciels, bases de données et agents IA respectent-ils le RGPD ?',
    answer: 'Absolument. La conformité RGPD (GDPR) est intégrée dès la conception (Privacy by Design) : hébergement des données au sein de l\'Union Européenne (AWS Paris eu-west-3, Francfort eu-central-1, OVHcloud ou Scaleway), chiffrement au repos et en transit, gestion fine des consentements et signature d\'accords de traitement des données (DPA) et NDA mutuels.'
  },
  {
    question: 'Comment fonctionnent la facturation en Euros et la propriété intellectuelle ?',
    answer: 'Nous émettons des factures internationales claires en Euros (€) payables par virement SEPA / SWIFT ou carte professionnelle selon des jalons vérifiables. Chaque contrat inclut une cession intégrale (100%) de la propriété intellectuelle et du code source directement sur vos dépôts GitHub ou GitLab.'
  },
  {
    question: 'Comment se déroule le prototype en 7 jours et le démarrage d\'un projet ?',
    answer: '1) Diagnostic technique gratuit de 15 minutes avec un Architecte Senior. 2) Sous 7 jours, nous livrons un prototype interactif et le schéma de base de données afin de valider le produit avant le développement à grande échelle. 3) Sprints hebdomadaires transparents avec démos en direct.'
  }
];

const form = reactive({
  name: '',
  email: '',
  company: '',
  budget: '',
  message: ''
});
const submitting = ref(false);
const submitted = ref(false);
const submitError = ref('');

const SERVICE_ID = 'service_hr46a0m';
const TEMPLATE_ID = 'template_ukb8rwn';
const USER_ID = 'acYcG-H_ve6kHe1tn';

const submitContact = async () => {
  submitting.value = true;
  submitted.value = false;
  submitError.value = '';

  const subjectLine = `Demande France/UE : ${form.company || form.name} (${form.budget || 'Sur mesure'})`;
  let delivered = false;

  try {
    const res = await $fetch('/api/contact', {
      method: 'POST',
      body: {
        name: form.name,
        email: form.email,
        company: form.company,
        budget: form.budget,
        subject: subjectLine,
        message: form.message,
        lang: 'fr'
      }
    });
    if (res && res.ok) {
      delivered = true;
    }
  } catch (_) {}

  if (!delivered) {
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: form.name,
          from_name: form.name,
          email: form.email,
          reply_to: form.email,
          subject: subjectLine,
          message: `Entreprise : ${form.company || 'N/A'}\nBudget : ${form.budget || 'N/A'}\n\n${form.message}`,
          to_email: 'alejandroibarrab0532@gmail.com'
        },
        USER_ID
      );
      delivered = true;
    } catch (_) {}
  }

  if (delivered) {
    submitted.value = true;
    form.name = '';
    form.email = '';
    form.company = '';
    form.budget = '';
    form.message = '';
  } else {
    submitError.value = 'Impossible de joindre le serveur mail. Écrivez-nous directement sur WhatsApp.';
  }

  submitting.value = false;
};

useHead({
  htmlAttrs: { lang: 'fr' },
  title: 'CODEVS | Développement Logiciel Sur Mesure, Bases de Données & IA — France & Union Européenne',
  meta: [
    {
      name: 'description',
      content: 'CODEVS : agence d\'ingénierie logicielle sur mesure, architecture de bases de données PostgreSQL/SQL et agents IA 24/7 pour la France et l\'Union Européenne. Conformité RGPD, hébergement UE et 100% cession IP.'
    },
    {
      name: 'keywords',
      content: 'développement logiciel sur mesure france, agence développement logiciel paris, ingénierie logicielle union européenne, architecture bases de données postgresql, agents ia whatsapp entreprise, conseil it cto fractionnel france, développement saas rgpd, codevs'
    },
    { property: 'og:locale', content: 'fr_FR' },
    { property: 'og:title', content: 'CODEVS | Développement Logiciel Sur Mesure, Bases de Données & IA — France & UE' },
    { property: 'og:description', content: 'Architectes logiciels seniors et experts bases de données pour la France et l\'Union Européenne. Conformité RGPD, facturation EUR et 100% IP.' },
    { property: 'og:image', content: 'https://www.codevs.dev/assets/img/services/omnichannel-dashboard.jpg' },
    { property: 'og:url', content: 'https://www.codevs.dev/fr' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'CODEVS | Développement Logiciel Sur Mesure, Bases de Données & IA — France & UE' },
    { name: 'twitter:description', content: 'Ingénierie logicielle sur mesure, bases de données cloud et agents IA pour les entreprises en France et dans l\'Union Européenne.' },
    { name: 'twitter:image', content: 'https://www.codevs.dev/assets/img/services/omnichannel-dashboard.jpg' }
  ],
  link: [
    { rel: 'canonical', href: 'https://www.codevs.dev/fr' },
    { rel: 'alternate', hreflang: 'fr', href: 'https://www.codevs.dev/fr' },
    { rel: 'alternate', hreflang: 'fr-FR', href: 'https://www.codevs.dev/fr' },
    { rel: 'alternate', hreflang: 'es', href: 'https://www.codevs.dev/' },
    { rel: 'alternate', hreflang: 'es-CO', href: 'https://www.codevs.dev/' },
    { rel: 'alternate', hreflang: 'en', href: 'https://www.codevs.dev/en' },
    { rel: 'alternate', hreflang: 'en-US', href: 'https://www.codevs.dev/en' },
    { rel: 'alternate', hreflang: 'x-default', href: 'https://www.codevs.dev/' }
  ]
});

useJsonld(() => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  'name': 'CODEVS — Développement Logiciel Sur Mesure, Bases de Données & IA (France & Union Européenne)',
  'alternateName': ['CODEVS', 'CODEVS France', 'CODEVS Europe'],
  'url': 'https://www.codevs.dev/fr',
  'image': 'https://www.codevs.dev/img/codevs.png',
  'description': 'Développement logiciel sur mesure, architecture de bases de données PostgreSQL/SQL et agents IA conformes RGPD pour les entreprises en France et dans l\'Union Européenne.',
  'priceRange': '€€€',
  'telephone': '+57 313 806 6800',
  'email': 'comercial@codevs.dev',
  'areaServed': [
    { '@type': 'Country', 'name': 'France' },
    { '@type': 'AdministrativeArea', 'name': 'European Union' },
    { '@type': 'Country', 'name': 'Belgium' },
    { '@type': 'Country', 'name': 'Switzerland' },
    { '@type': 'Country', 'name': 'Luxembourg' },
    { '@type': 'Country', 'name': 'Spain' },
    { '@type': 'Country', 'name': 'Germany' }
  ]
}));
</script>

<style scoped>
.mesh-gradient-container {
  background-color: #07070a;
}

.mesh-glass-card {
  background-color: #0e0e13;
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 28px 64px rgba(0, 0, 0, 0.65);
}

.huge-slide-enter-active,
.huge-slide-leave-active {
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease;
}

.huge-slide-enter-from {
  transform: translateY(100%);
  opacity: 0;
}

.huge-slide-leave-to {
  transform: translateY(-100%);
  opacity: 0;
}

.sticky-stack-card {
  position: sticky;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.sticky-stack-card:hover {
  box-shadow: 0 30px 70px rgba(0, 0, 0, 0.12);
}

@keyframes marquee-scroll {
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-50%);
  }
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee-scroll 32s linear infinite;
}

.marquee-track:hover {
  animation-play-state: paused;
}
</style>
