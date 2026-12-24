<template>
  <div class="min-h-screen bg-black text-white">

    <!-- 1. Hero Banner (Negro Puro Resend) -->
    <section class="relative pt-24 pb-20 border-b border-white/[0.08] overflow-hidden bg-black">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <!-- Breadcrumb -->
        <nav class="flex items-center gap-2 text-xs text-zinc-500 mb-8">
          <NuxtLink to="/" class="hover:text-[#E7000B] transition-colors">Inicio</NuxtLink>
          <i class="bi bi-chevron-right text-[10px]"></i>
          <NuxtLink to="/#services" class="hover:text-[#E7000B] transition-colors">Servicios</NuxtLink>
          <i class="bi bi-chevron-right text-[10px]"></i>
          <span class="text-zinc-300">{{ service.title }}</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <!-- Text -->
          <div class="lg:col-span-7 space-y-6">
            <div class="resend-badge">
              <span class="w-1.5 h-1.5 rounded-full bg-[#E7000B]"></span>
              <span>CODEVS // Ingeniería de Software #1</span>
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white">
              {{ service.title.split(' ').slice(0, -1).join(' ') }}
              <span class="text-[#E7000B]">
                {{ service.title.split(' ').slice(-1)[0] }}
              </span>
            </h1>

            <p class="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-2xl">
              {{ service.description }}
            </p>

            <!-- Mini Trust Bullets -->
            <div class="flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-zinc-300 pt-1">
              <span class="flex items-center gap-1.5"><i class="bi bi-check-circle-fill text-[#E7000B]"></i> Prototipo en 7 días</span>
              <span class="flex items-center gap-1.5"><i class="bi bi-check-circle-fill text-[#E7000B]"></i> 100% Código Propietario</span>
              <span class="flex items-center gap-1.5"><i class="bi bi-check-circle-fill text-[#E7000B]"></i> SEO Técnico #1 en Google</span>
            </div>

            <div class="flex flex-wrap gap-3 pt-2">
              <NuxtLink to="/#contact" class="resend-btn-brand group">
                <span>Solicitar Cotización</span>
                <i class="bi bi-arrow-right text-xs group-hover:translate-x-0.5 transition-transform"></i>
              </NuxtLink>
              <a
                href="https://wa.me/573138066800?text=Hola%20CODEVS,%20quiero%20cotizar%20el%20servicio%20de%20desarrollo%20con%20ustedes."
                target="_blank"
                rel="noopener noreferrer"
                class="resend-btn-primary"
              >
                <i class="bi bi-whatsapp text-sm text-[#E7000B]"></i>
                <span>Hablar con un Ingeniero</span>
              </a>
            </div>
          </div>

          <!-- SaaS Browser Product Frame with Interactive Mode Switcher (TurboStarter Edge Style) -->
          <div class="lg:col-span-5">
            <div class="resend-card p-2.5 shadow-2xl group">
              <div class="resend-hairline-top"></div>

              <!-- macOS Browser Chrome + Interactive View Tabs -->
              <div class="flex items-center justify-between px-3 py-2 border-b border-white/[0.08] gap-2">
                <div class="flex items-center gap-1.5 shrink-0">
                  <span class="w-2.5 h-2.5 rounded-full bg-[#E7000B]"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-zinc-700"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-zinc-800"></span>
                </div>
                <div class="flex items-center gap-1 bg-black p-0.5 rounded-lg border border-white/[0.08]">
                  <button
                    v-for="tab in previewTabs"
                    :key="tab.id"
                    @click="activePreviewTab = tab.id"
                    class="px-2.5 py-1 rounded-md text-[10px] font-semibold transition-colors cursor-pointer"
                    :class="activePreviewTab === tab.id ? 'bg-[#E7000B] text-white' : 'text-zinc-400 hover:text-white'"
                  >
                    {{ tab.label }}
                  </button>
                </div>
                <span class="text-[10px] font-bold text-[#E7000B] shrink-0">100 FPS</span>
              </div>

              <!-- Tab 1: Vista UI -->
              <div v-if="activePreviewTab === 'ui'" class="relative rounded-xl overflow-hidden bg-zinc-950 border border-white/[0.06] mt-2">
                <img :src="service.image" :alt="service.title" class="w-full h-72 sm:h-80 object-cover transform transition-transform duration-700 group-hover:scale-105" />
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"></div>
                <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/[0.12]">
                  <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-lg bg-[#E7000B] text-white flex items-center justify-center shrink-0">
                      <i :class="service.icon" class="text-sm"></i>
                    </div>
                    <div>
                      <div class="text-xs font-bold text-white leading-tight">Core Web Vitals 100/100</div>
                      <div class="text-[10px] text-zinc-400">SSR Ultrarrápido • SEO #1</div>
                    </div>
                  </div>
                  <span class="px-2 py-0.5 rounded-full bg-[#E7000B]/20 text-[#E7000B] text-[10px] font-bold border border-[#E7000B]/30">LIVE</span>
                </div>
              </div>

              <!-- Tab 2: Edge Code / Config -->
              <div v-else-if="activePreviewTab === 'code'" class="rounded-xl bg-black border border-white/[0.06] mt-2 p-5 h-72 sm:h-80 flex flex-col justify-between font-mono text-xs overflow-hidden">
                <div class="space-y-2 text-zinc-300 leading-relaxed">
                  <div class="text-zinc-500">// codevs.edge.config.ts</div>
                  <div><span class="text-[#E7000B]">export default</span> defineEdgeStack(&#123;</div>
                  <div class="pl-4">framework: <span class="text-emerald-400">'Nuxt 4 + Nitro Edge'</span>,</div>
                  <div class="pl-4">database: <span class="text-emerald-400">'PostgreSQL + Redis'</span>,</div>
                  <div class="pl-4">seoSchema: [<span class="text-amber-300">'Service'</span>, <span class="text-amber-300">'FAQPage'</span>],</div>
                  <div class="pl-4">ttfbTarget: <span class="text-[#E7000B]">'&lt; 45ms'</span>,</div>
                  <div class="pl-4">ownership: <span class="text-emerald-400">'100% Client IP'</span></div>
                  <div>&#125;);</div>
                </div>
                <div class="flex items-center justify-between pt-3 border-t border-white/[0.08] text-[11px] font-sans text-zinc-400">
                  <span>Zero-Config CI/CD</span>
                  <span class="text-emerald-400 font-semibold">✓ Production Ready</span>
                </div>
              </div>

              <!-- Tab 3: Lighthouse & Metrics -->
              <div v-else class="rounded-xl bg-black border border-white/[0.06] mt-2 p-5 h-72 sm:h-80 flex flex-col justify-between">
                <div class="text-xs font-bold uppercase tracking-wider text-zinc-400">Auditoría Google Lighthouse</div>
                <div class="grid grid-cols-2 gap-3 my-auto">
                  <div class="p-3.5 rounded-xl bg-[#09090b] border border-white/[0.08] text-center">
                    <div class="text-2xl font-extrabold text-emerald-400">100</div>
                    <div class="text-[11px] text-zinc-400 mt-0.5">Performance</div>
                  </div>
                  <div class="p-3.5 rounded-xl bg-[#09090b] border border-white/[0.08] text-center">
                    <div class="text-2xl font-extrabold text-emerald-400">100</div>
                    <div class="text-[11px] text-zinc-400 mt-0.5">SEO Técnico</div>
                  </div>
                  <div class="p-3.5 rounded-xl bg-[#09090b] border border-white/[0.08] text-center">
                    <div class="text-2xl font-extrabold text-white">0.3s</div>
                    <div class="text-[11px] text-zinc-400 mt-0.5">First Paint</div>
                  </div>
                  <div class="p-3.5 rounded-xl bg-[#09090b] border border-white/[0.08] text-center">
                    <div class="text-2xl font-extrabold text-[#E7000B]">#1</div>
                    <div class="text-[11px] text-zinc-400 mt-0.5">Conversión</div>
                  </div>
                </div>
                <div class="text-[11px] text-zinc-500 text-center">Optimizado para Google &amp; Motores de IA</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Qué incluye este servicio (Fondo Blanco Suave #FAFAFA) -->
    <section class="py-20 lg:py-24 bg-[#FAFAFA] text-zinc-950 border-b border-zinc-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl mb-14">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-zinc-200 text-xs font-semibold text-zinc-700 mb-4">
            <span class="w-1.5 h-1.5 rounded-full bg-[#E7000B]"></span>
            <span>Alcance Técnico &amp; Entregables</span>
          </div>
          <h2 class="text-3xl sm:text-5xl font-extrabold text-zinc-950 tracking-tight">
            ¿Qué incluye este <span class="text-[#E7000B]">servicio</span>?
          </h2>
          <p class="text-zinc-600 text-base sm:text-lg mt-3 leading-relaxed">
            Cada solución es diseñada a la medida por ingenieros senior y arquitectos de software para garantizar velocidad extrema, escalabilidad y retorno de inversión real.
          </p>
        </div>

        <!-- Visual Bento Showcase con Imágenes Reales de Producto -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-14">
          <div class="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm group">
            <div class="h-48 overflow-hidden border-b border-zinc-200 bg-zinc-100">
              <img src="/img/UI/pantalla-principal.png" alt="Plataformas Web y Dashboards Corporativos CODEVS" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div class="p-6 space-y-2">
              <span class="text-[11px] font-bold uppercase tracking-wider text-[#E7000B]">Diseño &amp; Conversión</span>
              <h3 class="text-lg font-extrabold text-zinc-950">Interfaces SaaS &amp; Corporativas</h3>
              <p class="text-zinc-600 text-sm leading-relaxed">Arquitecturas visuales diseñadas para transmitir autoridad de marca y multiplicar tus solicitudes de cotización.</p>
            </div>
          </div>

          <div class="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm group">
            <div class="h-48 overflow-hidden border-b border-zinc-200 bg-zinc-100">
              <img src="/assets/img/services/omnichannel-dashboard.jpg" alt="Integración Omnicanal WhatsApp y E-Commerce" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div class="p-6 space-y-2">
              <span class="text-[11px] font-bold uppercase tracking-wider text-[#E7000B]">Ventas &amp; Automatización</span>
              <h3 class="text-lg font-extrabold text-zinc-950">E-Commerce, Pagos &amp; WhatsApp IA</h3>
              <p class="text-zinc-600 text-sm leading-relaxed">Checkout sin fricción con Wompi, Stripe o MercadoPago conectado en tiempo real a tu CRM y agentes de IA 24/7.</p>
            </div>
          </div>

          <div class="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm group">
            <div class="h-48 overflow-hidden border-b border-zinc-200 bg-zinc-100">
              <img src="/assets/img/projects/sin-huellas-dossier.jpg" alt="Bases de Datos Cloud y Sistemas Empresariales" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div class="p-6 space-y-2">
              <span class="text-[11px] font-bold uppercase tracking-wider text-[#E7000B]">Velocidad &amp; Datos</span>
              <h3 class="text-lg font-extrabold text-zinc-950">Bases de Datos &amp; SEO #1 Google</h3>
              <p class="text-zinc-600 text-sm leading-relaxed">Consultas PostgreSQL sub-milisegundo, renderizado SSR instantáneo y datos estructurados Schema.org listos para Google.</p>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="(feature, i) in service.features" :key="i"
            class="bg-white border border-zinc-200 hover:border-zinc-400 rounded-2xl p-6 sm:p-7 shadow-sm transition-colors">
            <div class="w-11 h-11 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center mb-4">
              <i :class="feature.icon" class="text-xl text-[#E7000B]"></i>
            </div>
            <h3 class="text-lg font-bold text-zinc-950 mb-2">{{ feature.title }}</h3>
            <p class="text-zinc-600 text-sm leading-relaxed">{{ feature.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Proceso de Ingeniería en 4 Fases + Garantías SEO & Rendimiento (Fondo Negro) -->
    <section class="py-20 lg:py-24 bg-black text-white border-b border-white/[0.08]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div class="max-w-3xl">
          <div class="resend-badge mb-4">
            <span class="w-1.5 h-1.5 rounded-full bg-[#E7000B]"></span>
            <span>Metodología CODEVS</span>
          </div>
          <h2 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            De la idea al #1 de Google en <span class="text-[#E7000B]">4 fases claras.</span>
          </h2>
          <p class="text-zinc-400 text-base sm:text-lg mt-4 leading-relaxed">
            Sin improvisaciones ni plantillas lentas. Trabajamos con entregas semanales verificables, diseño UX/UI en Figma y arquitectura optimizada para Core Web Vitals y conversión comercial.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div class="resend-card p-6 space-y-3">
            <div class="resend-hairline-top"></div>
            <span class="text-xs font-bold text-[#E7000B] uppercase tracking-wider">Fase 01 • Día 1</span>
            <h3 class="text-lg font-bold text-white">Diagnóstico &amp; Arquitectura</h3>
            <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">Definimos objetivos de negocio, estructura de URLs SEO, flujos de conversión y modelo de datos SQL/NoSQL.</p>
          </div>
          <div class="resend-card p-6 space-y-3">
            <div class="resend-hairline-top"></div>
            <span class="text-xs font-bold text-[#E7000B] uppercase tracking-wider">Fase 02 • 7 Días</span>
            <h3 class="text-lg font-bold text-white">Prototipo Interactivo UX/UI</h3>
            <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">Validas el diseño visual completo y la experiencia en móvil/desktop antes de pasar a producción.</p>
          </div>
          <div class="resend-card p-6 space-y-3">
            <div class="resend-hairline-top"></div>
            <span class="text-xs font-bold text-[#E7000B] uppercase tracking-wider">Fase 03 • Sprints</span>
            <h3 class="text-lg font-bold text-white">Desarrollo &amp; SEO Técnico</h3>
            <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">Programación limpia, marcado Schema.org, SSR ultrarrápido (&lt; 1s) e integración con WhatsApp, CRM y pagos.</p>
          </div>
          <div class="resend-card p-6 space-y-3">
            <div class="resend-hairline-top"></div>
            <span class="text-xs font-bold text-[#E7000B] uppercase tracking-wider">Fase 04 • Lanzamiento</span>
            <h3 class="text-lg font-bold text-white">Cloud, Analítica &amp; Garantía</h3>
            <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">Despliegue seguro con SSL, Google Search Console, GA4 y entrega del 100% del código fuente propietario.</p>
          </div>
        </div>

        <!-- Configurador Interactivo de Proyecto (Estilo TurboStarter Edge Kit) -->
        <div class="resend-card p-6 sm:p-10 shadow-2xl space-y-6">
          <div class="resend-hairline-top"></div>
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-[#E7000B]">Configurador Interactivo</span>
              <h3 class="text-2xl sm:text-3xl font-extrabold text-white mt-1">Arma tu solución a la medida</h3>
              <p class="text-zinc-400 text-sm mt-1">Selecciona los módulos que necesitas y calcula el plazo estimado de lanzamiento.</p>
            </div>
            <div class="px-5 py-3 rounded-xl bg-black border border-white/[0.08] text-right shrink-0">
              <div class="text-[11px] text-zinc-400 uppercase tracking-wider font-semibold">Tiempo Estimado</div>
              <div class="text-2xl font-extrabold text-[#E7000B]">{{ estimatedWeeks }} semanas</div>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <button
              v-for="mod in builderModules"
              :key="mod.id"
              type="button"
              @click="toggleModule(mod.id)"
              class="p-4 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-3"
              :class="selectedModules.includes(mod.id)
                ? 'bg-[#E7000B]/10 border-[#E7000B] text-white'
                : 'bg-black border-white/[0.08] text-zinc-400 hover:border-white/[0.2]'"
            >
              <i class="bi mt-0.5 text-base" :class="selectedModules.includes(mod.id) ? 'bi-check-square-fill text-[#E7000B]' : 'bi-square text-zinc-600'"></i>
              <div>
                <div class="text-sm font-bold text-white">{{ mod.label }}</div>
                <div class="text-xs text-zinc-400 mt-0.5">{{ mod.desc }}</div>
              </div>
            </button>
          </div>

          <div class="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            <div class="text-xs text-zinc-400">
              <strong class="text-white">{{ selectedModules.length }} módulos</strong> seleccionados • Incluye prototipo en 7 días y 100% código propietario.
            </div>
            <a
              :href="whatsappConfiguredUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="resend-btn-brand group"
            >
              <i class="bi bi-whatsapp text-sm"></i>
              <span>Cotizar esta Configuración</span>
              <i class="bi bi-arrow-right text-xs group-hover:translate-x-0.5 transition-transform"></i>
            </a>
          </div>
        </div>

        <!-- Visual Studio Showcase: De Figma a Producción -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 items-stretch">
          <div class="lg:col-span-7 resend-card p-3 group">
            <div class="resend-hairline-top"></div>
            <div class="flex items-center justify-between px-2 pb-2.5 text-[11px] text-zinc-400">
              <span>design-system.fig → production</span>
              <span class="text-[#E7000B] font-semibold">Prototipo en 7 Días</span>
            </div>
            <div class="rounded-xl overflow-hidden border border-white/[0.06] bg-zinc-950 h-64 sm:h-72">
              <img src="/img/UI/figma.png" alt="Diseño UX/UI en Figma y Sistemas de Diseño CODEVS" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
          </div>

          <div class="lg:col-span-5 resend-card p-3 group flex flex-col justify-between">
            <div class="resend-hairline-top"></div>
            <div class="flex items-center justify-between px-2 pb-2.5 text-[11px] text-zinc-400">
              <span>team.engineering // Senior Squad</span>
              <span class="text-white font-semibold">100% IP</span>
            </div>
            <div class="rounded-xl overflow-hidden border border-white/[0.06] bg-zinc-950 h-48 sm:h-52">
              <img src="/img/hero-trust.jpg" alt="Equipo de Ingenieros Senior CODEVS" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div class="px-2 pt-3 pb-1 text-xs text-zinc-400">
              Equipo senior dedicado con código limpio, pruebas y soporte directo por WhatsApp.
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. Preguntas Frecuentes SEO (Fondo Blanco) -->
    <section class="py-20 lg:py-24 bg-white text-zinc-950 border-b border-zinc-200">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-xs font-semibold text-zinc-700 mb-4">
            <span class="w-1.5 h-1.5 rounded-full bg-[#E7000B]"></span>
            <span>Preguntas Frecuentes</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
            Dudas frecuentes sobre <span class="text-[#E7000B]">{{ service.title }}</span>
          </h2>
        </div>

        <div class="space-y-3">
          <div v-for="(faq, fIdx) in serviceFaqs" :key="fIdx" class="bg-[#FAFAFA] border border-zinc-200 rounded-2xl overflow-hidden">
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

    <!-- 5. Tecnologías & CTA Final (Fondo Negro) -->
    <section class="py-20 bg-black text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div class="text-center">
          <h2 class="text-2xl sm:text-3xl font-extrabold text-white mb-6">
            Stack Tecnológico <span class="text-[#E7000B]">Utilizado</span>
          </h2>
          <div class="flex flex-wrap justify-center gap-2.5">
            <span v-for="(tech, i) in service.technologies" :key="i"
              class="px-4 py-2 bg-[#09090b] border border-white/[0.08] rounded-full text-xs sm:text-sm font-medium text-zinc-300">
              {{ tech }}
            </span>
          </div>
        </div>

        <div class="max-w-4xl mx-auto resend-card p-8 sm:p-12 text-center">
          <div class="resend-hairline-top"></div>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-white mb-3">
            ¿Listo para empezar tu <span class="text-[#E7000B]">proyecto</span>?
          </h2>
          <p class="text-zinc-400 text-base mb-8 max-w-xl mx-auto">
            Contáctanos hoy y en menos de 24 horas recibirás una propuesta técnica y comercial clara para tu empresa.
          </p>
          <div class="flex flex-wrap items-center justify-center gap-3">
            <NuxtLink to="/#contact" class="resend-btn-brand group">
              <span>Solicitar Cotización Gratis</span>
              <i class="bi bi-arrow-right text-xs group-hover:translate-x-0.5 transition-transform"></i>
            </NuxtLink>
            <a
              href="https://wa.me/573138066800?text=Hola%20CODEVS,%20quiero%20cotizar%20un%20proyecto%20ahora."
              target="_blank"
              rel="noopener noreferrer"
              class="resend-btn-primary"
            >
              <i class="bi bi-whatsapp text-sm text-[#E7000B]"></i>
              <span>Cotizar por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
const route = useRoute();
const slug = route.params.slug;
const openFaq = ref(0);
const activePreviewTab = ref('ui');

const previewTabs = [
  { id: 'ui', label: 'Vista UI' },
  { id: 'code', label: 'Stack' },
  { id: 'metrics', label: '100/100' }
];

const builderModules = [
  { id: 'ux', label: 'Diseño UX/UI en Figma', desc: 'Prototipo interactivo en 7 días', weeks: 1 },
  { id: 'ssr', label: 'Web / SaaS Ultrarrápida', desc: 'Nuxt/Next SSR sub-segundo', weeks: 2 },
  { id: 'seo', label: 'SEO Técnico Google #1', desc: 'Schema.org + Core Web Vitals', weeks: 1 },
  { id: 'db', label: 'Base de Datos PostgreSQL', desc: 'Arquitectura SQL escalable', weeks: 1 },
  { id: 'payments', label: 'E-Commerce & Pasarelas', desc: 'Wompi, Stripe, PSE, MercadoPago', weeks: 1 },
  { id: 'ai', label: 'Agente IA WhatsApp 24/7', desc: 'Atención y ventas automatizadas', weeks: 2 }
];

const selectedModules = ref(['ux', 'ssr', 'seo']);
const toggleModule = (id) => {
  if (selectedModules.value.includes(id)) {
    if (selectedModules.value.length > 1) {
      selectedModules.value = selectedModules.value.filter(m => m !== id);
    }
  } else {
    selectedModules.value.push(id);
  }
};

const estimatedWeeks = computed(() => {
  const total = builderModules
    .filter(m => selectedModules.value.includes(m.id))
    .reduce((acc, m) => acc + m.weeks, 0);
  return Math.max(2, Math.min(10, total));
});

const whatsappConfiguredUrl = computed(() => {
  const names = builderModules
    .filter(m => selectedModules.value.includes(m.id))
    .map(m => m.label)
    .join(', ');
  return `https://wa.me/573138066800?text=${encodeURIComponent(`Hola CODEVS, quiero cotizar el servicio (${slug}) con estos módulos: ${names}. Plazo estimado: ${estimatedWeeks.value} semanas.`)}`;
});

const serviceFaqs = [
  {
    question: '¿En cuánto tiempo entregan un proyecto o página web profesional?',
    answer: 'Entregamos un prototipo interactivo en Figma y la arquitectura técnica en los primeros 7 días. Sitios web corporativos y landing pages de alto rendimiento se lanzan entre 2 y 3 semanas; plataformas a la medida, ERPs o E-Commerce avanzados entre 4 y 8 semanas.'
  },
  {
    question: '¿La página web queda optimizada para salir de primera en Google (SEO)?',
    answer: 'Sí. Implementamos SEO técnico nativo desde la arquitectura del código: renderizado ultrarrápido (SSR con Nuxt/Next), puntuación 95-100 en Core Web Vitals, datos estructurados Schema.org, sitemaps XML y jerarquía semántica diseñada para posicionar por encima de la competencia.'
  },
  {
    question: '¿El código fuente y el dominio son 100% de mi empresa?',
    answer: 'Sí. Entregamos el 100% de la propiedad intelectual, repositorios Git, bases de datos y accesos cloud a nombre de tu empresa, sin ataduras ni licencias ocultas ni plantillas genéricas.'
  },
  {
    question: '¿Cómo funcionan los pagos y la garantía de entrega?',
    answer: 'Trabajamos con pagos seguros por hitos entregados y verificables, respaldados por contrato de prestación de servicios y garantía técnica post-lanzamiento.'
  }
];

const servicesData = {
  'desarrollo-software': {
    title: 'Desarrollo de Software a la Medida',
    description: 'Ingeniería de software corporativo de alto nivel. Diseñamos plataformas web seguras, escalables y optimizadas para automatizar las operaciones complejas de tu empresa con arquitecturas de microservicios, cloud nativa y procesamiento concurrente.',
    icon: 'bi bi-code-slash',
    image: '/assets/img/services/2.png',
    features: [
      { icon: 'bi bi-shield-lock', title: 'Arquitectura Segura & Microservicios', text: 'Implementamos arquitecturas modulares con Spring Boot, Java y Docker bajo las mejores prácticas de ciberseguridad corporativa.' },
      { icon: 'bi bi-arrows-fullscreen', title: 'Escalabilidad & Alta Concurrencia', text: 'Sistemas diseñados para soportar millones de operaciones sin pérdida de rendimiento, con colas de mensajes y balanceo de carga.' },
      { icon: 'bi bi-database', title: 'Bases de Datos de Alto Rendimiento', text: 'Modelado relacional y no relacional optimizado con PostgreSQL, Redis y MySQL para consultas de ultra baja latencia.' },
      { icon: 'bi bi-gear', title: 'Automatización & APIs Robustas', text: 'Automatizamos flujos de trabajo repetitivos y conectamos sistemas mediante APIs RESTful y GraphQL seguras.' },
      { icon: 'bi bi-cloud', title: 'Despliegue Cloud & DevOps', text: 'Infraestructura como código y despliegue continuo en AWS, Google Cloud o Azure con monitoreo y 99.9% de uptime.' },
      { icon: 'bi bi-headset', title: 'Soporte Continuo & Mantenimiento', text: 'Acompañamiento post-desarrollo con SLAs de respuesta rápida, auditorías de seguridad y evolución tecnológica.' }
    ],
    technologies: ['Java 21', 'Spring Boot 3', 'Nuxt.js', 'Vue.js', 'PostgreSQL', 'Redis', 'Docker', 'AWS', 'Git']
  },
  'desarrollo-web': {
    title: 'Desarrollo de Páginas Web Profesionales',
    description: 'Creación de sitios web corporativos y comercio electrónico (E-commerce) de alto rendimiento. Páginas ultrarrápidas, adaptadas a dispositivos móviles y estructuradas semánticamente para dominar el #1 de Google.',
    icon: 'bi bi-rocket-takeoff',
    image: '/assets/img/services/webPage.png',
    features: [
      { icon: 'bi bi-phone', title: 'Diseño Responsivo & Fluido', text: 'Tu sitio web se verá perfecto en cualquier dispositivo: móvil, tablet y pantallas de alta resolución.' },
      { icon: 'bi bi-speedometer2', title: 'Velocidad Extrema (60 FPS)', text: 'Optimización de rendimiento para tiempos de carga inferiores a 1 segundo y 100% en Core Web Vitals.' },
      { icon: 'bi bi-search', title: 'SEO Semántico Integrado', text: 'Estructura semántica, metadatos y marcado de datos estructurados Schema.org para indexación prioritaria en Google.' },
      { icon: 'bi bi-cart', title: 'E-Commerce de Alta Conversión', text: 'Tiendas online con pasarelas de pago seguras, checkout sin fricción y sincronización de inventario.' },
      { icon: 'bi bi-palette', title: 'Diseño Personalizado & UX/UI', text: 'Interfaces visuales exclusivas que proyectan autoridad de marca y aumentan la tasa de retención.' },
      { icon: 'bi bi-graph-up', title: 'Analytics & Telemetría', text: 'Métricas de rendimiento y comportamiento de usuarios para tomar decisiones basadas en datos.' }
    ],
    technologies: ['Nuxt 3', 'Vue.js', 'TypeScript', 'TailwindCSS', 'Node.js', 'PostgreSQL', 'Stripe']
  },
  'diseno-ux-ui': {
    title: 'Diseño de Interfaces UX/UI & Design Systems',
    description: 'Diseño de experiencias centradas en el usuario. Creamos prototipos interactivos modernos en Figma y sistemas de diseño visual que maximizan la conversión y retención de clientes.',
    icon: 'bi bi-vector-pen',
    image: '/assets/img/services/1.png',
    features: [
      { icon: 'bi bi-person-check', title: 'Investigación de Usuario', text: 'Análisis profundo de tu audiencia para diseñar experiencias que realmente conecten y conviertan.' },
      { icon: 'bi bi-layers', title: 'Wireframes y Prototipos Interactivos', text: 'Creamos prototipos interactivos de alta fidelidad en Figma antes de escribir una sola línea de código.' },
      { icon: 'bi bi-brush', title: 'Design Systems Escalables', text: 'Sistemas de diseño modulares con componentes reutilizables, tokens de diseño y guías de estilo.' },
      { icon: 'bi bi-arrows-move', title: 'Microinteracciones & Animaciones', text: 'Animaciones a 60 FPS que hacen la experiencia fluida, agradable y memorables.' },
      { icon: 'bi bi-eye', title: 'Testing de Usabilidad', text: 'Pruebas con usuarios reales para validar y optimizar cada flujo crítico de navegación.' },
      { icon: 'bi bi-file-earmark-check', title: 'Entregables Listos para Dev', text: 'Especificaciones precisas para desarrolladores con variables CSS y assets optimizados.' }
    ],
    technologies: ['Figma', 'Design Tokens', 'TailwindCSS', 'GSAP', 'Prototyping', 'User Research']
  },
  'integraciones-apis': {
    title: 'Integraciones de APIs & Sistemas Empresariales',
    description: 'Conectamos sistemas existentes con pasarelas de pago, CRMs y plataformas logísticas mediante integraciones de APIs robustas y eficientes para empresas en Colombia y el mercado internacional.',
    icon: 'bi bi-puzzle',
    image: '/assets/img/services/integracionSistemas.png',
    features: [
      { icon: 'bi bi-credit-card', title: 'Pasarelas de Pago Seguras', text: 'Integración con Stripe, PayU, MercadoPago, PSE y Wompi para transacciones financieras automatizadas.' },
      { icon: 'bi bi-people', title: 'Sincronización con CRM & ERP', text: 'Conexión bidireccional con Salesforce, HubSpot, Zoho, SAP y sistemas administrativos propietarios.' },
      { icon: 'bi bi-truck', title: 'Logística & Tracking en Vivo', text: 'APIs de envío, cálculo de fletes y trazabilidad de pedidos con plataformas de última milla.' },
      { icon: 'bi bi-envelope', title: 'Comunicaciones & Webhooks', text: 'Integración con WhatsApp Business API, SendGrid, Twilio y eventos asíncronos en tiempo real.' },
      { icon: 'bi bi-lock', title: 'Seguridad & Autenticación', text: 'Implementación de OAuth 2.0, JWT, API Keys y cifrado TLS para máxima protección de datos.' },
      { icon: 'bi bi-file-text', title: 'Documentación OpenAPI / Swagger', text: 'APIs estandarizadas y documentadas para facilitar mantenimiento y escalabilidad futura.' }
    ],
    technologies: ['REST API', 'GraphQL', 'WebSockets', 'OAuth 2.0', 'Swagger', 'Python', 'Java', 'Node.js']
  },
  'apps-moviles': {
    title: 'Desarrollo de Apps Móviles Nativas & Híbridas',
    description: 'Desarrollo para plataformas Android e iOS usando arquitecturas modernas nativas (Swift, Kotlin) o híbridas (Flutter) con animaciones a 60 FPS, baja latencia y alta retención de usuarios.',
    icon: 'bi bi-phone',
    image: '/assets/img/services/appMobile.png',
    features: [
      { icon: 'bi bi-android2', title: 'Android Nativo', text: 'Aplicaciones nativas con Kotlin y Jetpack Compose para máximo rendimiento en Android.' },
      { icon: 'bi bi-apple', title: 'iOS Nativo', text: 'Apps nativas con Swift y SwiftUI para iPhone y iPad con experiencia premium.' },
      { icon: 'bi bi-phone-flip', title: 'Flutter / Híbrido Multiplataforma', text: 'Desarrollo multiplataforma con Flutter para Android e iOS compartiendo lógica de negocio con rendimiento nativo.' },
      { icon: 'bi bi-bell', title: 'Push Notifications & Engagement', text: 'Notificaciones push personalizadas y segmentadas para maximizar la retención de usuarios.' },
      { icon: 'bi bi-cloud-arrow-up', title: 'Publicación en Stores', text: 'Gestión completa del proceso de publicación, compliance y optimización ASO en Google Play y App Store.' },
      { icon: 'bi bi-arrow-repeat', title: 'Actualizaciones OTA & CI/CD', text: 'Pipelines de despliegue continuo para actualizaciones ágiles sin fricción.' }
    ],
    technologies: ['Flutter', 'Dart', 'Kotlin', 'Swift', 'Firebase', 'React Native', 'SQLite']
  },
  'seo-avanzado': {
    title: 'Optimización SEO Avanzada & Motores de IA',
    description: 'Estrategias de posicionamiento SEO técnico y orgánico para empresas que buscan liderar las búsquedas en Google y motores de búsqueda generativos basados en Inteligencia Artificial.',
    icon: 'bi bi-search',
    image: '/img/image.png',
    features: [
      { icon: 'bi bi-geo-alt', title: 'SEO Nacional & Mercados Clave', text: 'Estrategias de autoridad digital para capturar las búsquedas de mayor intención de compra en Colombia y el exterior.' },
      { icon: 'bi bi-file-earmark-code', title: 'SEO Técnico & Core Web Vitals', text: 'Auditoría técnica de código: velocidad de carga sub-segundo, renderizado eficiente y arquitectura de enlazado interno.' },
      { icon: 'bi bi-pencil-square', title: 'SEO On-Page & Datos Estructurados', text: 'Marcado semántico avanzado con Schema.org y optimización de contenido para destacar en fragmentos enriquecidos.' },
      { icon: 'bi bi-link-45deg', title: 'Link Building & E-E-A-T', text: 'Construcción de perfil de enlaces de alta autoridad y señales de confianza que premian los algoritmos de Google.' },
      { icon: 'bi bi-bar-chart', title: 'Analítica & Telemetría en Vivo', text: 'Monitoreo de palabras clave, impresiones orgánicas y tasas de conversión en Google Search Console y GA4.' },
      { icon: 'bi bi-trophy', title: 'Posicionamiento Orgánico #1', text: 'Metodología probada para llevar tus términos transaccionales a las posiciones privilegiadas de la primera página.' }
    ],
    technologies: ['Google Search Console', 'Google Analytics 4', 'SEMrush', 'Ahrefs', 'Schema.org', 'Lighthouse', 'Screaming Frog']
  },
  'automatizaciones-omnicanalidad': {
    title: 'Automatizaciones & Sistema de Omnicanalidad',
    description: 'Expertos en automatización de procesos operativos y plataformas de omnicanalidad unificadas. Centralizamos WhatsApp Business API, Instagram Direct, web chats, email y CRM en una sola interfaz inteligente con agentes y flujos automatizados para maximizar ventas y brindar atención al cliente 24/7 sin fricción.',
    icon: 'bi bi-diagram-3',
    image: '/assets/img/services/omnichannel-dashboard.jpg',
    features: [
      { icon: 'bi bi-chat-dots', title: 'Bandeja Omnicanal Unificada', text: 'Centraliza WhatsApp Business API, Instagram Direct, Facebook Messenger y chat web en un solo panel para tu equipo comercial y de soporte.' },
      { icon: 'bi bi-cpu', title: 'Flujos Inteligentes & Bots con IA', text: 'Automatización de respuestas inmediatas, calificación de clientes potenciales (leads), enrutamiento inteligente y agenda de citas 24/7.' },
      { icon: 'bi bi-database-check', title: 'Sincronización Directa con CRM', text: 'Conexión automática bidireccional con HubSpot, Salesforce, Zoho, Google Sheets o tu base de datos interna para evitar fuga de prospectos.' },
      { icon: 'bi bi-broadcast', title: 'Campañas Masivas y Notificaciones', text: 'Disparadores automáticos de confirmación de compras, carritos abandonados, recordatorios de pago y campañas masivas 100% verificadas por Meta.' },
      { icon: 'bi bi-speedometer2', title: 'Métricas, SLA y Reportes en Vivo', text: 'Controla tiempos de primera respuesta, satisfacción de clientes (CSAT), volumen de conversaciones y rendimiento por agente en tiempo real.' },
      { icon: 'bi bi-arrow-repeat', title: 'Automatización de Tareas Repetitivas', text: 'Orquestación de flujos de trabajo avanzados con n8n, Python, webhooks y microservicios que reducen hasta un 80% la carga operativa manual.' }
    ],
    technologies: ['WhatsApp Cloud API', 'Meta Graph API', 'Webhooks', 'n8n', 'Python', 'Node.js', 'PostgreSQL', 'Redis', 'CRM Integrations']
  },
  'desarrollo-mvp-startups': {
    title: 'Desarrollo de MVPs para Startups & Validación de Ideas',
    description: 'Transformamos ideas de negocio en Productos Mínimos Viables (MVPs) funcionales y listos para validar mercado o levantar rondas de inversión en 4 a 8 semanas. Acompañamos a fundadores de startups en prototipado UX/UI, ingeniería full-stack, pasarelas de pago y arquitectura cloud, con casos de éxito propios de startups incubadas como Moments Gallery.',
    icon: 'bi bi-rocket-takeoff',
    image: '/assets/img/projects/moments.jpg',
    features: [
      { icon: 'bi bi-speedometer2', title: 'De la Idea al Mercado en Semanas', text: 'Sprints ágiles de 4 a 8 semanas para construir tu MVP con la funcionalidad crítica que tus primeros usuarios e inversionistas necesitan ver.' },
      { icon: 'bi bi-shield-check', title: 'Arquitectura Lista para Inversionistas', text: 'Código limpio, modular y documentado (Nuxt, Spring Boot, PostgreSQL) que supera con honores cualquier due diligence técnico de fondos VC o ángeles.' },
      { icon: 'bi bi-palette', title: 'Diseño UX/UI & Prototipos Interactivos', text: 'Wireframes y prototipos interactivos en Figma para validar la experiencia de usuario y presentar a comités de inversión antes del despliegue.' },
      { icon: 'bi bi-credit-card', title: 'Monetización & Pasarelas de Pago', text: 'Integración inmediata de cobros con Stripe, Wompi, PSE o MercadoPago con modelos de suscripción, comisiones de marketplace o compras puntuales.' },
      { icon: 'bi bi-trophy', title: 'Validación con Startups Reales (Moments)', text: 'No solo asesoramos: creamos y operamos startups reales como Moments Gallery, probando nuestra capacidad de resolver desafíos de negocio y producto.' },
      { icon: 'bi bi-graph-up-arrow', title: 'Métricas de Tracción & Product Analytics', text: 'Configuración de eventos de telemetría, embudos de conversión, retención y métricas clave (CAC, LTV, Churn) para optimizar el crecimiento.' }
    ],
    technologies: ['Nuxt 3', 'Vue.js', 'Spring Boot', 'Python', 'PostgreSQL', 'Stripe', 'Wompi', 'Figma', 'Docker', 'AWS']
  }
};

const service = servicesData[slug];

if (!service) {
  throw createError({ statusCode: 404, statusMessage: 'Servicio no encontrado' });
}

useHead({
  title: `${service.title} | Colombia & LATAM | CODEVS #1`,
  meta: [
    { name: 'description', content: `${service.description} Ingeniería y desarrollo especializado por CODEVS para empresas en Colombia, Latinoamérica y Estados Unidos.` },
    { name: 'keywords', content: `${service.title.toLowerCase()}, desarrollo de software colombia, desarrollo de software a la medida, empresa de software colombia, arquitectura cloud, codevs` },
    { property: 'og:title', content: `${service.title} | CODEVS` },
    { property: 'og:description', content: service.description },
    { property: 'og:image', content: `https://www.codevs.dev${service.image}` },
    { property: 'og:url', content: `https://www.codevs.dev/servicios/${slug}` },
    { property: 'og:type', content: 'article' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: `${service.title} | CODEVS` },
    { name: 'twitter:description', content: service.description },
    { name: 'twitter:image', content: `https://www.codevs.dev${service.image}` }
  ],
  link: [
    { rel: 'canonical', href: `https://www.codevs.dev/servicios/${slug}` }
  ]
});

useJsonld(() => [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'name': service.title,
    'serviceType': service.title,
    'description': service.description,
    'provider': {
      '@type': 'LocalBusiness',
      'name': 'CODEVS',
      'url': 'https://www.codevs.dev',
      'telephone': '+57 3138066800',
      'address': {
        '@type': 'PostalAddress',
        'addressCountry': 'CO'
      }
    },
    'areaServed': [
      { '@type': 'Country', 'name': 'Colombia' },
      { '@type': 'AdministrativeArea', 'name': 'Latinoamérica' },
      { '@type': 'Country', 'name': 'United States' }
    ],
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': service.title,
      'itemListElement': service.features.map(f => ({
        '@type': 'Offer',
        'itemOffered': {
          '@type': 'Service',
          'name': f.title,
          'description': f.text
        }
      }))
    }
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': serviceFaqs.map(f => ({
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
