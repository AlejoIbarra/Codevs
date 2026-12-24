<template>
  <div class="selection:bg-red-600 selection:text-white">

    <!-- 1. Hero Section (Unified Resend + CODEVS Design) -->
    <section id="hero" class="relative min-h-[88vh] flex flex-col justify-center overflow-hidden bg-black text-white pt-12 pb-16 sm:pt-16 sm:pb-20 px-4 sm:px-6 lg:px-8">

      <!-- Subtle Human Background Photo Integrated into Pure Black -->
      <div class="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
        <img
          src="/img/working-3.jpg"
          alt="Direct human collaboration with CODEVS engineers"
          decoding="async"
          class="w-full h-full object-cover object-center opacity-[0.12] filter grayscale contrast-125"
        />
        <div class="absolute inset-0 bg-gradient-to-b from-black/75 via-black/70 to-black"></div>
      </div>

      <div class="container mx-auto max-w-7xl relative z-10 w-full">

        <!-- Clean Open Grid (Resend Style) -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          <!-- Primary Content Column (Left - 7 cols) -->
          <div class="lg:col-span-7 space-y-6">

            <!-- Minimalist Badge -->
            <div class="resend-badge">
              <span class="w-1.5 h-1.5 rounded-full bg-[#E7000B] animate-pulse"></span>
              <span>CODEVS // Nearshore Software &amp; Cloud Databases</span>
            </div>

            <!-- Monumental Headline -->
            <h1 class="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-extrabold text-white tracking-tight leading-[1.06]">
              Nearshore Software <br />
              <span class="text-[#E7000B]">&amp; Database Engineering</span>
              <span class="block text-xl sm:text-2xl lg:text-3xl font-normal text-zinc-400 tracking-tight mt-3">
                Custom Platforms, AI Agents &amp; High-Concurrency Databases
              </span>
            </h1>

            <!-- Kinetic Rotating Title -->
            <div class="py-1">
              <div class="text-lg sm:text-2xl font-bold tracking-tight leading-snug">
                <span class="block text-zinc-200">We build custom technology that scales</span>
                <span class="relative block text-[#E7000B] overflow-hidden h-[1.35em] text-left mt-0.5">
                  <Transition name="huge-slide" mode="out-in">
                    <span
                      :key="currentRotatingWord"
                      class="inline-block font-extrabold underline decoration-[#E7000B]/40 decoration-2 underline-offset-8"
                    >
                      {{ currentRotatingWord }}
                    </span>
                  </Transition>
                </span>
              </div>
            </div>

            <!-- Value Narrative -->
            <p class="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed max-w-xl">
              We are <strong class="text-zinc-100 font-semibold">CODEVS</strong>: the elite partner in custom software development, relational/NoSQL database architecture, and 24/7 AI automation. Engineered by <strong class="text-zinc-100 font-semibold">senior software architects and cloud database specialists</strong> with enterprise-grade engineering standards.
            </p>

            <!-- Unified Resend Action Buttons -->
            <div class="flex flex-wrap items-center gap-3 pt-1">
              <a href="#contact" class="resend-btn-brand group">
                <span>Quote My Software</span>
                <i class="bi bi-arrow-right text-xs group-hover:translate-x-0.5 transition-transform"></i>
              </a>

              <a
                href="https://wa.me/573138066800?text=Hello%20CODEVS!%20I%20want%20to%20quote%20a%20custom%20software%20/%20database%20project%20with%20your%20senior%20engineering%20team."
                target="_blank"
                rel="noopener noreferrer"
                class="resend-btn-primary group"
              >
                <i class="bi bi-whatsapp text-sm text-[#E7000B]"></i>
                <span>Talk to an Engineer</span>
              </a>

              <a href="#clients" class="resend-btn-ghost">
                <span>Case Studies</span>
              </a>
            </div>

          </div>

          <!-- Lateral Column: Resend-Style Trust Frame (Right - 5 cols) -->
          <div class="lg:col-span-5">
            <div class="resend-card p-3 shadow-2xl group">
              <div class="resend-hairline-top"></div>

              <div class="flex items-center justify-between px-2 pb-2.5">
                <div class="flex items-center gap-1.5">
                  <span class="w-2 h-2 rounded-full bg-[#E7000B]"></span>
                  <span class="w-2 h-2 rounded-full bg-zinc-700"></span>
                  <span class="w-2 h-2 rounded-full bg-zinc-800"></span>
                  <span class="text-[11px] text-zinc-500 ml-1.5">engineering.team // sla &lt;24h</span>
                </div>
                <span class="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">100% IP</span>
              </div>

              <div class="relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-xl overflow-hidden bg-zinc-950 border border-white/[0.06]">
                <img
                  src="/img/hero-trust.jpg"
                  alt="CODEVS senior software engineering team and database architects"
                  fetchpriority="high"
                  loading="eager"
                  decoding="async"
                  class="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div class="flex items-center justify-between px-2 pt-3 pb-1 text-xs text-zinc-400">
                <span class="flex items-center gap-1.5 text-zinc-200 font-medium">
                  <i class="bi bi-check-circle-fill text-[#E7000B]"></i>
                  +45 Systems Deployed
                </span>
                <span class="text-zinc-400 font-medium">5.0 ★ Senior Squad</span>
              </div>
            </div>
          </div>

        </div>

        <!-- Integrated Technology Logos Row (Resend Customer Logos Style) -->
        <div class="relative z-10 mt-16 pt-10 border-t border-white/[0.08] flex flex-col items-center">
          <span class="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 mb-6 text-center">
            Expertise in Autonomous AI Agents, Languages, Frameworks &amp; Enterprise Database Engines
          </span>

          <div class="w-full overflow-hidden relative">
            <div class="flex flex-wrap items-center justify-center gap-8 sm:gap-12 lg:gap-16">
              <div v-for="(tech, idx) in techLogos" :key="idx"
                class="flex items-center justify-center opacity-50 hover:opacity-100 transition-opacity duration-200">
                <img :src="tech.icon" :alt="tech.name" width="110" height="36" loading="eager" decoding="async"
                  class="h-7 sm:h-8 w-auto object-contain brightness-0 invert" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- 1.2 MindMarket Experience: The Thread SVG Timeline, 4 Bounce Story Tiles, Sticky Numbers Stack & Deluxe Callout -->
    <MindMarketTimelineSection />

    <!-- 1.5 Clients & Enterprise Case Studies (Sin Huellas Nuevas Oportunidades Priority #1) -->
    <section
      id="clients"
      class="relative bg-black text-white py-24 sm:py-28 overflow-hidden border-t border-white/[0.08]"
    >
      <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">

        <!-- Section Header -->
        <div class="max-w-3xl mb-16 sm:mb-20">
          <h2 class="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.05]">
            Our Clients &amp; <br />
            <span class="text-[#E7000B]">
              Engineering Case Studies.
            </span>
          </h2>

          <p class="text-zinc-400 text-base sm:text-lg mt-5 leading-relaxed text-justify">
            We partner with law firms, scale-ups, and international businesses to eliminate operational drag through clean software architecture, high-concurrency databases, and autonomous AI agents.
          </p>
        </div>

        <!-- Featured Case Study: Sin Huellas Nuevas Oportunidades -->
        <div
          class="relative rounded-[32px] sm:rounded-[40px] bg-[#0e0e13] border border-white/15 p-6 sm:p-10 lg:p-12 mb-16 overflow-hidden hover:border-red-500/40 transition-colors duration-300 shadow-2xl"
        >
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            <!-- Left Column: Story & Metrics -->
            <div class="lg:col-span-7 space-y-6">
              
              <!-- Category & Metric Summary -->
              <div class="text-xs font-bold tracking-wider uppercase text-red-500">
                Featured Case Study • LegalTech AI Firm • +70% Operational Time Saved
              </div>

              <!-- Official Client Logo -->
              <div class="pt-1">
                <a href="https://www.sinhuellas.co/" target="_blank" rel="noopener noreferrer" class="group/brand inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-white/95 hover:bg-white border border-white/30 shadow-lg transition-transform hover:scale-105" title="Visit official site">
                  <img src="/assets/img/clients/sin-huellas-logo.png" alt="Sin Huellas Nuevas Oportunidades Logo" loading="lazy" decoding="async" class="h-7 w-auto object-contain" />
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
                  Premier Law Firm: AI Omnichannel Suite + Custom Legal ERP/CRM
                </p>
              </div>

              <p class="text-zinc-300 text-sm sm:text-base leading-relaxed text-justify">
                At <strong class="text-white font-bold">CODEVS</strong>, we conducted an in-depth operational study of the internal legal workflows at <strong class="text-white font-semibold">Sin Huellas Nuevas Oportunidades</strong>, a top legal firm specializing in credit rehabilitation, insolvency regimes, and financial defense. Faced with hundreds of daily client inquiries and manual administrative bottlenecks, we built a custom LegalTech ecosystem: a 24/7 <strong class="text-white">AI Legal Assistant on WhatsApp Cloud API</strong>, an <strong class="text-white">intelligent Legal CRM</strong> with predictive case scoring (96%), and an <strong class="text-white">enterprise ERP</strong> that automates installment fee collection and court term alerts.
              </p>

              <!-- Metrics Grid -->
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div class="p-4 rounded-2xl bg-black/50 border border-white/10">
                  <div class="text-2xl sm:text-3xl font-black text-red-500">+70%</div>
                  <div class="text-xs font-bold text-zinc-300 uppercase tracking-wider mt-1">Time Saved</div>
                  <div class="text-[11px] text-zinc-400 mt-0.5">In daily case management</div>
                </div>
                <div class="p-4 rounded-2xl bg-black/50 border border-white/10">
                  <div class="text-2xl sm:text-3xl font-black text-white">25+ hrs</div>
                  <div class="text-xs font-bold text-zinc-300 uppercase tracking-wider mt-1">Weekly Savings</div>
                  <div class="text-[11px] text-zinc-400 mt-0.5">Per lawyer & legal squad</div>
                </div>
                <div class="p-4 rounded-2xl bg-black/50 border border-white/10 col-span-2 sm:col-span-1">
                  <div class="text-2xl sm:text-3xl font-black text-white">&lt; 3 sec</div>
                  <div class="text-xs font-bold text-zinc-300 uppercase tracking-wider mt-1">AI Response</div>
                  <div class="text-[11px] text-zinc-400 mt-0.5">24/7 WhatsApp Cloud AI</div>
                </div>
              </div>

              <!-- CTAs -->
              <div class="flex flex-wrap items-center gap-4 pt-2">
                <NuxtLink
                  to="/proyectos/sin-huellas"
                  class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 hover:bg-red-500 text-white font-bold text-sm shadow-lg shadow-red-600/30 hover:scale-105 transition-all duration-300"
                >
                  <span>Explore Full Case Study</span>
                  <i class="bi bi-arrow-right text-xs"></i>
                </NuxtLink>
                <a
                  href="#contact"
                  class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition-all duration-300"
                >
                  <span>Quote a Similar System</span>
                  <i class="bi bi-lightning-charge-fill text-red-400 text-xs"></i>
                </a>
              </div>

            </div>

            <!-- Right Column: Interactive Image Preview -->
            <div class="lg:col-span-5">
              <NuxtLink to="/proyectos/sin-huellas" class="group block relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/20 shadow-2xl bg-zinc-900">
                <img
                  src="/assets/img/projects/sin-huellas.jpg"
                  alt="Sin Huellas ERP CRM Omnichannel AI - CODEVS"
                  loading="lazy"
                  decoding="async"
                  class="w-full h-72 sm:h-96 object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                  <div class="flex items-center justify-between w-full">
                    <div>
                      <span class="text-xs uppercase tracking-wider text-red-400 font-bold block">Enterprise SaaS Architecture</span>
                      <span class="text-white font-bold text-lg">Legal ERP & AI Omnichannel</span>
                    </div>
                    <div class="w-10 h-10 rounded-full bg-black/70 border border-white/30 flex items-center justify-center text-white group-hover:bg-red-600 transition-colors">
                      <i class="bi bi-arrow-up-right text-sm"></i>
                    </div>
                  </div>
                </div>
              </NuxtLink>
            </div>

          </div>

        </div>

        <!-- Marquee Ribbon: Verified US Nearshore Trust & Metrics (frontend-identidad & ui-ux-pro-max) -->
        <div class="relative w-full overflow-hidden py-5 mb-16 border-y border-white/10 bg-white/[0.02]">
          <div class="marquee-track flex items-center gap-12 whitespace-nowrap will-change-transform">
            <div v-for="loop in 2" :key="loop" class="flex items-center gap-12 shrink-0 text-sm font-semibold text-zinc-300">
              <span class="text-white font-bold">Sin Huellas Law Firm</span>
              <span class="text-red-500">•</span>
              <span class="text-zinc-400">+70% Operational Time Saved</span>
              <span class="text-red-500">•</span>
              <span class="text-white font-bold">Moments Gallery</span>
              <span class="text-red-500">•</span>
              <span class="text-zinc-400">24/7 WhatsApp Cloud AI</span>
              <span class="text-red-500">•</span>
              <span class="text-white font-bold">Alacranes AFC</span>
              <span class="text-red-500">•</span>
              <span class="text-zinc-400">100% US IP Ownership</span>
              <span class="text-red-500">•</span>
              <span class="text-white font-bold">IPTV Max</span>
              <span class="text-red-500">•</span>
              <span class="text-zinc-400">EST / CST Time-Zone Alignment</span>
              <span class="text-red-500">•</span>
            </div>
          </div>
        </div>

        <!-- Other Strategic Projects Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          
          <NuxtLink
            to="/proyectos/moments-gallery"
            class="group rounded-3xl bg-white/[0.03] border border-white/10 p-6 sm:p-8 hover:border-red-500/40 hover:bg-white/[0.05] transition-all duration-300 flex flex-col justify-between"
          >
            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 text-zinc-300 border border-white/10">
                  Tech Startup
                </span>
                <i class="bi bi-arrow-up-right text-zinc-400 group-hover:text-red-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"></i>
              </div>
              <h4 class="text-2xl font-black text-white group-hover:text-red-400 transition-colors">
                Moments Gallery
              </h4>
              <p class="text-zinc-400 text-sm leading-relaxed text-justify">
                Conceived and engineered by CODEVS: high-concurrency photo marketplace with automated instant checkout, real-time watermarks, and Spring Boot + Nuxt architecture.
              </p>
            </div>
            <div class="pt-6 border-t border-white/10 mt-6 flex items-center justify-between">
              <span class="text-xs font-semibold text-zinc-400">Marketplace & Payments</span>
              <span class="text-xs font-bold text-white group-hover:text-red-400 transition-colors">View Details →</span>
            </div>
          </NuxtLink>

          <NuxtLink
            to="/proyectos/alacranes-afc"
            class="group rounded-3xl bg-white/[0.03] border border-white/10 p-6 sm:p-8 hover:border-red-500/40 hover:bg-white/[0.05] transition-all duration-300 flex flex-col justify-between"
          >
            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 text-zinc-300 border border-white/10">
                  Sports Franchise
                </span>
                <i class="bi bi-arrow-up-right text-zinc-400 group-hover:text-red-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"></i>
              </div>
              <h4 class="text-2xl font-black text-white group-hover:text-red-400 transition-colors">
                Alacranes AFC
              </h4>
              <p class="text-zinc-400 text-sm leading-relaxed text-justify">
                High-performance sports club platform with Bento Grid visual showcase, official merchandising digital shop, and search ranking #1.
              </p>
            </div>
            <div class="pt-6 border-t border-white/10 mt-6 flex items-center justify-between">
              <span class="text-xs font-semibold text-zinc-400">Web Platform & Branding</span>
              <span class="text-xs font-bold text-white group-hover:text-red-400 transition-colors">View Details →</span>
            </div>
          </NuxtLink>

          <NuxtLink
            to="/proyectos/iptv-max-ui"
            class="group rounded-3xl bg-white/[0.03] border border-white/10 p-6 sm:p-8 hover:border-red-500/40 hover:bg-white/[0.05] transition-all duration-300 flex flex-col justify-between"
          >
            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 text-zinc-300 border border-white/10">
                  Streaming UI/UX
                </span>
                <i class="bi bi-arrow-up-right text-zinc-400 group-hover:text-red-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"></i>
              </div>
              <h4 class="text-2xl font-black text-white group-hover:text-red-400 transition-colors">
                IPTV Max
              </h4>
              <p class="text-zinc-400 text-sm leading-relaxed text-justify">
                Interactive streaming software and UI designed for Smart TVs and touchscreens with 60 FPS fluidity and low-latency micro-interactions.
              </p>
            </div>
            <div class="pt-6 border-t border-white/10 mt-6 flex items-center justify-between">
              <span class="text-xs font-semibold text-zinc-400">UI/UX Design & Media</span>
              <span class="text-xs font-bold text-white group-hover:text-red-400 transition-colors">View Details →</span>
            </div>
          </NuxtLink>

        </div>

      </div>
    </section>

    <!-- 4. Solutions Section (Clean Light Contrast Bento Grid) -->
    <section id="services" class="relative bg-[#FAFAFA] text-zinc-950 py-24 lg:py-28 border-t border-zinc-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <!-- Section Header -->
        <div class="max-w-3xl mb-12 lg:mb-14">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-zinc-200 text-xs font-semibold text-zinc-700 mb-4">
            <span class="w-1.5 h-1.5 rounded-full bg-[#E7000B]"></span>
            <span>Engineering Capabilities</span>
          </div>
          <h2 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-zinc-950 tracking-tight leading-[1.06]">
            Custom <span class="text-[#E7000B]">Solutions.</span>
          </h2>
          <p class="text-zinc-600 text-base sm:text-lg mt-4 font-normal leading-relaxed">
            Custom software development, high-concurrency database architectures, and AI automations. Engineered by <strong class="text-zinc-950 font-semibold">senior software architects and cloud database specialists</strong> to multiply your ROI.
          </p>
        </div>

        <!-- Clean 2-Column Bento Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5 relative pb-6">
          <article
            v-for="(item, index) in solutions"
            :key="index"
            class="bg-white border border-zinc-200 hover:border-zinc-400 rounded-2xl group p-7 sm:p-8 flex flex-col justify-between shadow-sm transition-colors duration-200"
          >
            <div>
              <!-- Top Row -->
              <div class="flex items-center justify-between gap-4 mb-5">
                <div class="flex items-center gap-3">
                  <span class="text-2xl sm:text-3xl font-extrabold text-[#E7000B] tracking-tight">
                    {{ item.number }}
                  </span>
                  <span class="text-[11px] font-semibold uppercase tracking-wider text-zinc-600 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200">
                    {{ item.tag }}
                  </span>
                </div>
                <a
                  href="#contact"
                  class="w-9 h-9 rounded-lg bg-zinc-100 border border-zinc-200 hover:bg-[#E7000B] hover:border-[#E7000B] text-zinc-700 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Inquire about solution"
                >
                  <i class="bi bi-arrow-up-right text-xs"></i>
                </a>
              </div>

              <!-- Central Content -->
              <div class="space-y-2 mb-5">
                <h3 class="text-2xl sm:text-3xl font-extrabold text-zinc-950 tracking-tight leading-snug group-hover:text-[#E7000B] transition-colors">
                  {{ item.title }}
                </h3>
                <p class="text-zinc-700 text-sm sm:text-base font-medium leading-relaxed">
                  {{ item.subtitle }}
                </p>
                <p class="text-xs sm:text-sm text-zinc-500 font-normal leading-relaxed">
                  {{ item.description }}
                </p>
              </div>
            </div>

            <!-- Bottom Row -->
            <div class="pt-4 border-t border-zinc-100 flex items-center justify-between gap-4">
              <a
                href="#contact"
                class="resend-btn-brand !py-2 !px-4 !text-xs"
              >
                <span>Get a Quote</span>
                <i class="bi bi-lightning-charge-fill text-[11px]"></i>
              </a>
              <a
                href="#contact"
                class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-zinc-700 hover:text-[#E7000B] transition-colors"
              >
                <span>Request Scope</span>
                <i class="bi bi-arrow-right text-xs"></i>
              </a>
            </div>
          </article>
        </div>

        <!-- Metrics Bar -->
        <div class="mt-14 pt-10 border-t border-zinc-200 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div class="space-y-1">
            <div class="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">+45</div>
            <div class="text-xs font-semibold uppercase tracking-wider text-zinc-700 mt-1.5">Delivered Projects</div>
            <div class="text-xs text-zinc-500">Platforms, SaaS, and apps</div>
          </div>
          <div class="space-y-1">
            <div class="text-3xl sm:text-4xl font-extrabold text-[#E7000B] tracking-tight">100%</div>
            <div class="text-xs font-semibold uppercase tracking-wider text-zinc-700 mt-1.5">Custom Code</div>
            <div class="text-xs text-zinc-500">Zero bloated templates</div>
          </div>
          <div class="space-y-1">
            <div class="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">#1 Core Web Vitals</div>
            <div class="text-xs font-semibold uppercase tracking-wider text-zinc-700 mt-1.5">Sub-second Speed</div>
            <div class="text-xs text-zinc-500">100/100 Lighthouse score</div>
          </div>
          <div class="space-y-1">
            <div class="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">60 FPS</div>
            <div class="text-xs font-semibold uppercase tracking-wider text-zinc-700 mt-1.5">Fluid Execution</div>
            <div class="text-xs text-zinc-500">Zero jank micro-interactions</div>
          </div>
        </div>

      </div>
    </section>

    <!-- 5. Featured Portfolio Section (Unified Resend Dark Theme) -->
    <section id="portfolio" class="relative bg-black text-white overflow-hidden py-24 lg:py-32 border-t border-white/[0.08]">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        
        <!-- Section Header with Metrics Counter Pill -->
        <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
          <div class="max-w-2xl">
            <div class="resend-badge mb-4">
              <span class="w-1.5 h-1.5 rounded-full bg-[#E7000B]"></span>
              <span>Case Studies</span>
            </div>
            <h2 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.06]">
              Featured <span class="text-[#E7000B]">Case Studies.</span>
            </h2>
            <p class="text-zinc-400 text-base sm:text-lg mt-4 leading-relaxed">
              Explore recent software architectures, interactive platforms, and mobile apps built to deliver tangible business ROI and high-throughput velocity.
            </p>
          </div>

          <!-- Metric counter pill -->
          <div class="hidden sm:flex items-center gap-4 px-5 py-3 rounded-2xl bg-[#09090b] border border-white/[0.08]">
            <div>
              <div class="text-2xl font-extrabold text-white leading-none">100%</div>
              <div class="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider mt-1">IP Ownership</div>
            </div>
            <div class="w-px h-8 bg-white/[0.08]"></div>
            <div>
              <div class="text-2xl font-extrabold text-[#E7000B] leading-none">&lt; 1s</div>
              <div class="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider mt-1">Sub-second Speed</div>
            </div>
          </div>
        </div>

        <!-- Category Filter Tabs -->
        <div class="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          <button
            v-for="cat in portfolioCategories"
            :key="cat.id"
            @click="activePortfolioCategory = cat.id"
            class="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-200 border"
            :class="[
              activePortfolioCategory === cat.id
                ? 'bg-white text-black border-white'
                : 'bg-[#09090b] text-zinc-400 border-white/[0.08] hover:border-white/[0.2] hover:text-white'
            ]"
          >
            <span>{{ cat.label }}</span>
            <span
              class="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
              :class="activePortfolioCategory === cat.id ? 'bg-[#E7000B] text-white' : 'bg-white/[0.06] text-zinc-400'"
            >
              {{ cat.count }}
            </span>
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <div
            v-for="(item, i) in filteredPortfolioItems"
            :key="i"
            class="resend-card group flex flex-col justify-between"
          >
            <div class="resend-hairline-top"></div>
            <div>
              <div class="relative h-60 sm:h-68 overflow-hidden border-b border-white/[0.08] bg-zinc-950">
                <img
                  :src="item.image"
                  :alt="item.title"
                  loading="lazy"
                  decoding="async"
                  class="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transform transition-transform duration-500 ease-out"
                />
                <span class="absolute top-4 left-4 bg-black/85 backdrop-blur-md border border-white/[0.12] text-white text-[11px] font-semibold tracking-wider px-3 py-1 rounded-full uppercase">
                  {{ item.category }}
                </span>
                <span v-if="item.isCaseStudy" class="absolute top-4 right-4 bg-[#E7000B] text-white text-[10px] font-bold tracking-wider px-3 py-1 rounded-full uppercase flex items-center gap-1.5">
                  <i class="bi bi-star-fill text-[10px]"></i>
                  <span>Case Study</span>
                </span>
              </div>

              <div class="p-7 space-y-3">
                <h3 class="text-xl sm:text-2xl font-extrabold text-white group-hover:text-[#E7000B] transition-colors duration-300">
                  {{ item.title }}
                </h3>
                <p class="text-zinc-400 text-sm leading-relaxed">
                  {{ item.description }}
                </p>

                <!-- Tech Tags Pill Cloud -->
                <div class="flex flex-wrap items-center gap-1.5 pt-2">
                  <span
                    v-for="(tag, tIdx) in item.tags"
                    :key="tIdx"
                    class="text-[11px] font-semibold text-zinc-600 px-2.5 py-1 rounded-lg bg-zinc-100 border border-zinc-200/80"
                  >
                    {{ tag }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Card Footer -->
            <div class="p-8 pt-0">
              <div class="pt-5 border-t border-zinc-200 flex flex-wrap justify-between items-center gap-4">
                <div class="flex items-center gap-4">
                  <NuxtLink
                    :to="item.link"
                    class="inline-flex items-center gap-2 text-sm font-bold text-zinc-950 group-hover:text-red-600 transition-colors group/btn"
                  >
                    <span>Explore Details</span>
                    <div class="w-7 h-7 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center group-hover/btn:bg-red-600 group-hover/btn:border-red-600 transition-all duration-300">
                      <i class="bi bi-arrow-up-right text-xs text-zinc-900 group-hover/btn:text-white group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-300"></i>
                    </div>
                  </NuxtLink>

                  <a
                    v-if="item.liveUrl"
                    :href="item.liveUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-2 text-xs font-bold text-zinc-700 hover:text-zinc-950 transition-colors px-3 py-1.5 rounded-lg bg-zinc-100 border border-zinc-200 hover:border-zinc-400"
                    title="Visit official site"
                  >
                    <i class="bi bi-box-arrow-up-right text-red-600 text-xs"></i>
                    <span>Live Site</span>
                  </a>
                </div>
                <span class="text-xs text-zinc-400 font-bold uppercase tracking-wider">CODEVS</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- 6. Blog & Technical Insights Section -->
    <BlogSection />

    <!-- 7. FAQ for US Partners (Clean White Contrast Accordion) -->
    <section id="faq" class="relative bg-white text-zinc-950 py-20 lg:py-24 overflow-hidden border-t border-zinc-200">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div class="text-center max-w-3xl mx-auto mb-12">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-xs font-semibold text-zinc-700 mb-4">
            <span class="w-1.5 h-1.5 rounded-full bg-[#E7000B]"></span>
            <span>Frequently Asked Questions</span>
          </div>
          <h2 class="text-3xl sm:text-5xl font-extrabold text-zinc-950 tracking-tight leading-[1.08]">
            Questions on <span class="text-[#E7000B]">Software, Databases &amp; Nearshore Squads</span>
          </h2>
          <p class="text-zinc-600 text-base sm:text-lg mt-4 leading-relaxed">
            Everything you need to know about working with CODEVS’s senior software architects and database engineering leads.
          </p>
        </div>

        <div class="space-y-3">
          <div 
            v-for="(faq, index) in usFaqs" 
            :key="index"
            class="bg-[#FAFAFA] border border-zinc-200 hover:border-zinc-400 rounded-2xl overflow-hidden transition-colors"
          >
            <button 
              @click="toggleFaq(index)"
              class="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer group"
              :aria-expanded="openFaqIndex === index"
            >
              <h3 class="text-base sm:text-lg font-bold text-zinc-950 group-hover:text-[#E7000B] transition-colors">
                {{ faq.question }}
              </h3>
              <span 
                class="w-8 h-8 rounded-lg bg-white border border-zinc-200 flex items-center justify-center shrink-0 text-zinc-600 transition-all duration-200"
                :class="{ 'rotate-180 bg-[#E7000B] text-white border-[#E7000B]': openFaqIndex === index }"
              >
                <i class="bi bi-chevron-down text-xs"></i>
              </span>
            </button>
            
            <div 
              v-show="openFaqIndex === index"
              class="px-5 pb-5 sm:px-6 sm:pb-6 text-zinc-600 text-sm sm:text-base leading-relaxed border-t border-zinc-200 pt-4"
            >
              <p>{{ faq.answer }}</p>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- 8. Contact & Discovery Form Section -->
    <section
      id="contact"
      class="contact-section bg-black text-zinc-200 py-24 lg:py-32 border-t border-white/[0.08] relative overflow-hidden"
    >
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        
        <div class="max-w-3xl mb-16">
          <h2 class="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.05]">
            Quote Your Custom <br />
            <span class="text-[#E7000B]">
              Software or Database Today.
            </span>
          </h2>
          <p class="text-zinc-400 text-base sm:text-lg mt-5 leading-relaxed">
            Tell us about your technical roadmap, database bottleneck, or hiring needs. A <strong class="text-white">Senior Software Architect &amp; Cloud Database Lead</strong> will reply with a clear proposal within 24 hours.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          <!-- Left Column: Coordinates & Direct US Communication -->
          <div class="lg:col-span-5 space-y-6">
            
            <div class="bg-[#0e0e13] border border-white/15 p-8 rounded-[28px] shadow-xl">
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 rounded-2xl bg-red-600/15 border border-red-500/30 flex items-center justify-center text-red-500 shrink-0">
                  <i class="bi bi-mortarboard-fill text-2xl"></i>
                </div>
                <div class="space-y-1">
                  <span class="text-xs font-bold uppercase text-red-500 tracking-wider">Engineering &amp; Senior Authority</span>
                  <h3 class="text-xl font-bold text-white">Senior Devs &amp; Cloud DB Architects</h3>
                  <p class="text-zinc-400 text-sm">Real-time EST/CST alignment, SQL/NoSQL mastery, and corporate mentorship.</p>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <a :href="whatsappUSUrl" target="_blank" rel="noopener noreferrer" 
                 class="bg-[#0e0e13] border border-white/15 p-7 rounded-[28px] shadow-xl group hover:border-red-500/40 transition-colors block">
                <div class="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-white group-hover:bg-[#E7000B] group-hover:border-[#E7000B] transition-colors mb-4">
                  <i class="bi bi-whatsapp text-2xl"></i>
                </div>
                <span class="text-xs font-bold uppercase text-zinc-400 tracking-wider">Direct WhatsApp</span>
                <div class="text-base font-bold text-white mt-1 group-hover:text-red-400 transition-colors">+57 313 806 6800</div>
                <p class="text-red-400 text-xs mt-1 font-semibold">Reply in &lt; 5 minutes</p>
              </a>

              <a href="mailto:comercial@codevs.dev" 
                 class="bg-[#0e0e13] border border-white/15 p-7 rounded-[28px] shadow-xl group hover:border-red-500/40 transition-colors block">
                <div class="w-12 h-12 rounded-2xl bg-red-600/15 border border-red-500/30 flex items-center justify-center text-red-500 mb-4">
                  <i class="bi bi-envelope-at text-2xl"></i>
                </div>
                <span class="text-xs font-bold uppercase text-zinc-400 tracking-wider">Direct Email</span>
                <div class="text-base font-bold text-white mt-1 group-hover:text-red-400 transition-colors">comercial@codevs.dev</div>
                <p class="text-zinc-500 text-xs mt-1">Confidential RFPs &amp; Quotes</p>
              </a>
            </div>

            <div class="p-6 rounded-2xl bg-[#0e0e13] border border-white/15 text-xs text-zinc-300 space-y-2">
              <div class="flex items-center gap-2 font-bold text-red-500">
                <i class="bi bi-shield-check text-base"></i>
                <span>Why Hire CODEVS Today?</span>
              </div>
              <ul class="space-y-1.5 text-zinc-300">
                <li>✓ Interactive prototype &amp; DB model delivered in the first 7 days.</li>
                <li>✓ Safe milestone-based payments &amp; contract-backed SLA.</li>
                <li>✓ 100% Intellectual Property (IP) ownership under Mutual NDAs.</li>
              </ul>
            </div>

          </div>

          <!-- Right Column: Interactive Proposal Form -->
          <div class="lg:col-span-7">
            <div class="bg-[#0e0e13] border border-white/15 p-8 sm:p-12 rounded-[32px] shadow-2xl">
              
              <form @submit.prevent="submitContact" class="space-y-6">
                
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div class="space-y-2">
                    <label class="text-xs font-bold uppercase tracking-wider text-zinc-300">Your Full Name *</label>
                    <input v-model="form.name" type="text" required placeholder="Sarah Connor"
                      class="w-full px-4 py-3.5 rounded-2xl bg-black/60 border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/30 transition-all text-sm" />
                  </div>

                  <div class="space-y-2">
                    <label class="text-xs font-bold uppercase tracking-wider text-zinc-300">Work Email *</label>
                    <input v-model="form.email" type="email" required placeholder="sarah@company.com"
                      class="w-full px-4 py-3.5 rounded-2xl bg-black/60 border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/30 transition-all text-sm" />
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div class="space-y-2">
                    <label class="text-xs font-bold uppercase tracking-wider text-zinc-300">Company / Organization</label>
                    <input v-model="form.company" type="text" placeholder="Acme Technologies"
                      class="w-full px-4 py-3.5 rounded-2xl bg-black/60 border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/30 transition-all text-sm" />
                  </div>

                  <div class="space-y-2">
                    <label class="text-xs font-bold uppercase tracking-wider text-zinc-300">Estimated Budget (USD) *</label>
                    <select v-model="form.budget" required
                      class="w-full px-4 py-3.5 rounded-2xl bg-[#141419] border border-white/15 text-white focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/30 transition-all text-sm cursor-pointer">
                      <option value="" disabled selected>Select budget range</option>
                      <option value="$2k - $5k">$2,000 - $5,000 (DB Audit / Fast Web / Mentorship)</option>
                      <option value="$5k - $15k">$5,000 - $15,000 (Sprint / Custom MVP)</option>
                      <option value="$15k - $30k">$15,000 - $30,000 (Full Platform / ERP)</option>
                      <option value="$30k+">$30,000+ (Enterprise Solution / Squad)</option>
                    </select>
                  </div>
                </div>

                <div class="space-y-2">
                  <label class="text-xs font-bold uppercase tracking-wider text-zinc-300">Project Overview &amp; Objectives *</label>
                  <textarea v-model="form.message" rows="4" required placeholder="Tell us about your custom software, database optimization, AI workflow, or training goals..."
                    class="w-full px-4 py-3.5 rounded-2xl bg-black/60 border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/30 transition-all text-sm resize-none"></textarea>
                </div>

                <div v-if="submitting" class="text-sm text-zinc-400 flex items-center gap-2">
                  <i class="bi bi-arrow-repeat animate-spin text-red-500"></i>
                  <span>Sending your request internally to our engineering team...</span>
                </div>
                <div v-if="submitError" class="p-3 rounded-xl bg-red-950/30 border border-red-500/40 text-red-400 text-sm">
                  {{ submitError }}
                </div>
                <div v-if="submitted" class="p-4 rounded-2xl bg-white/10 border border-white/30 text-white text-sm text-center font-semibold">
                  ✓ Thank you! Your inquiry has been sent directly to our Lead Solutions Architect. We'll be in touch within 24 hours.
                </div>

                <div class="flex flex-wrap items-center gap-3">
                  <button type="submit" :disabled="submitting"
                    class="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#E7000B] hover:bg-red-700 disabled:opacity-50 text-white font-bold text-sm uppercase tracking-wider transition-all duration-300 shadow-xl shadow-red-950/50 flex items-center justify-center gap-2 cursor-pointer">
                    <span>Request Proposal &amp; 7-Day Prototype</span>
                    <i class="bi bi-arrow-up-right text-xs"></i>
                  </button>

                  <a
                    :href="whatsappUSUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white hover:bg-zinc-200 text-zinc-950 font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-md"
                  >
                    <i class="bi bi-whatsapp text-[#E7000B]"></i>
                    <span>Chat on WhatsApp Now</span>
                  </a>
                </div>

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
import MindMarketTimelineSection from '~/components/MindMarketTimelineSection.vue';
import BlogSection from '~/components/BlogSection.vue';

const whatsappUSUrl = 'https://wa.me/573008051304?text=Hello%20CODEVS%2C%20I%20would%20like%20to%20quote%20a%20custom%20software%20or%20database%20engineering%20project.';

// Kinetic rotating word
const rotatingWords = [
  'startups.',
  'enterprises.',
  'databases.',
  'law firms.',
  'scaleups.',
  'products.'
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

// Production tech logos
const techLogos = [
  { name: 'Vue.js', icon: '/img/technologies/Angular.png' }, // mapped fallback
  { name: 'Spring Boot', icon: '/img/technologies/spring.png' },
  { name: 'Flutter', icon: '/img/technologies/flutter.png' },
  { name: 'Swift iOS', icon: '/img/technologies/swift.png' },
  { name: 'MongoDB / PostgreSQL', icon: '/img/technologies/mongo.png' },
  { name: 'PHP / Backend', icon: '/img/technologies/php.png' }
];

// Solutions (Stacking cards 01 to 09)
const solutions = [
  {
    number: '01',
    title: 'Custom Software & Cloud Platforms.',
    subtitle: 'Enterprise architectures engineered for high concurrency.',
    description: 'High-performance cloud platforms, ERPs, and microservices designed for zero downtime and extreme throughput using Java, Spring Boot, PostgreSQL, and AWS.',
    tag: 'Cloud Architecture',
    link: '/en/servicios/desarrollo-software'
  },
  {
    number: '02',
    title: 'High-Performance Web Applications.',
    subtitle: 'Lightning-fast corporate platforms and headless e-commerce.',
    description: 'Fast, accessible, and semantically structured web applications built with Nuxt 3, Vue, and edge rendering to dominate Google search and achieve 100% Core Web Vitals.',
    tag: 'Web & Headless',
    link: '#contact'
  },
  {
    number: '03',
    title: 'UX/UI Product Design Systems.',
    subtitle: 'Human-centric interfaces engineered to retain and convert.',
    description: 'Interactive prototypes in Figma, scalable design systems, and responsive micro-interactions crafted to maximize user conversion and reduce churn.',
    tag: 'Design Systems',
    link: '#contact'
  },
  {
    number: '04',
    title: 'API & Enterprise System Integrations.',
    subtitle: 'Secure pipelines for payments, CRMs, and financial data.',
    description: 'Seamlessly connecting existing infrastructures with payment gateways (Stripe, Plaid), CRMs (HubSpot, Salesforce), and ERPs with real-time webhooks and robust authentication.',
    tag: 'APIs & Fintech',
    link: '#contact'
  },
  {
    number: '05',
    title: 'Mobile App Development.',
    subtitle: 'Native fluidity and high performance on iOS and Android.',
    description: 'Native iOS (Swift) and cross-platform (Flutter) mobile experiences delivering 60 FPS animations, offline caching, and sub-second push notifications.',
    tag: 'iOS & Android',
    link: '#contact'
  },
  {
    number: '06',
    title: 'Advanced Technical SEO & GEO.',
    subtitle: 'Ranking #1 in Google and Generative AI Search Overviews.',
    description: 'Cutting-edge schema markups, edge-rendering optimizations, and Generative Engine Optimization (GEO) strategies to secure top spots in AI-driven search engines.',
    tag: 'Search Dominance',
    link: '#contact'
  },
  {
    number: '07',
    title: 'Workflow Automations & Omnichannel Messaging.',
    subtitle: 'Unified WhatsApp Business API, Instagram, and AI Agents.',
    description: 'Autonomous event-driven workflows and unified messaging consoles. Connect WhatsApp Cloud API, CRMs, and AI chatbots to scale customer support and sales 24/7 without friction.',
    tag: 'Automation & AI',
    link: '#contact'
  },
  {
    number: '08',
    title: 'MVP Development for Tech Startups.',
    subtitle: 'From idea to market-ready product in 4 to 8 weeks.',
    description: 'We turn startup concepts into scalable Minimum Viable Products (MVPs) engineered to raise capital and validate market demand. Complete product discovery, interactive Figma prototyping, full-stack engineering, and monetization pipelines—proven by our own incubated startups like Moments Gallery.',
    tag: 'Startups & MVPs',
    link: '#contact'
  },
  {
    number: '09',
    title: 'Database Architecture & Technical Mentorship.',
    subtitle: 'High-concurrency SQL/NoSQL design & specialized technical mentorship.',
    description: 'Our team includes senior software architects and engineering leaders with deep mastery in programming, algorithms, and relational/NoSQL databases (PostgreSQL, MySQL, SQL Server, MongoDB, Redis). We design bulletproof data models, optimize slow enterprise queries, execute zero-downtime migrations, and train engineering squads.',
    tag: 'Databases & Mentorship',
    link: '#contact'
  },
  {
    number: '10',
    title: 'Software Consulting & Architecture Advisory.',
    subtitle: 'Fractional CTO, code audits, and PostgreSQL query tuning.',
    description: 'Senior architectural advisory and technical due diligence for US startups and enterprises. We diagnose high-latency database queries, untangle legacy architectures, and provide fractional CTO direction with senior software architects.',
    tag: 'Advisory & vCTO',
    link: '/en/servicios/consultoria-software'
  }
];

// Portfolio items
const portfolioItems = [
  {
    title: 'Sin Huellas Nuevas Oportunidades — LegalTech & AI Operations',
    category: 'Law Firm • AI ERP & CRM',
    type: 'casos',
    isCaseStudy: true,
    image: '/assets/img/projects/sin-huellas.jpg',
    description: 'Complete operational reengineering for top law firm Sin Huellas Nuevas Oportunidades: automated WhatsApp Legal AI agents, case scoring, and centralized ERP/CRM saving +25 weekly hours per lawyer and cutting case management overhead by 70%.',
    tags: ['WhatsApp Cloud API', 'Legal ERP/CRM', '+70% Time Saved', 'Meta AI', 'Python'],
    link: '/proyectos/sin-huellas',
    liveUrl: 'https://www.sinhuellas.co/'
  },
  {
    title: 'Moments Gallery — Tech Startup & Marketplace',
    category: 'Tech Startup • Marketplace',
    type: 'startups',
    isStartup: true,
    image: '/assets/img/projects/moments.jpg',
    description: 'Digital startup and photo marketplace conceived and built by CODEVS: automated instant checkout, dynamic watermarks, and high-concurrency cloud architecture with Spring Boot + Nuxt.',
    tags: ['Spring Boot', 'Nuxt 3', 'Stripe', 'AWS S3', 'PostgreSQL'],
    link: '/proyectos/moments-gallery',
    liveUrl: 'https://www.moments-gallery.com/'
  },
  {
    title: 'Alacranes AFC Official Platform & Sports Branding',
    category: 'Web Platform & Sports Branding',
    type: 'web',
    image: '/assets/img/projects/alacranes.jpg',
    description: 'Interactive sports club web ecosystem featuring merchandising catalog, dynamic rosters, and high-performance sponsor showcase.',
    tags: ['Nuxt 3', 'TailwindCSS', 'Bento Grid', 'SEO #1 Google', 'GSAP'],
    link: '/proyectos/alacranes-afc',
    liveUrl: 'https://alacranes-afc.vercel.app/'
  },
  {
    title: 'IPTV Max Dashboard & UI',
    category: 'UX/UI & Media Software',
    type: 'ui',
    image: '/img/iptv/iptv-max.png',
    description: 'Next-generation multimedia streaming interface engineered for touch devices and interactive smart screens with 60 FPS fluidity.',
    tags: ['Figma Design System', '60 FPS', 'Micro-interactions', 'Android TV'],
    link: '/proyectos/iptv-max-ui'
  },
  {
    title: 'Enterprise Workflow Engine & Omnichannel AI',
    category: 'Cloud Automations & CRM',
    type: 'casos',
    image: '/assets/img/services/omnichannel-dashboard.jpg',
    description: 'Unified omnichannel communication system with WhatsApp Cloud API, Instagram Direct, and CRM integration for 24/7 autonomous support.',
    tags: ['Meta Cloud API', 'Python', 'n8n', 'PostgreSQL'],
    link: '/servicios/automatizaciones-omnicanalidad'
  }
];

const activePortfolioCategory = ref('all');

const portfolioCategories = computed(() => [
  { id: 'all', label: 'All Projects', count: portfolioItems.length },
  { id: 'casos', label: 'Case Studies & AI', count: portfolioItems.filter(i => i.type === 'casos').length },
  { id: 'startups', label: 'Startups & MVPs', count: portfolioItems.filter(i => i.type === 'startups').length },
  { id: 'web', label: 'Web & Cloud', count: portfolioItems.filter(i => i.type === 'web').length },
  { id: 'ui', label: 'UX/UI Design & TV', count: portfolioItems.filter(i => i.type === 'ui').length }
]);

const filteredPortfolioItems = computed(() => {
  if (activePortfolioCategory.value === 'all') return portfolioItems;
  return portfolioItems.filter(item => item.type === activePortfolioCategory.value);
});

// FAQ Accordion
const openFaqIndex = ref(0);
const toggleFaq = (index) => {
  openFaqIndex.value = openFaqIndex.value === index ? null : index;
};

const usFaqs = [
  {
    question: 'Why does CODEVS’s team of Senior Software Architects & Database Specialists deliver superior results?',
    answer: 'Unlike generic agencies that rely on junior freelancers or slow templates, CODEVS is led by senior software architects and database specialists with deep mastery in programming, algorithms, and relational/NoSQL databases (PostgreSQL, MySQL, MongoDB, Redis). This guarantees rock-solid data models, millisecond query execution, and zero technical debt.'
  },
  {
    question: 'Do you offer database architecture, SQL optimization, and corporate programming training?',
    answer: 'Yes. Beyond building full-scale custom software and AI agents, we audit, redesign, and optimize slow databases for scaling companies, and our senior engineers provide specialized corporate training and technical mentorship in software engineering and database architecture.'
  },
  {
    question: 'How does the 7-day interactive prototype and risk-free guarantee work?',
    answer: 'We eliminate risk from day one: 1) Free 15-minute technical diagnosis with a Senior Architect. 2) Within the first 7 days, we deliver an interactive Figma prototype and database schema so you validate the exact product before full-scale coding. 3) Milestone-based payments and 100% IP ownership.'
  },
  {
    question: 'How does time zone alignment and daily communication work?',
    answer: 'We operate in Colombia (GMT-5), which matches Eastern Standard Time (EST) and Central Time (CST). We join daily standups via Zoom or Google Meet, collaborate continuously in Slack or WhatsApp, and run sprint boards directly in Jira, Linear, or GitHub.'
  },
  {
    question: 'How do invoicing and IP assignment work for US and international companies?',
    answer: 'Every contract includes strict 100% Intellectual Property (IP) assignment and Mutual NDAs. US and international clients can pay via ACH bank transfer, international wire, or corporate credit card in USD with W-8BEN-E compliance.'
  }
];

// Form handling (Internal Direct Delivery to alejandroibarrab0532@gmail.com)
import emailjs from 'emailjs-com';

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

  const subjectLine = `US Inquiry: ${form.company || form.name} (${form.budget || 'Custom Scope'})`;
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
        lang: 'en'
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
          message: `Company: ${form.company || 'N/A'}\nBudget: ${form.budget || 'N/A'}\n\n${form.message}`,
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
    submitError.value = 'Could not reach the mail server. Please message us directly on WhatsApp.';
  }

  submitting.value = false;
};

// SEO Head
useHead({
  title: 'CODEVS | Custom Software Development, Database Architecture & AI Squads #1',
  meta: [
    { 
      name: 'description', 
      content: 'CODEVS: #1 in custom software development, SQL/PostgreSQL database architecture, 24/7 WhatsApp AI agents, and web platforms. Led by senior engineers and cloud database specialists with EST/CST alignment.' 
    },
    { 
      name: 'keywords', 
      content: 'codevs, custom software development, database architecture postgresql sql, senior software architects, nearshore software development, hire dedicated developers colombia, whatsapp ai agents, custom erp crm development' 
    },
    { property: 'og:title', content: 'CODEVS | Custom Software Development, Database Architecture & AI Squads #1' },
    { property: 'og:description', content: 'Senior software engineers and database specialists building custom platforms, high-concurrency databases, and AI automations.' },
    { property: 'og:image', content: 'https://www.codevs.dev/assets/img/services/omnichannel-dashboard.jpg' },
    { property: 'og:url', content: 'https://www.codevs.dev/en' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'CODEVS | Custom Software Development, Database Architecture & AI Squads #1' },
    { name: 'twitter:description', content: 'Senior software engineers and database specialists building custom platforms, high-concurrency databases, and AI automations.' },
    { name: 'twitter:image', content: 'https://www.codevs.dev/assets/img/services/omnichannel-dashboard.jpg' }
  ],
  link: [
    { rel: 'canonical', href: 'https://www.codevs.dev/en' },
    { rel: 'alternate', hreflang: 'en', href: 'https://www.codevs.dev/en' },
    { rel: 'alternate', hreflang: 'en-US', href: 'https://www.codevs.dev/en' },
    { rel: 'alternate', hreflang: 'es', href: 'https://www.codevs.dev/' },
    { rel: 'alternate', hreflang: 'es-CO', href: 'https://www.codevs.dev/' },
    { rel: 'alternate', hreflang: 'fr', href: 'https://www.codevs.dev/fr' },
    { rel: 'alternate', hreflang: 'fr-FR', href: 'https://www.codevs.dev/fr' },
    { rel: 'alternate', hreflang: 'x-default', href: 'https://www.codevs.dev/' }
  ]
});

useJsonld(() => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  'name': 'CODEVS Custom Software & Database Engineering',
  'alternateName': ['CODEVS', 'CODEVS Software Engineering'],
  'url': 'https://www.codevs.dev/en',
  'image': 'https://www.codevs.dev/img/codevs.png',
  'description': 'Custom Software Development, Database Architecture (SQL/PostgreSQL/NoSQL), and AI Automation led by Senior Engineers and Software Architects across the US, France, the European Union, and LATAM.',
  'priceRange': '$$$',
  'telephone': '+57 3008051304',
  'areaServed': [
    { '@type': 'Country', 'name': 'United States' },
    { '@type': 'Country', 'name': 'Canada' },
    { '@type': 'Country', 'name': 'France' },
    { '@type': 'AdministrativeArea', 'name': 'European Union' },
    { '@type': 'Country', 'name': 'Colombia' }
  ]
}));
</script>

<style scoped>
.mesh-gradient-container {
  background-color: #07070a;
}

/* Solid Flat Dark Card (Zero Decorative Gradients) */
.mesh-glass-card {
  background-color: #0e0e13;
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 28px 64px rgba(0, 0, 0, 0.65);
}

/* Huge Inc Transition */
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

/* Sticky Stack Cards */
.sticky-stack-card {
  position: sticky;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.sticky-stack-card:hover {
  box-shadow: 0 30px 70px rgba(0, 0, 0, 0.12);
}

/* Marquee Scroll */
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
