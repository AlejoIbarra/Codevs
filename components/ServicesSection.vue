<template>
  <section id="services" ref="servicesSection"
    class="services-section relative bg-[#FAFAFA] text-zinc-950 py-24 lg:py-28 border-t border-zinc-200">

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

      <!-- Encabezado Limpio -->
      <div class="max-w-3xl mb-12 lg:mb-14 services-header">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-zinc-200 text-xs font-semibold text-zinc-700 mb-4">
          <span class="w-1.5 h-1.5 rounded-full bg-[#E7000B]"></span>
          <span>Capacidades &amp; Arquitectura</span>
        </div>
        <h2 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-zinc-950 tracking-tight leading-[1.06]">
          Soluciones <span class="text-[#E7000B]">a la Medida.</span>
        </h2>
        <p class="text-zinc-600 text-base sm:text-lg mt-4 font-normal leading-relaxed">
          Desarrollo de software a la medida, arquitectura de bases de datos y automatización con IA. Diseñadas por <strong class="text-zinc-950 font-semibold">ingenieros senior y arquitectos especialistas en software y bases de datos</strong> para multiplicar la rentabilidad de tu empresa.
        </p>
      </div>

      <!-- Bento Grid Claro y Legible -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5 relative pb-6">
        <article
          v-for="(item, index) in solutions"
          :key="index"
          class="bg-white border border-zinc-200 hover:border-zinc-400 rounded-2xl group p-7 sm:p-8 flex flex-col justify-between shadow-sm transition-colors duration-200"
        >
          <div>
            <!-- Fila Superior: Número + Categoría -->
            <div class="flex items-center justify-between gap-4 mb-5">
              <div class="flex items-center gap-3">
                <span class="text-2xl sm:text-3xl font-extrabold text-[#E7000B] tracking-tight">
                  {{ item.number }}
                </span>
                <span class="text-[11px] font-semibold uppercase tracking-wider text-zinc-600 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200">
                  {{ item.tag }}
                </span>
              </div>

              <NuxtLink
                :to="item.link"
                class="w-9 h-9 rounded-lg bg-zinc-100 border border-zinc-200 hover:bg-[#E7000B] hover:border-[#E7000B] text-zinc-700 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Explorar solución"
              >
                <i class="bi bi-arrow-up-right text-xs"></i>
              </NuxtLink>
            </div>

            <!-- Título & Subtítulo -->
            <div class="space-y-2 mb-5">
              <h3 class="text-2xl sm:text-3xl font-extrabold text-zinc-950 tracking-tight leading-snug group-hover:text-[#E7000B] transition-colors">
                <NuxtLink :to="item.link">
                  {{ item.title }}
                </NuxtLink>
              </h3>
              <p class="text-zinc-700 text-sm sm:text-base font-medium leading-relaxed">
                {{ item.subtitle }}
              </p>
              <p class="text-xs sm:text-sm text-zinc-500 font-normal leading-relaxed">
                {{ item.description }}
              </p>
            </div>
          </div>

          <!-- Fila Inferior: CTAs Limpios -->
          <div class="pt-4 border-t border-zinc-100 flex items-center justify-between gap-4">
            <a
              href="#contact"
              class="resend-btn-brand !py-2 !px-4 !text-xs"
            >
              <span>Cotizar ahora</span>
              <i class="bi bi-lightning-charge-fill text-[11px]"></i>
            </a>
            <NuxtLink
              :to="item.link"
              class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-zinc-700 hover:text-[#E7000B] transition-colors"
            >
              <span>Ver detalle</span>
              <i class="bi bi-arrow-right text-xs"></i>
            </NuxtLink>
          </div>
        </article>
      </div>

      <!-- Métricas de Impacto & Credenciales -->
      <div class="mt-14 pt-10 border-t border-zinc-200 grid grid-cols-2 md:grid-cols-4 gap-8 text-center services-metrics-bar">
        <div class="space-y-1 services-metric">
          <div class="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">+45</div>
          <div class="text-xs font-semibold uppercase tracking-wider text-zinc-700 mt-1.5">Proyectos Entregados</div>
          <div class="text-xs text-zinc-500">Plataformas, web y apps</div>
        </div>
        <div class="space-y-1 services-metric">
          <div class="text-3xl sm:text-4xl font-extrabold text-[#E7000B] tracking-tight">100%</div>
          <div class="text-xs font-semibold uppercase tracking-wider text-zinc-700 mt-1.5">Código a la Medida</div>
          <div class="text-xs text-zinc-500">Cero plantillas prefabricadas</div>
        </div>
        <div class="space-y-1 services-metric">
          <div class="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">#1 SEO</div>
          <div class="text-xs font-semibold uppercase tracking-wider text-zinc-700 mt-1.5">Ranking en Google</div>
          <div class="text-xs text-zinc-500">En Colombia y LATAM</div>
        </div>
        <div class="space-y-1 services-metric">
          <div class="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">60 FPS</div>
          <div class="text-xs font-semibold uppercase tracking-wider text-zinc-700 mt-1.5">Velocidad Extrema</div>
          <div class="text-xs text-zinc-500">100% Core Web Vitals</div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const servicesSection = ref(null);
let ctx = null;

onMounted(() => {
  if (import.meta.client) {
    gsap.registerPlugin(ScrollTrigger);

    ctx = gsap.context(() => {
      gsap.from('.services-header', {
        scrollTrigger: {
          trigger: servicesSection.value,
          start: 'top 88%',
          once: true
        },
        y: 35,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out'
      });

      gsap.from('.services-metric', {
        scrollTrigger: {
          trigger: '.services-metrics-bar',
          start: 'top 90%',
          once: true
        },
        y: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'all'
      });
    });
  }
});

onBeforeUnmount(() => {
  if (ctx) ctx.revert();
});

const solutions = [
  {
    number: '01',
    title: 'Desarrollo de Software a la Medida.',
    subtitle: 'Arquitectura de microservicios, cloud nativa y alta concurrencia.',
    description: 'Ingeniería de software corporativo de máximo nivel. Diseñamos y construimos plataformas backend y frontend escalables, con tolerancia a fallos, procesamiento concurrente y bases de datos relacionales de alto rendimiento (Spring Boot, Java 21, PostgreSQL, Redis y Docker).',
    tag: 'Arquitectura Cloud & Core',
    link: '/servicios/desarrollo-software'
  },
  {
    number: '02',
    title: 'Desarrollo de Páginas Web.',
    subtitle: 'Sitios corporativos y tiendas online de alta velocidad.',
    description: 'Creación de sitios web corporativos y comercio electrónico (E-commerce). Páginas veloces, adaptadas a dispositivos móviles y estructuradas semánticamente para posicionar en Google.',
    tag: 'Web & E-Commerce',
    link: '/servicios/desarrollo-web'
  },
  {
    number: '03',
    title: 'Diseño de Interfaces UX/UI.',
    subtitle: 'Experiencias centradas en la retención y conversión.',
    description: 'Diseño de experiencias de usuario memorables. Creamos prototipos interactivos modernos en Figma y sistemas de diseño visual que aumentan la conversión de clientes potenciales.',
    tag: 'Design Systems',
    link: '/servicios/diseno-ux-ui'
  },
  {
    number: '04',
    title: 'Integraciones de APIs & Sistemas.',
    subtitle: 'Conexiones seguras con pasarelas de pago y CRMs.',
    description: 'Conectamos tus sistemas existentes con pasarelas bancarias (Stripe, PayU, PSE, Wompi), CRMs y plataformas logísticas mediante integraciones de APIs robustas y eficientes.',
    tag: 'Sistemas & Pagos',
    link: '/servicios/integraciones-apis'
  },
  {
    number: '05',
    title: 'Desarrollo de Apps Móviles.',
    subtitle: 'Fluidez nativa y desempeño en iOS y Android.',
    description: 'Desarrollo para plataformas Android e iOS usando arquitecturas modernas nativas (Swift) o híbridas (Flutter) con animaciones a 60 FPS, baja latencia y alta retención.',
    tag: 'iOS & Android',
    link: '/servicios/apps-moviles'
  },
  {
    number: '06',
    title: 'Optimización SEO Avanzada.',
    subtitle: 'Posicionamiento #1 en Google y motores de búsqueda con IA.',
    description: 'Estrategias de posicionamiento SEO local y orgánico para empresas que buscan liderar las búsquedas orgánicas en Colombia y a nivel internacional.',
    tag: 'Google Rank #1',
    link: '/servicios/seo-avanzado'
  },
  {
    number: '07',
    title: 'Automatizaciones & Omnicanalidad.',
    subtitle: 'Sistemas inteligentes, CRM y centralización de canales.',
    description: 'Expertos en automatización de flujos y plataformas omnicanal: centralizamos WhatsApp Business API, Instagram, web chats y CRM en una sola interfaz con bots inteligentes para escalar tus ventas y soporte 24/7 sin fricción.',
    tag: 'Automatización & CRM',
    link: '/servicios/automatizaciones-omnicanalidad'
  },
  {
    number: '08',
    title: 'Desarrollo de MVPs para Startups.',
    subtitle: 'De la idea al mercado en semanas con tracción e inversión.',
    description: 'Convertimos ideas de negocio en Productos Mínimos Viables (MVPs) funcionales y escalables. Acompañamos a fundadores en prototipado UX/UI, arquitectura cloud, pasarelas de pago y métricas de tracción listas para rondas de inversión, como demostramos con nuestra startup Moments Gallery.',
    tag: 'Startups & Venture',
    link: '/servicios/desarrollo-mvp-startups'
  },
  {
    number: '09',
    title: 'Arquitectura de Bases de Datos & Formación.',
    subtitle: 'Diseño SQL/NoSQL de alto rendimiento y mentoría técnica especializada.',
    description: 'Contamos con ingenieros y arquitectos especialistas en desarrollo, estructuras de datos y bases de datos (PostgreSQL, MySQL, SQL Server, MongoDB, Redis). Diseñamos modelos relacionales blindados, optimizamos consultas lentas, migramos datos críticos sin caídas y capacitamos a equipos en ingeniería de software real.',
    tag: 'Bases de Datos & Formación',
    link: '#contact'
  },
  {
    number: '10',
    title: 'Consultoría de Software & Consultora TI.',
    subtitle: 'Auditoría de código, optimización de bases de datos y vCTO estratégico.',
    description: 'Asesoría técnica de alto nivel para directores y gerencias: auditoría de arquitecturas críticas, rescate de proyectos fallidos, optimización de consultas SQL y dirección como CTO fraccional por arquitectos senior de ingeniería de software.',
    tag: 'Consultora & Auditoría',
    link: '/servicios/consultoria-software'
  }
];
</script>

<style scoped>
.sticky-stack-card {
  position: sticky;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.sticky-stack-card:hover {
  box-shadow: 0 30px 70px rgba(0, 0, 0, 0.12);
}
</style>