<template>
  <div ref="rootRef" class="mm-experience relative bg-[#07070a] text-white overflow-x-clip select-none">

    <!-- =========================================================================
         1. INTRO & THE THREAD TIMELINE (MindMarket Signature Winding Ribbon in Pure White, Black & Crimson Red)
         ========================================================================= -->
    <section
      id="about"
      ref="timelineSectionRef"
      class="relative bg-white text-[#0A0A0E] rounded-t-[40px] sm:rounded-t-[60px] pt-16 sm:pt-28 pb-24 sm:pb-36 overflow-hidden shadow-[0_-25px_70px_rgba(0,0,0,0.65)]"
    >
      <!-- Subtle Editorial Grid Texture -->
      <div class="absolute inset-0 opacity-[0.04] pointer-events-none"
        style="background-image: radial-gradient(#0A0A0E 1.25px, transparent 1.25px); background-size: 28px 28px;">
      </div>

      <!-- 1.1 Intro Block (Left Narrative + Right Interactive Tech Scene) -->
      <div class="container mx-auto px-5 sm:px-10 lg:px-16 max-w-7xl relative z-20">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          <!-- Left Column: Human + Engineering + Academic Authority Narrative -->
          <div class="lg:col-span-6 space-y-6">

            <h2 class="text-3xl sm:text-5xl lg:text-[3.15rem] font-extrabold text-[#0A0A0E] tracking-tight leading-[1.1] text-balance">
              {{ isFr
                ? 'CODEVS conçoit des logiciels sur mesure, des bases de données haute performance et des agents IA pour la France et l\'Union Européenne.'
                : isEn
                ? 'CODEVS builds custom software, database architectures & AI agents led by senior engineers and software architects.'
                : 'CODEVS desarrolla software a la medida, bases de datos de alto rendimiento e IA con ingenieros senior y arquitectos de software.'
              }}
            </h2>

            <p class="text-base sm:text-xl text-zinc-600 font-medium leading-relaxed max-w-xl">
              {{ isFr
                ? 'Pourquoi confier votre croissance à des modèles génériques quand votre plateforme peut être conçue par des architectes logiciels seniors et des experts en bases de données ? Code propre, moteurs PostgreSQL/SQL ultra-rapides, conformité RGPD et agents IA 24/7 prêts à multiplier votre chiffre d\'affaires.'
                : isEn
                ? 'Why trust templates or junior freelancers when your system can be architected by senior engineers who specialize in enterprise software and database design? We deliver clean code, optimized PostgreSQL/SQL engines, autonomous 24/7 WhatsApp AI, and turn-key ERPs designed to multiply your revenue.'
                : '¿Por qué arriesgar tu inversión con plantillas o código improvisado cuando tu plataforma puede ser creada por ingenieros senior y arquitectos de bases de datos? Entregamos código limpio, motores SQL/PostgreSQL ultra rápidos, agentes de IA 24/7 en WhatsApp y sistemas ERP listos para multiplicar tus ventas.'
              }}
            </p>

            <!-- High-Conversion Buying Triggers Strip (Red, White & Black) -->
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
              <div class="px-3.5 py-2.5 rounded-xl bg-white text-[#0A0A0E] border-0 shadow-md">
                <div class="text-xs font-black uppercase text-[#E7000B]">{{ isFr ? 'Prototype en 7 Jours' : isEn ? '7-Day Prototype' : 'Prototipo en 7 Días' }}</div>
                <div class="text-[11px] font-bold text-[#0A0A0E] mt-0.5">{{ isFr ? 'Validez avant d\'investir' : isEn ? 'See before you scale' : 'Valida antes de invertir' }}</div>
              </div>
              <div class="px-3.5 py-2.5 rounded-xl bg-[#0A0A0E] text-white border-0 shadow-md">
                <div class="text-xs font-black uppercase text-white">{{ isFr ? 'Experts BDD & SQL' : isEn ? 'DB & Code Masters' : 'Expertos en BD & SQL' }}</div>
                <div class="text-[11px] font-bold text-zinc-300 mt-0.5">{{ isFr ? 'Zéro latence ni pannes' : isEn ? 'Zero slow queries' : 'Cero caídas o lentitud' }}</div>
              </div>
              <div class="col-span-2 sm:col-span-1 px-3.5 py-2.5 rounded-xl bg-white text-[#0A0A0E] border-0 shadow-md">
                <div class="text-xs font-black uppercase text-[#E7000B]">{{ isFr ? '100% IP & RGPD' : isEn ? '100% IP Guaranteed' : 'Garantía por Contrato' }}</div>
                <div class="text-[11px] font-bold text-[#0A0A0E] mt-0.5">{{ isFr ? 'Paiement par jalons' : isEn ? 'Milestone payments' : 'Pagos por avances reales' }}</div>
              </div>
            </div>

            <div class="pt-2 flex flex-wrap items-center gap-3.5">
              <a href="#contact" class="mm-btn">
                <span class="mm-btn-icon -hover">
                  <i class="bi bi-arrow-up-right text-sm"></i>
                </span>
                <span class="mm-btn-label">
                  {{ isFr ? 'Demander un Devis Logiciel' : isEn ? 'Quote My Software Now' : 'Cotizar Mi Software Ahora' }}
                </span>
                <span class="mm-btn-icon -default">
                  <i class="bi bi-arrow-up-right text-sm"></i>
                </span>
              </a>

              <a
                :href="isFr
                  ? 'https://wa.me/573138066800?text=Bonjour%20CODEVS%20!%20Je%20souhaite%20chiffrer%20un%20projet%20logiciel%20ou%20base%20de%20donn%C3%A9es%20pour%20la%20France%20/%20l%27Union%20Europ%C3%A9enne.'
                  : isEn
                  ? 'https://wa.me/573138066800?text=Hello%20CODEVS!%20I%20want%20to%20quote%20a%20custom%20software%20/%20database%20project%20with%20your%20engineering%20team.'
                  : 'https://wa.me/573138066800?text=Hola%20CODEVS,%20quiero%20cotizar%20un%20proyecto%20de%20desarrollo%20de%20software%20/%20bases%20de%20datos%20con%20su%20equipo%20de%20ingenieros.'"
                target="_blank"
                rel="noopener noreferrer"
                class="mm-btn -dark"
              >
                <span class="mm-btn-icon -hover">
                  <i class="bi bi-whatsapp text-sm"></i>
                </span>
                <span class="mm-btn-label">
                  {{ isFr ? 'Parler à un Architecte (WhatsApp)' : isEn ? 'WhatsApp Senior Engineer' : 'Hablar por WhatsApp' }}
                </span>
                <span class="mm-btn-icon -default">
                  <i class="bi bi-whatsapp text-sm"></i>
                </span>
              </a>
            </div>
          </div>

          <!-- Right Column: Playful Interactive Vector Hub (Zero-Blur High-Speed Solid Card in Black, White & Red) -->
          <div class="lg:col-span-6 relative">
            <div
              ref="introVisualRef"
              class="relative mx-auto max-w-lg lg:max-w-none rounded-[36px] bg-[#0A0A0E] p-6 sm:p-8 shadow-[0_28px_70px_rgba(10,10,14,0.28)] border-0 overflow-hidden group"
            >
              <!-- Top Window Bar -->
              <div class="relative z-10 flex items-center justify-between pb-4 border-b border-white/10">
                <div class="flex items-center gap-2">
                  <span class="w-3 h-3 rounded-full bg-[#E7000B]"></span>
                  <span class="w-3 h-3 rounded-full bg-white"></span>
                  <span class="w-3 h-3 rounded-full bg-zinc-600"></span>
                  <span class="ml-2 text-xs font-semibold text-zinc-400">codevs-engine://architecture-db-ai</span>
                </div>
                <span class="px-2.5 py-0.5 rounded-full bg-[#E7000B] text-white text-[10px] font-black uppercase tracking-wider">
                  {{ isFr ? 'SLA < 1s' : isEn ? 'Sub-Second SLA' : 'Ultra Rápido' }}
                </span>
              </div>

              <!-- Interactive Node Grid -->
              <div class="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-5">
                <!-- Card Node 1: Custom Software & AI -->
                <div class="p-4 rounded-2xl bg-white/[0.05] border border-white/15 hover:border-[#E7000B] transition-colors duration-200">
                  <div class="flex items-center justify-between mb-2">
                    <span class="w-8 h-8 rounded-xl bg-[#E7000B] text-white flex items-center justify-center font-bold text-sm">
                      <i class="bi bi-cpu-fill"></i>
                    </span>
                    <span class="text-[11px] text-white font-bold tracking-wider">CLEAN CODE</span>
                  </div>
                  <div class="text-white font-bold text-sm">{{ isFr ? 'Logiciel Sur Mesure & IA' : isEn ? 'Custom Software & AI' : 'Software a Medida & IA' }}</div>
                  <div class="text-zinc-400 text-xs mt-0.5">{{ isFr ? 'Web, Mobile, SaaS & IA WhatsApp 24/7' : isEn ? 'Web, Mobile, SaaS & WhatsApp AI' : 'Web, Apps, ERP y Agentes WhatsApp 24/7' }}</div>
                </div>

                <!-- Card Node 2: Database Architecture & Senior Architects -->
                <div class="p-4 rounded-2xl bg-white/[0.05] border border-white/15 hover:border-white transition-colors duration-200">
                  <div class="flex items-center justify-between mb-2">
                    <span class="w-8 h-8 rounded-xl bg-white text-[#0A0A0E] flex items-center justify-center font-bold text-sm">
                      <i class="bi bi-database-fill-gear"></i>
                    </span>
                    <span class="text-[11px] text-[#E7000B] font-bold tracking-wider">SQL / NoSQL</span>
                  </div>
                  <div class="text-white font-bold text-sm">{{ isFr ? 'Architecture Bases de Données' : isEn ? 'Database Architecture' : 'Arquitectura de Bases de Datos' }}</div>
                  <div class="text-zinc-400 text-xs mt-0.5">{{ isFr ? 'Par des architectes BDD seniors' : isEn ? 'Designed by Senior DB Architects' : 'Por arquitectos senior de software y BD' }}</div>
                </div>

                <!-- Card Node 3 (Full Width Academic & Enterprise Authority Strip) -->
                <div class="sm:col-span-2 p-4 rounded-2xl bg-white/[0.07] border border-white/15 flex items-center justify-between gap-4">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-[#E7000B] text-white flex items-center justify-center font-black text-base shrink-0 shadow">
                      <i class="bi bi-mortarboard-fill"></i>
                    </div>
                    <div>
                      <div class="text-white font-bold text-xs sm:text-sm">
                        {{ isFr ? 'Rigueur d\'Ingénierie & RGPD (PostgreSQL • Spring Boot • Nuxt)' : isEn ? 'Engineering + Academic Rigor (PostgreSQL • Spring Boot • Nuxt)' : 'Rigor Académico + Empresarial (PostgreSQL • Spring Boot • Nuxt)' }}
                      </div>
                      <div class="text-zinc-300 text-[11px] mt-0.5">
                        {{ isFr ? 'Nous concevons vos plateformes critiques pour la France et l\'Union Européenne' : isEn ? 'We build enterprise software AND train teams in programming & databases' : 'Desarrollamos tu plataforma y formamos equipos en programación y bases de datos' }}
                      </div>
                    </div>
                  </div>
                  <NuxtLink to="/proyectos/sin-huellas" class="hidden sm:inline-flex px-3.5 py-1.5 rounded-full bg-white hover:bg-[#E7000B] text-[#0A0A0E] hover:text-white text-xs font-bold shrink-0 transition-colors">
                    {{ isFr ? 'Voir le Cas →' : isEn ? 'See Case →' : 'Ver Caso →' }}
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <!-- =====================================================================
           1.2 WINDING SVG RIBBON CANVAS ("THE THREAD") + 4 BOUNCE TILES
           ===================================================================== -->
      <div ref="threadCanvasRef" class="relative w-full mt-12 sm:mt-20 overflow-hidden">
        
        <!-- Max-W-7xl Centered Stage: Locks the SVG, Badges and Cards to the EXACT SAME Coordinate Box across 1080p, 2K, 4K & Mobile -->
        <div class="relative mx-auto max-w-7xl px-5 sm:px-10 lg:px-16 min-h-[2500px] md:min-h-[3000px] lg:min-h-[3400px]">

          <!-- THE ORIGINAL ELONGATED RESPONSIVE WINDING SVG RIBBON (Harmonic 1:1 Aspect Ratio) -->
          <div class="absolute inset-0 pointer-events-none z-0 overflow-hidden">
            <svg
              aria-hidden="true"
              focusable="false"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1944.2 6151.5"
              preserveAspectRatio="xMidYMid slice"
              class="w-full h-full"
            >
              <!-- Base Track Guide (Soft Neutral Path so user sees the aerodynamic road ahead) -->
              <path
                fill="none"
                stroke="#F0F0F5"
                stroke-linecap="round"
                stroke-width="440"
                d="M1085 250c-868 126.5-961 907-29.5 1453S1397 3353 733 3318s-606-718-53.6-808c552.3-90 1689.3 743.4 475.6 1689-985 767.5-234 1313-234 1702.5"
              />

              <!-- Single Unified Animated Ribbon (Solid #E7000B Stroke with Dynamic Scroll Reveal - Zero GPU Lag) -->
              <path
                ref="mainPathRef"
                fill="none"
                stroke="#E7000B"
                stroke-linecap="round"
                stroke-width="440"
                class="mm-ribbon-active"
                style="will-change: stroke-dashoffset;"
                d="M1085 250c-868 126.5-961 907-29.5 1453S1397 3353 733 3318s-606-718-53.6-808c552.3-90 1689.3 743.4 475.6 1689-985 767.5-234 1313-234 1702.5"
              />
            </svg>
          </div>

          <!-- FLOATING PARALLAX VECTOR BADGES ALONG THE THREAD (Locked inside max-w-7xl) -->
          <!-- Sticker 1: Speed Clock / Sub-second SLA -->
          <div
            data-mm-parallax="-35"
            class="hidden md:flex absolute top-[5%] left-0 sm:left-2 lg:left-4 z-20 w-28 h-28 rounded-3xl bg-white border-0 shadow-2xl rotate-[-8deg] flex-col items-center justify-center text-[#0A0A0E] p-3"
          >
            <i class="bi bi-lightning-charge-fill text-3xl text-[#E7000B]"></i>
            <span class="text-xs font-black uppercase tracking-tight mt-1">&lt; 1s Load</span>
          </div>

          <!-- Sticker 2: Senior Architects & Database Specialists -->
          <div
            data-mm-parallax="45"
            class="hidden md:flex absolute top-[26%] right-0 sm:right-2 lg:right-4 z-20 px-5 py-3 rounded-full bg-[#0A0A0E] border-0 shadow-2xl rotate-[6deg] items-center gap-2.5 text-white font-black text-sm"
          >
            <i class="bi bi-mortarboard-fill text-[#E7000B]"></i>
            <span>{{ isFr ? 'Architectes Logiciels & BDD' : isEn ? 'Senior Software & DB Architects' : 'Arquitectos de Software y BD' }}</span>
          </div>

          <!-- Sticker 3: AI LegalTech Badge -->
          <div
            data-mm-parallax="-40"
            class="hidden md:flex absolute top-[51%] left-0 sm:left-2 lg:left-4 z-20 px-5 py-3 rounded-2xl bg-[#E7000B] border-0 shadow-2xl rotate-[-5deg] items-center gap-2.5 text-white font-black text-sm"
          >
            <i class="bi bi-whatsapp text-lg"></i>
            <span>{{ isFr ? 'Agents IA 24/7' : isEn ? '24/7 AI Agents' : 'Agentes IA 24/7' }}</span>
          </div>

          <!-- Sticker 4: 100% IP Shield -->
          <div
            data-mm-parallax="35"
            class="hidden md:flex absolute top-[76%] right-0 sm:right-2 lg:right-4 z-20 w-32 h-32 rounded-full bg-[#0A0A0E] border-0 shadow-2xl rotate-[10deg] flex-col items-center justify-center text-white text-center p-3"
          >
            <i class="bi bi-shield-lock-fill text-2xl text-[#E7000B]"></i>
            <span class="text-[11px] font-black uppercase leading-tight mt-1">100% IP<br/>Ownership</span>
          </div>

          <!-- ===================================================================
               THE 4 ANIMATED POP-IN STORY TILES (MindMarket .c-tile-animated in Red, White & Black)
               =================================================================== -->
          <div class="relative z-10 flex flex-col gap-20 md:gap-36 lg:gap-40 pt-8 sm:pt-16 pb-12">
            
            <div
              v-for="(tile, idx) in timelineTiles"
              :key="idx"
              ref="tileRefs"
              class="mm-tile-row flex w-full"
              :class="idx % 2 === 0 ? 'md:justify-end' : 'md:justify-start'"
            >
              <div
                class="mm-tile group relative w-full md:w-[58%] lg:w-[50%] bg-white text-[#0A0A0E] rounded-[24px] sm:rounded-[32px] p-7 sm:p-11 lg:p-12 border-0 shadow-[0_20px_50px_rgba(10,10,14,0.08)] flex flex-col gap-6 transition-transform duration-500"
                :style="{ '--tile-accent': tile.accentColor }"
              >
                <!-- Top Pill Tag + Number -->
                <div class="flex items-center justify-between gap-3">
                  <span
                    class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider border-0 shadow-sm"
                    :style="{ backgroundColor: tile.accentColor, color: tile.badgeTextColor }"
                  >
                    <span>{{ tile.badge }}</span>
                  </span>
                  <span class="text-xs font-black text-zinc-400 tracking-wider">0{{ idx + 1 }} / 04</span>
                </div>

                <!-- Monumental Tile Title (Clean Outfit Tracking) -->
                <h3 class="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#0A0A0E] tracking-tight leading-[1.12]">
                  {{ tile.title }}
                </h3>

                <!-- Tile Description -->
                <p class="text-base sm:text-lg text-zinc-600 font-medium leading-relaxed text-balance">
                  {{ tile.description }}
                </p>

                <!-- Highlight Metric Chip inside Tile -->
                <div class="flex flex-wrap items-center gap-2 pt-1">
                  <span
                    v-for="(chip, cIdx) in tile.chips"
                    :key="cIdx"
                    class="text-xs font-bold px-3 py-1 rounded-lg bg-zinc-100 text-[#0A0A0E] border border-zinc-200"
                  >
                    {{ chip }}
                  </span>
                </div>

                <!-- MindMarket Bounce Button CTA -->
                <div class="pt-2">
                  <component
                    :is="tile.isInternal ? NuxtLinkComponent : 'a'"
                    :to="tile.isInternal ? tile.ctaLink : undefined"
                    :href="!tile.isInternal ? tile.ctaLink : undefined"
                    class="mm-btn"
                    :class="tile.btnVariant"
                  >
                    <span class="mm-btn-icon -hover">
                      <i class="bi bi-arrow-right text-sm"></i>
                    </span>
                    <span class="mm-btn-label">
                      {{ tile.ctaLabel }}
                    </span>
                    <span class="mm-btn-icon -default">
                      <i class="bi bi-arrow-right text-sm"></i>
                    </span>
                  </component>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      <!-- Componente Interactivo de Cohete: Vuela desde el inicio hasta el centro de la espiral y la sigue -->
      <RocketScroll
        :section-el="timelineSectionRef"
        :canvas-el="threadCanvasRef"
        :path-el="mainPathRef"
      />
    </section>

    <!-- =========================================================================
         2. STICKY NUMBERS STACK (MindMarket .c-numbers-stack in Off-White, Black & Crimson Red)
         ========================================================================= -->
    <section
      id="metrics-stack"
      class="relative bg-[#F7F7FA] text-[#0A0A0E] py-20 sm:py-32 px-4 sm:px-8 lg:px-14 border-t border-zinc-200"
    >
      <div class="container mx-auto max-w-7xl">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          
          <!-- Left Column: Sticky Title with Continuous Animated Wavy Underline -->
          <div class="lg:col-span-6 lg:sticky lg:top-28 space-y-6">

            <h2 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0A0A0E] tracking-tight leading-[1.08]">
              <template v-if="isFr">
                Quelques chiffres derrière l'<strong class="mm-wave-word font-black text-[#E7000B]">impact</strong> que nous livrons.
              </template>
              <template v-else-if="isEn">
                A few numbers behind the <strong class="mm-wave-word font-black text-[#E7000B]">impact</strong> we deliver.
              </template>
              <template v-else>
                Algunas cifras detrás del <strong class="mm-wave-word font-black text-[#E7000B]">impact</strong> que entregamos.
              </template>
            </h2>

            <p class="text-base sm:text-xl text-zinc-600 font-medium leading-relaxed max-w-lg pt-2">
              {{ isFr
                ? 'Ces chiffres dépassent le simple bilan technique. Ils traduisent des milliers d\'heures opérationnelles économisées, des requêtes SQL optimisées à la milliseconde et un ROI mesurable pour nos clients en France, en Europe et aux Amériques.'
                : isEn
                ? 'These numbers are more than milestones. They represent operational hours saved for law firms and enterprises, optimized database queries, and the real-world ROI our software creates for you.'
                : 'Estas cifras son más que hitos técnicos. Representan miles de horas operativas ahorradas a firmas legales y empresas, bases de datos optimizadas al milisegundo y retorno de inversión real.'
              }}
            </p>

            <!-- Mini Trust Proof (Red, White & Black) -->
            <div class="pt-4 flex items-center gap-4">
              <div class="flex -space-x-2">
                <span class="w-10 h-10 rounded-full bg-[#E7000B] text-white font-black text-xs flex items-center justify-center border-2 border-[#F7F7FA]">SH</span>
                <span class="w-10 h-10 rounded-full bg-[#0A0A0E] text-white font-black text-xs flex items-center justify-center border-2 border-[#F7F7FA]">MG</span>
                <span class="w-10 h-10 rounded-full bg-zinc-800 text-white font-black text-xs flex items-center justify-center border-2 border-[#F7F7FA]">AF</span>
              </div>
              <div class="text-xs sm:text-sm font-bold text-[#0A0A0E]">
                {{ isFr ? 'Approuvé par Sin Huellas, Moments Gallery & +45 partenaires' : isEn ? 'Trusted by Sin Huellas, Moments Gallery & 45+ partners' : 'Respaldado por Sin Huellas, Moments Gallery y +45 aliados' }}
              </div>
            </div>

            <div class="pt-2">
              <a href="#contact" class="mm-btn">
                <span class="mm-btn-icon -hover">
                  <i class="bi bi-arrow-up-right text-sm"></i>
                </span>
                <span class="mm-btn-label">
                  {{ isFr ? 'Demander un Audit d\'Architecture Gratuit' : isEn ? 'Request Free Architecture Audit' : 'Solicitar Diagnóstico Gratuito' }}
                </span>
                <span class="mm-btn-icon -default">
                  <i class="bi bi-arrow-up-right text-sm"></i>
                </span>
              </a>
            </div>
          </div>

          <!-- Right Column: Vertical Stacking Cards (Zero-Lag Native Sticky Stack in Red, White & Black) -->
          <div class="lg:col-span-6 flex flex-col gap-10 sm:gap-14 pb-8">
            <div
              v-for="(stat, sIdx) in numberCards"
              :key="sIdx"
              ref="statCardRefs"
              class="mm-stat-sticky sticky"
              :style="{ top: `calc(6.5rem + ${sIdx * 1.5}rem)`, zIndex: sIdx + 1 }"
            >
              <div
                class="mm-stat-card rounded-[36px] sm:rounded-[44px] min-h-[340px] sm:min-h-[410px] p-8 sm:p-12 border-0 shadow-[0_25px_60px_rgba(0,0,0,0.08)] flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
                :style="{ backgroundColor: stat.bg, color: stat.textColor }"
              >
                <!-- Top Right Circular Icon Badge -->
                <div class="flex items-center justify-between">
                  <span class="text-xs uppercase tracking-widest font-extrabold opacity-80">
                    {{ stat.tag }}
                  </span>
                  <div
                    class="w-14 h-14 rounded-full flex items-center justify-center text-xl shadow-md border-0"
                    :style="{ backgroundColor: stat.iconBg, color: stat.iconColor }"
                  >
                    <i :class="stat.icon"></i>
                  </div>
                </div>

                <!-- Monumental Stat Number -->
                <div class="my-auto py-4">
                  <div
                    class="text-6xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight leading-none"
                    :style="{ color: stat.numberColor || stat.textColor }"
                  >
                    {{ stat.number }}
                  </div>
                </div>

                <!-- Stat Description -->
                <p class="text-base sm:text-xl font-medium leading-relaxed opacity-90">
                  {{ stat.description }}
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- =========================================================================
         3. DELUXE CALLOUT BANNER + 3-STEP FAST-TRACK BUYING PROCESS (Red, White & Black)
         ========================================================================= -->
    <section class="relative bg-[#07070a] px-3 sm:px-6 pt-4 pb-12">
      <div class="relative rounded-[36px] sm:rounded-[52px] bg-gradient-to-br from-[#B50009] via-[#6B0005] to-[#1E0002] text-white py-20 sm:py-28 px-6 sm:px-12 overflow-hidden border border-white/15 shadow-[0_30px_90px_rgba(181,0,9,0.3)]">
        <!-- Ambient Depth Highlights (Silky Sheen on Top + Subtle Shadow in Corner) -->
        <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.1),_transparent_65%)] pointer-events-none"></div>
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(0,0,0,0.5),_transparent_75%)] pointer-events-none"></div>

        <!-- Decorative Rings -->
        <div class="absolute -top-32 -left-32 w-96 h-96 rounded-full border-[36px] border-white/10 pointer-events-none"></div>
        <div class="absolute -bottom-40 -right-24 w-[450px] h-[450px] rounded-full border-[44px] border-black/25 pointer-events-none"></div>

        <div class="container mx-auto max-w-5xl relative z-10 text-center space-y-8">
          <h2 class="text-5xl sm:text-7xl lg:text-[5.5rem] font-extrabold text-white tracking-tight leading-[1.02]">
            {{ isFr ? 'Prêts quand' : isEn ? 'Ready when' : '¡Listos cuando' }}<br />
            <span class="text-[#0A0A0E] bg-white px-5 py-1 rounded-3xl inline-block mt-2 shadow-lg">{{ isFr ? 'vous l\'êtes !' : isEn ? 'you are!' : 'tú lo estés!' }}</span>
          </h2>

          <p class="text-lg sm:text-2xl text-white/95 font-medium max-w-3xl mx-auto leading-relaxed text-balance">
            {{ isFr
              ? 'Que vous ayez besoin d\'un logiciel sur mesure, d\'optimisation de bases de données haute charge, d\'agents IA 24/7 ou d\'une escouade dédiée pour la France et l\'UE, nous passons de l\'idée à la production en un temps record.'
              : isEn
              ? 'Whether you need custom software, high-concurrency database optimization, 24/7 WhatsApp AI, or corporate technical training, we take you from idea to production in record time.'
              : 'Ya sea que necesites desarrollo de software a la medida, arquitectura de bases de datos, agentes de IA en WhatsApp o formación técnica especializada, llevamos tu proyecto a producción en tiempo récord.'
            }}
          </p>

          <!-- 3-Step Fast-Track Buying Roadmap (Black & White Cards on Crimson Red) -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-left max-w-4xl mx-auto pt-2">
            <div class="p-6 rounded-2xl bg-[#0A0A0E] border-0 shadow-2xl">
              <div class="text-xs font-black text-[#E7000B] uppercase tracking-wider">
                {{ isFr ? 'ÉTAPE 01 • AUJOURD\'HUI (GRATUIT)' : isEn ? 'STEP 01 • TODAY (FREE)' : 'PASO 01 • HOY (GRATIS)' }}
              </div>
              <div class="text-lg font-extrabold text-white mt-1">
                {{ isFr ? 'Diagnostic Technique en 15 Min' : isEn ? '15-Min Technical Diagnosis' : 'Diagnóstico Técnico en 15 Min' }}
              </div>
              <p class="text-xs sm:text-sm text-zinc-300 mt-1.5 leading-relaxed">
                {{ isFr
                  ? 'Échangez directement avec un Architecte Senior & Lead BDD. Nous cadrons périmètre, délais et budget exact.'
                  : isEn
                  ? 'Talk directly with a Senior Architect & DB Lead. We map your scope, ROI, and exact investment.'
                  : 'Hablas directo con un Arquitecto Senior y Especialista en BD. Definimos alcance, tiempos y presupuesto exacto.'
                }}
              </p>
            </div>

            <div class="p-6 rounded-2xl bg-white text-[#0A0A0E] border-0 shadow-2xl">
              <div class="text-xs font-black text-[#E7000B] uppercase tracking-wider">
                {{ isFr ? 'ÉTAPE 02 • EN 7 JOURS' : isEn ? 'STEP 02 • IN 7 DAYS' : 'PASO 02 • EN 7 DÍAS' }}
              </div>
              <div class="text-lg font-extrabold text-[#0A0A0E] mt-1">
                {{ isFr ? 'Prototype Interactif & Modèle BDD' : isEn ? 'Interactive Prototype & DB Model' : 'Prototipo Interactivo y Modelo BD' }}
              </div>
              <p class="text-xs sm:text-sm text-zinc-600 mt-1.5 leading-relaxed">
                {{ isFr
                  ? 'Vous testez les écrans réels et validez l\'architecture de base de données avant le développement complet.'
                  : isEn
                  ? 'You test the real screens and database architecture before full-scale development even begins.'
                  : 'Pruebas las pantallas reales y validamos el modelo de base de datos antes de programar a gran escala.'
                }}
              </p>
            </div>

            <div class="p-6 rounded-2xl bg-[#0A0A0E] border-0 shadow-2xl">
              <div class="text-xs font-black text-[#E7000B] uppercase tracking-wider">
                {{ isFr ? 'ÉTAPE 03 • CLÉ EN MAIN' : isEn ? 'STEP 03 • TURN-KEY DELIVERY' : 'PASO 03 • ENTREGA LLAVE EN MANO' }}
              </div>
              <div class="text-lg font-extrabold text-white mt-1">
                {{ isFr ? '100% Propriété IP + Garantie' : isEn ? '100% IP + Milestone Guarantee' : 'Código 100% Tuyo + Garantía' }}
              </div>
              <p class="text-xs sm:text-sm text-zinc-300 mt-1.5 leading-relaxed">
                {{ isFr
                  ? 'Livraisons hebdomadaires vérifiables, déploiement cloud UE conforme RGPD, formation et cession totale du code.'
                  : isEn
                  ? 'Weekly sprint deliveries, cloud deployment, team training, and 100% source code ownership.'
                  : 'Entregas semanales verificables, despliegue en la nube, capacitación a tu equipo y propiedad intelectual total.'
                }}
              </p>
            </div>
          </div>

          <div class="pt-4 flex flex-wrap items-center justify-center gap-4">
            <a href="#contact" class="mm-btn -white">
              <span class="mm-btn-icon -hover">
                <i class="bi bi-arrow-up-right text-sm"></i>
              </span>
              <span class="mm-btn-label">
                {{ isFr ? 'Obtenir mon Devis Sur Mesure' : isEn ? 'Get My Custom Quote Now' : 'Cotizar Mi Proyecto Ahora' }}
              </span>
              <span class="mm-btn-icon -default">
                <i class="bi bi-arrow-up-right text-sm"></i>
              </span>
            </a>

            <a
              :href="isFr
                ? 'https://wa.me/573138066800?text=Bonjour%20CODEVS%20!%20Je%20souhaite%20planifier%20mon%20diagnostic%20technique%20gratuit%20de%2015%20minutes.'
                : isEn
                ? 'https://wa.me/573138066800?text=Hello%20CODEVS!%20I%20would%20like%20to%20schedule%20my%20free%2015-minute%20technical%20diagnosis.'
                : 'https://wa.me/573138066800?text=Hola%20CODEVS,%20quiero%20agendar%20mi%20diagn%C3%B3stico%20t%C3%A9cnico%20gratuito%20de%2015%20minutos.'"
              target="_blank"
              rel="noopener noreferrer"
              class="mm-btn -dark"
            >
              <span class="mm-btn-icon -hover">
                <i class="bi bi-whatsapp text-sm"></i>
              </span>
              <span class="mm-btn-label">
                {{ isFr ? 'Échanger sur WhatsApp (< 5 min)' : isEn ? 'Chat on WhatsApp (< 5 min)' : 'Cotizar por WhatsApp (< 5 min)' }}
              </span>
              <span class="mm-btn-icon -default">
                <i class="bi bi-whatsapp text-sm"></i>
              </span>
            </a>
          </div>

          <!-- 3 Bottom Pillars (Red, White & Black) -->
          <div class="pt-10 mt-8 border-t border-white/25 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm sm:text-base font-bold text-white">
            <div class="flex items-center justify-center gap-2">
              <i class="bi bi-check-circle-fill text-white"></i>
              <span>{{ isFr ? 'Architectes Seniors & Experts BDD' : isEn ? 'Senior Engineers & DB Architects' : 'Ingenieros Senior y Arquitectos de BD' }}</span>
            </div>
            <div class="flex items-center justify-center gap-2">
              <i class="bi bi-check-circle-fill text-white"></i>
              <span>{{ isFr ? 'Paiements sécurisés par jalons' : isEn ? 'Milestone-based payments' : 'Pagos seguros por avances entregados' }}</span>
            </div>
            <div class="flex items-center justify-center gap-2">
              <i class="bi bi-check-circle-fill text-white"></i>
              <span>{{ isFr ? '100% code propriétaire & RGPD' : isEn ? '100% proprietary IP ownership' : '100% código propietario sin plantillas' }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, resolveComponent } from 'vue';
import { useRoute } from 'vue-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RocketScroll from '~/components/ui/RocketScroll.vue';

const NuxtLinkComponent = resolveComponent('NuxtLink');
const route = useRoute();
const isEn = computed(() => route.path.startsWith('/en'));
const isFr = computed(() => route.path.startsWith('/fr'));

const rootRef = ref(null);
const timelineSectionRef = ref(null);
const threadCanvasRef = ref(null);
const mainPathRef = ref(null);
const tileRefs = ref([]);
const statCardRefs = ref([]);

let ctx = null;
let handleResize = null;

// 4 Story Tiles along "The Thread" (Strict Red #E7000B & Carbon Black #0A0A0E Alternating Palette)
const timelineTiles = computed(() => {
  if (isFr.value) {
    return [
      {
        badge: '01 • Logiciel & Bases de Données Unifiés',
        title: 'Fini le chaos technique.',
        description: 'Bases de données lentes, tableurs manuels, prospects WhatsApp sans réponse et outils cloisonnés vous coûtent des ventes chaque jour. Chez CODEVS, nous unifions toute votre architecture logicielle : zéro friction, zéro template — uniquement de l\'ingénierie full-stack conçue pour performer.',
        chips: ['Spring Boot', 'Nuxt 3 / Vue', 'PostgreSQL & SQL', 'AWS & Docker UE'],
        accentColor: '#E7000B',
        badgeTextColor: '#ffffff',
        btnVariant: '',
        ctaLabel: 'Chiffrer Mon Logiciel',
        ctaLink: '#contact',
        isInternal: false
      },
      {
        badge: '02 • Architectes Logiciels Seniors',
        title: 'Conçu par des architectes logiciels & experts BDD.',
        description: 'Notre équipe réunit des architectes logiciels seniors maîtrisant les algorithmes, le cloud et les bases de données relationnelles/NoSQL. Qu\'il s\'agisse de bâtir un ERP métier, d\'optimiser des requêtes PostgreSQL critiques ou d\'accompagner vos équipes en France et en Europe, vous obtenez rigueur et vélocité.',
        chips: ['Architectes Seniors', 'Modélisation BDD', 'Optimisation SQL', 'Prototype en 7 Jours'],
        accentColor: '#0A0A0E',
        badgeTextColor: '#ffffff',
        btnVariant: '-dark',
        ctaLabel: 'Explorer Nos Solutions',
        ctaLink: '#services',
        isInternal: false
      },
      {
        badge: '03 • ROI Sectoriel Prouvé',
        title: 'Nous parlons le langage de votre métier.',
        description: 'De la LegalTech pour des cabinets comme Sin Huellas Nuevas Oportunidades (+70% de temps opérationnel économisé grâce à nos agents IA WhatsApp 24/7 et ERP/CRM juridique) aux marketplaces comme Moments Gallery. Nos ingénieurs transforment votre logique métier en avantage compétitif.',
        chips: ['Cabinet Sin Huellas', '+70% Temps Économisé', 'IA WhatsApp 24/7', 'ERP & CRM Métier'],
        accentColor: '#E7000B',
        badgeTextColor: '#ffffff',
        btnVariant: '',
        ctaLabel: 'Lire l\'Étude de Cas Sin Huellas',
        ctaLink: '/proyectos/sin-huellas',
        isInternal: true
      },
      {
        badge: '04 • Livraison Sécurisée UE & France',
        title: 'Échelle européenne, RGPD & 100% votre IP.',
        description: 'Que vous digitalisiez une PME en France ou déployiez un SaaS multi-tenant dans toute l\'Union Européenne, nous sécurisons votre investissement par contrat : conformité RGPD native, paiements par jalons, Core Web Vitals sub-seconde et cession totale de la propriété intellectuelle.',
        chips: ['Conformité RGPD', '100% Propriété IP', '99.9% Uptime Cloud UE', 'Garantie Contractuelle'],
        accentColor: '#0A0A0E',
        badgeTextColor: '#ffffff',
        btnVariant: '-dark',
        ctaLabel: 'Lancer Mon Projet',
        ctaLink: '#contact',
        isInternal: false
      }
    ];
  }
  if (isEn.value) {
    return [
      {
        badge: '01 • Unified Software & DB Architecture',
        title: 'No more technical chaos.',
        description: 'Slow databases, manual spreadsheets, unanswered WhatsApp leads, and disconnected tools cost you sales every day. At CODEVS, we unify your entire software and database architecture under one roof: zero friction, zero bloated templates—just high-converting full-stack engineering.',
        chips: ['Spring Boot', 'Nuxt 3 / Vue', 'PostgreSQL & SQL', 'AWS & Docker'],
        accentColor: '#E7000B',
        badgeTextColor: '#ffffff',
        btnVariant: '',
        ctaLabel: 'Quote Custom Software',
        ctaLink: '#contact',
        isInternal: false
      },
      {
        badge: '02 • Senior Engineers & Architects',
        title: 'Built by elite software architects & engineers.',
        description: 'Our team includes senior software architects and technical leaders with deep mastery in programming, algorithms, and relational/NoSQL databases. Whether we are building your enterprise ERP, optimizing slow SQL queries, or mentoring your tech squad, you get engineering rigor and commercial speed.',
        chips: ['Senior Software Architects', 'Database Modeling', 'Query Optimization', '7-Day Prototype'],
        accentColor: '#0A0A0E',
        badgeTextColor: '#ffffff',
        btnVariant: '-dark',
        ctaLabel: 'Explore All Solutions',
        ctaLink: '#services',
        isInternal: false
      },
      {
        badge: '03 • Proven Industry ROI',
        title: 'Speak your sector’s language.',
        description: 'From LegalTech for top law firms like Sin Huellas Nuevas Oportunidades (+70% operational time saved with 24/7 WhatsApp AI & Legal ERP/CRM), to event marketplaces like Moments Gallery. Our engineers master your business logic to multiply your revenue.',
        chips: ['Sin Huellas Law Firm', '+70% Time Saved', 'WhatsApp Cloud AI', 'Legal ERP/CRM'],
        accentColor: '#E7000B',
        badgeTextColor: '#ffffff',
        btnVariant: '',
        ctaLabel: 'Read Sin Huellas Case Study',
        ctaLink: '/proyectos/sin-huellas',
        isInternal: true
      },
      {
        badge: '04 • Risk-Free Delivery',
        title: 'Global scale & 100% IP ownership.',
        description: 'Whether you are automating operations in Colombia or scaling a multi-tenant SaaS across the US and Latin America, we guarantee results by contract: milestone-based payments, sub-second Core Web Vitals, and 100% intellectual property assignment.',
        chips: ['100% US/LATAM IP', '99.9% Cloud Uptime', '#1 Google SEO', 'Contract Warranty'],
        accentColor: '#0A0A0E',
        badgeTextColor: '#ffffff',
        btnVariant: '-dark',
        ctaLabel: 'Start My Project Now',
        ctaLink: '#contact',
        isInternal: false
      }
    ];
  }

  return [
    {
      badge: '01 • Software & Bases de Datos Unificadas',
      title: 'Adiós al caos operativo.',
      description: 'Lidiar con sistemas lentos, hojas de cálculo manuales, cientos de chats sin responder en WhatsApp y bases de datos mal estructuradas te hace perder clientes todos los días. En CODEVS unificamos toda tu tecnología: sin plantillas genéricas, solo ingeniería hecha para vender y escalar.',
      chips: ['Spring Boot', 'Nuxt 3 / Vue', 'PostgreSQL & SQL', 'AWS & Docker'],
      accentColor: '#E7000B',
      badgeTextColor: '#ffffff',
      btnVariant: '',
      ctaLabel: 'Cotizar Mi Sistema Ahora',
      ctaLink: '#contact',
      isInternal: false
    },
    {
      badge: '02 • Ingenieros Senior y Arquitectos',
      title: 'Diseñado por arquitectos especialistas en software y BD.',
      description: 'Nuestro equipo está integrado por arquitectos de software senior y especialistas en desarrollo, estructuras de datos y bases de datos (SQL, PostgreSQL, MySQL, NoSQL). Diseñamos modelos de datos blindados, optimizamos consultas críticas y capacitamos equipos con rigor técnico y velocidad comercial.',
      chips: ['Arquitectos de Software', 'Diseño de Bases de Datos', 'Optimización SQL', 'Prototipo en 7 Días'],
      accentColor: '#0A0A0E',
      badgeTextColor: '#ffffff',
      btnVariant: '-dark',
      ctaLabel: 'Explorar Soluciones',
      ctaLink: '#services',
      isInternal: false
    },
    {
      badge: '03 • Retorno de Inversión Comprobado',
      title: 'Hablamos el idioma de tu sector.',
      description: 'Desde LegalTech para firmas de abogados como Sin Huellas Nuevas Oportunidades (+70% de tiempo operativo ahorrado con agentes de IA en WhatsApp y ERP/CRM jurídico), hasta marketplaces como Moments Gallery. No solo escribimos código: automatizamos tu empresa para que facture más.',
      chips: ['Firma Legal Sin Huellas', '+70% Tiempo Ahorrado', 'IA WhatsApp 24/7', 'ERP & CRM Jurídico'],
      accentColor: '#E7000B',
      badgeTextColor: '#ffffff',
      btnVariant: '',
      ctaLabel: 'Ver Caso de Éxito Sin Huellas',
      ctaLink: '/proyectos/sin-huellas',
      isInternal: true
    },
    {
      badge: '04 • Inversión Segura por Contrato',
      title: 'Escala global y 100% tu propiedad.',
      description: 'Ya sea que digitalices tu operación en Colombia o escales una plataforma SaaS en Estados Unidos y Latinoamérica, protegemos tu inversión por contrato: pagos por hitos entregados, propiedad intelectual 100% tuya y velocidad #1 en Google Core Web Vitals.',
      chips: ['100% Código Propietario', '99.9% Uptime Cloud', '#1 en Google SEO', 'Garantía por Contrato'],
      accentColor: '#0A0A0E',
      badgeTextColor: '#ffffff',
      btnVariant: '-dark',
      ctaLabel: 'Iniciar Mi Proyecto Hoy',
      ctaLink: '#contact',
      isInternal: false
    }
  ];
});

// 4 Stacking Stat Cards (Strict Red #E7000B, Pure White #FFFFFF & Carbon Black #0A0A0E)
const numberCards = computed(() => {
  if (isFr.value) {
    return [
      {
        tag: 'Efficacité Opérationnelle • LegalTech IA',
        number: '+70%',
        numberColor: '#E7000B',
        description: 'De temps opérationnel économisé au quotidien dans la gestion des dossiers et clients — prouvé en production chez le cabinet Sin Huellas.',
        bg: '#ffffff',
        textColor: '#0A0A0E',
        iconBg: '#E7000B',
        iconColor: '#ffffff',
        icon: 'bi bi-graph-up-arrow'
      },
      {
        tag: 'Omnicanalité Autonome • WhatsApp API',
        number: '25+ h',
        numberColor: '#ffffff',
        description: 'D\'heures hebdomadaires gagnées par juriste et équipe métier grâce à nos agents IA 24/7 de qualification, relance et routage CRM.',
        bg: '#0A0A0E',
        textColor: '#ffffff',
        iconBg: '#E7000B',
        iconColor: '#ffffff',
        icon: 'bi bi-robot'
      },
      {
        tag: 'Logiciel, BDD & IA • France, UE & Amériques',
        number: '45+',
        numberColor: '#ffffff',
        description: 'Plateformes web, bases de données haute concurrence, ERP d\'entreprise et startups développés par nos architectes logiciels seniors.',
        bg: '#E7000B',
        textColor: '#ffffff',
        iconBg: '#0A0A0E',
        iconColor: '#ffffff',
        icon: 'bi bi-rocket-takeoff-fill'
      },
      {
        tag: 'Performance, RGPD & Propriété Intellectuelle',
        number: '100%',
        numberColor: '#E7000B',
        description: 'Propriété intellectuelle intégrale et architecture sur mesure conforme RGPD, conçue pour charger en moins d\'une seconde.',
        bg: '#ffffff',
        textColor: '#0A0A0E',
        iconBg: '#0A0A0E',
        iconColor: '#ffffff',
        icon: 'bi bi-lightning-charge-fill'
      }
    ];
  }
  if (isEn.value) {
    return [
      {
        tag: 'Operational Efficiency • LegalTech AI',
        number: '+70%',
        numberColor: '#E7000B',
        description: 'Operational time saved in daily case & client management—proven in production at Sin Huellas Nuevas Oportunidades law firm.',
        bg: '#ffffff',
        textColor: '#0A0A0E',
        iconBg: '#E7000B',
        iconColor: '#ffffff',
        icon: 'bi bi-graph-up-arrow'
      },
      {
        tag: 'Autonomous Omnichannel • WhatsApp API',
        number: '25+ hrs',
        numberColor: '#ffffff',
        description: 'Weekly hours saved per lawyer and operations squad through 24/7 AI intake agents, automated follow-ups, and smart CRM routing.',
        bg: '#0A0A0E',
        textColor: '#ffffff',
        iconBg: '#E7000B',
        iconColor: '#ffffff',
        icon: 'bi bi-robot'
      },
      {
        tag: 'Software, Databases & AI • US & LATAM',
        number: '45+',
        numberColor: '#ffffff',
        description: 'Custom web platforms, high-concurrency databases, enterprise ERPs, and startups engineered by senior devs and software architects.',
        bg: '#E7000B',
        textColor: '#ffffff',
        iconBg: '#0A0A0E',
        iconColor: '#ffffff',
        icon: 'bi bi-rocket-takeoff-fill'
      },
      {
        tag: 'Performance & Intellectual Property',
        number: '100%',
        numberColor: '#E7000B',
        description: 'Full IP ownership and custom architecture engineered for sub-second load speeds and #1 Google Core Web Vitals.',
        bg: '#ffffff',
        textColor: '#0A0A0E',
        iconBg: '#0A0A0E',
        iconColor: '#ffffff',
        icon: 'bi bi-lightning-charge-fill'
      }
    ];
  }

  return [
    {
      tag: 'Eficiencia Operativa • Caso Sin Huellas',
      number: '+70%',
      numberColor: '#E7000B',
      description: 'Reducción en tiempos de gestión operativa diaria comprobada en producción con nuestro ecosistema ERP/CRM e IA para Sin Huellas Nuevas Oportunidades.',
      bg: '#ffffff',
      textColor: '#0A0A0E',
      iconBg: '#E7000B',
      iconColor: '#ffffff',
      icon: 'bi bi-graph-up-arrow'
    },
    {
      tag: 'Omnicanalidad Autónoma • WhatsApp Cloud',
      number: '25+ hrs',
      numberColor: '#ffffff',
      description: 'Horas semanales ahorradas por abogado y equipo operativo mediante agentes de IA que califican casos y agendan citas 24/7.',
      bg: '#0A0A0E',
      textColor: '#ffffff',
      iconBg: '#E7000B',
      iconColor: '#ffffff',
      icon: 'bi bi-robot'
    },
    {
      tag: 'Software, Bases de Datos & IA • Colombia & USA',
      number: '45+',
      numberColor: '#ffffff',
      description: 'Plataformas web, bases de datos de alta concurrencia, sistemas ERP/CRM y startups diseñadas por ingenieros senior y arquitectos de software.',
      bg: '#E7000B',
      textColor: '#ffffff',
      iconBg: '#0A0A0E',
      iconColor: '#ffffff',
      icon: 'bi bi-rocket-takeoff-fill'
    },
    {
      tag: 'Rendimiento & Propiedad Intelectual',
      number: '100%',
      numberColor: '#E7000B',
      description: 'Código propietario hecho a la medida sin plantillas genéricas, optimizado para cargar en menos de 1 segundo y liderar Google.',
      bg: '#ffffff',
      textColor: '#0A0A0E',
      iconBg: '#0A0A0E',
      iconColor: '#ffffff',
      icon: 'bi bi-lightning-charge-fill'
    }
  ];
});

onMounted(() => {
  if (!import.meta.client) return;
  gsap.registerPlugin(ScrollTrigger);

  ctx = gsap.context(() => {
    // 1. Single-Path GPU-Accelerated SVG Thread Animation
    if (mainPathRef.value) {
      try {
        const length = mainPathRef.value.getTotalLength();
        gsap.set(mainPathRef.value, {
          strokeDasharray: length,
          strokeDashoffset: length
        });

        gsap.to(mainPathRef.value, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: threadCanvasRef.value,
            start: 'top 80%',
            end: 'bottom 85%',
            scrub: true
          }
        });
      } catch (e) {
        // Fallback if SVG length calculation is skipped
      }
    }

    // 2. Fast Spring Bounce Reveal for each Story Tile (.mm-tile)
    const tiles = rootRef.value?.querySelectorAll('.mm-tile') || [];
    tiles.forEach((tile) => {
      gsap.fromTo(
        tile,
        {
          scale: 0.92,
          y: 32,
          opacity: 0
        },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: 'back.out(1.25)',
          scrollTrigger: {
            trigger: tile,
            start: 'top 88%',
            once: true
          }
        }
      );
    });

    // 3. Lightweight Parallax Stickers (Desktop only)
    if (window.innerWidth >= 768) {
      const stickers = rootRef.value?.querySelectorAll('[data-mm-parallax]') || [];
      stickers.forEach((sticker) => {
        const speed = parseFloat(sticker.getAttribute('data-mm-parallax') || '35');
        gsap.to(sticker, {
          y: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: threadCanvasRef.value,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        });
      });
    }
    // 4. Reactive Window Resize Handler
    handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize, { passive: true });
  }, rootRef.value);
});

onBeforeUnmount(() => {
  if (ctx) ctx.revert();
  if (handleResize) window.removeEventListener('resize', handleResize);
});
</script>

<style scoped>
/* High-performance hardware acceleration */
.mm-ribbon-active {
  transform: translateZ(0);
}
</style>
