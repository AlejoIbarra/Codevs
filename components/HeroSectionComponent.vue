<template>
  <section id="hero" class="relative min-h-[88vh] flex flex-col justify-center overflow-hidden bg-black text-white pt-12 pb-16 sm:pt-16 sm:pb-20 px-4 sm:px-6 lg:px-8">

    <!-- Fotografía Humana Muy Sutil Integrada al Fondo Negro Resend -->
    <div class="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
      <img
        src="/img/working-3.jpg"
        alt="Equipo humano de ingeniería de software en CODEVS"
        decoding="async"
        class="w-full h-full object-cover object-center opacity-[0.12] filter grayscale contrast-125"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-black/75 via-black/70 to-black"></div>
    </div>

    <div class="container mx-auto max-w-7xl relative z-10 w-full">

      <!-- Grid Principal Limpio y Aireado Estilo Resend -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

        <!-- Columna Principal de Contenido (Izquierda - 7 columnas) -->
        <div class="lg:col-span-7 space-y-6">

          <!-- Badge Minimalista Estilo Resend -->
          <div class="resend-badge">
            <span class="w-1.5 h-1.5 rounded-full bg-[#E7000B] animate-pulse"></span>
            <span>CODEVS // Software &amp; Bases de Datos Cloud</span>
          </div>

          <!-- Titular Monumental -->
          <h1 class="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-extrabold text-white tracking-tight leading-[1.06]">
            Desarrollo de <br />
            <span class="text-[#E7000B]">Software a la Medida</span>
            <span class="block text-xl sm:text-2xl lg:text-3xl font-normal text-zinc-400 tracking-tight mt-3">
              &amp; Arquitectura de Bases de Datos Cloud
            </span>
          </h1>

          <!-- Kinetic Rotating Title (2 líneas fijas: Cero Layout Shift) -->
          <div class="py-1">
            <div class="text-lg sm:text-2xl font-bold tracking-tight leading-snug">
              <span class="block text-zinc-200">Creamos tecnología que multiplica las ventas de</span>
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

          <!-- Párrafo Descriptivo -->
          <p class="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed max-w-xl">
            Somos <strong class="text-zinc-100 font-semibold">CODEVS</strong>. Tu proyecto es diseñado y programado por <strong class="text-zinc-100 font-semibold">ingenieros senior y arquitectos especialistas en software y bases de datos</strong>. Creamos sistemas ERP/CRM, plataformas web y agentes de IA omnicanales 24/7 con código 100% propietario y alto rendimiento.
          </p>

          <!-- Botones Unificados Estilo Resend -->
          <div class="flex flex-wrap items-center gap-3 pt-1">
            <a href="#contact" class="resend-btn-brand group">
              <span>Cotizar Mi Software</span>
              <i class="bi bi-arrow-right text-xs group-hover:translate-x-0.5 transition-transform"></i>
            </a>

            <a
              href="https://wa.me/573138066800?text=Hola%20CODEVS%2C%20quiero%20cotizar%20un%20proyecto%20de%20desarrollo%20de%20software%20%2F%20bases%20de%20datos%20y%20recibir%20asesor%C3%ADa."
              target="_blank"
              rel="noopener noreferrer"
              class="resend-btn-primary group"
            >
              <i class="bi bi-whatsapp text-sm text-[#E7000B]"></i>
              <span>Hablar con un Ingeniero</span>
            </a>

            <a href="#clientes" class="resend-btn-ghost">
              <span>Casos de Éxito</span>
            </a>
          </div>

        </div>

        <!-- Columna Lateral: Marco Estilo Resend con Imagen de Confianza (Derecha - 5 columnas) -->
        <div class="lg:col-span-5">
          <div class="resend-card p-3 shadow-2xl group">
            <div class="resend-hairline-top"></div>

            <!-- Barra Superior Discreta -->
            <div class="flex items-center justify-between px-2 pb-2.5">
              <div class="flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full bg-[#E7000B]"></span>
                <span class="w-2 h-2 rounded-full bg-zinc-700"></span>
                <span class="w-2 h-2 rounded-full bg-zinc-800"></span>
                <span class="text-[11px] text-zinc-500 ml-1.5">engineering.team // sla &lt;24h</span>
              </div>
              <span class="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">100% IP</span>
            </div>

            <!-- Contenedor de la Imagen -->
            <div class="relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-xl overflow-hidden bg-zinc-950 border border-white/[0.06]">
              <img
                src="/img/hero-trust.jpg"
                alt="Equipo de ingenieros senior y arquitectos de software en CODEVS"
                fetchpriority="high"
                loading="eager"
                decoding="async"
                class="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>

            <!-- Pie de Confianza -->
            <div class="flex items-center justify-between px-2 pt-3 pb-1 text-xs text-zinc-400">
              <span class="flex items-center gap-1.5 text-zinc-200 font-medium">
                <i class="bi bi-check-circle-fill text-[#E7000B]"></i>
                +45 Sistemas Desplegados
              </span>
              <span class="text-zinc-400 font-medium">5.0 ★ Senior Squad</span>
            </div>
          </div>
        </div>

      </div>

      <!-- Tecnologías Integradas Estilo Resend Customer Logos -->
      <div class="relative z-10 mt-16 pt-10 border-t border-white/[0.08]">
        <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 mb-6 text-center">
          Dominio Experto en Agentes de Inteligencia Artificial, Lenguajes, Frameworks &amp; Bases de Datos
        </p>

        <Swiper
          :modules="[Autoplay, Pagination]"
          :loop="true"
          :speed="600"
          :autoplay="{ delay: 2800, disableOnInteraction: false }"
          :slides-per-view="'auto'"
          :pagination="{ el: '.tech-swiper-pagination', clickable: true, type: 'bullets' }"
          :breakpoints="breakpoints"
          class="init-swiper max-w-5xl mx-auto"
        >
          <SwiperSlide v-for="(logo, index) in logos" :key="index" class="flex justify-center items-center px-4">
            <div class="h-14 w-28 flex items-center justify-center p-2 group/logo transition duration-300">
              <img 
                :src="logo.src" 
                :alt="logo.alt"
                decoding="async"
                class="max-h-9 max-w-full object-contain filter brightness-0 invert opacity-50 group-hover/logo:opacity-100 transition-opacity duration-300" 
              />
            </div>
          </SwiperSlide>

          <div class="tech-swiper-pagination flex justify-center gap-1.5 mt-4"></div>
        </Swiper>
      </div>

    </div>
  </section>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, computed } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

let rotateInterval = null;

// Kinetic Rotating Words Estilo Huge Inc (Alto Impacto)
const rotatingWords = [
  'ecosistemas cloud.',
  'startups de alto impacto.',
  'operaciones complejas.',
  'firmas de abogados.',
  'empresas líderes.'
];
const currentWordIndex = ref(0);
const currentRotatingWord = computed(() => rotatingWords[currentWordIndex.value]);

const breakpoints = {
  320: {
    slidesPerView: 2,
    spaceBetween: 25,
  },
  480: {
    slidesPerView: 3,
    spaceBetween: 35,
  },
  768: {
    slidesPerView: 4,
    spaceBetween: 50,
  },
  1024: {
    slidesPerView: 5,
    spaceBetween: 70,
  },
};

const logos = [
  {
    src: '/img/technologies/spring.png',
    alt: 'Spring Boot & Java Microservices - CODEVS',
  },
  {
    src: '/img/technologies/Angular.png',
    alt: 'Angular, Vue & Nuxt Frontend - CODEVS',
  },
  {
    src: '/img/technologies/mongo.png',
    alt: 'PostgreSQL, MySQL & MongoDB Databases - CODEVS',
  },
  {
    src: '/img/technologies/php.png',
    alt: 'Backend Architecture & APIs - CODEVS',
  },
  {
    src: '/img/technologies/swift.png',
    alt: 'Swift iOS Native Apps - CODEVS',
  },
  {
    src: '/img/technologies/flutter.png',
    alt: 'Flutter Multiplatform Mobile Apps - CODEVS',
  },
];

onMounted(() => {
  rotateInterval = setInterval(() => {
    currentWordIndex.value = (currentWordIndex.value + 1) % rotatingWords.length;
  }, 2400);
});

onBeforeUnmount(() => {
  if (rotateInterval) {
    clearInterval(rotateInterval);
  }
});
</script>

<style scoped>
/* Solid Flat Dark Canvas (Zero Decorative Gradients) */
.mesh-gradient-container {
  background-color: #07070a;
}

.mesh-glass-card {
  background-color: #0e0e13;
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.7);
}

.init-swiper {
  width: 100%;
}

:deep(.tech-swiper-pagination .swiper-pagination-bullet) {
  background: rgba(255, 255, 255, 0.35);
  opacity: 1;
  width: 8px;
  height: 8px;
  transition: all 0.3s ease;
}

:deep(.tech-swiper-pagination .swiper-pagination-bullet-active) {
  background: #E7000B;
  width: 22px;
  border-radius: 9999px;
}

.huge-slide-enter-active,
.huge-slide-leave-active {
  transition: all 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}

.huge-slide-enter-from {
  opacity: 0;
  transform: translateY(100%);
}

.huge-slide-leave-to {
  opacity: 0;
  transform: translateY(-100%);
}
</style>