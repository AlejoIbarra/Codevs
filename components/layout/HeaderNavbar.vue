<template>
  <header class="w-full bg-[#060608]/90 backdrop-blur-xl border-b border-white/10 shadow-2xl z-50 sticky top-0">
    <div class="flex items-center justify-between max-w-7xl mx-auto px-4 py-3.5">
      <HeaderTitle />

      <!-- Botón Hamburguesa Móvil -->
      <button @click="toggleMenu" class="lg:hidden focus:outline-none z-50 mr-2 p-1 rounded-lg border border-white/10 bg-zinc-900" :aria-label="menuAriaLabel">
        <div class="hamburger" :class="{ open: isMenuOpen }">
          <svg viewBox="0 0 32 32" class="w-6 h-6">
            <path class="line line-top-bottom"
              d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22">
            </path>
            <path class="line" d="M7 16 27 16"></path>
          </svg>
        </div>
      </button>

      <!-- Menú Desktop -->
      <nav class="hidden lg:flex items-center space-x-2" aria-label="menu desktop">
        <BaseButtonNavbarLanding v-for="(option, index) in options" :key="index" :highlight="option.highlight"
          :isDesktop="true"
          :title="option.title" :url="option.url" :isSelected="option.url === currentRoute" />
      </nav>

      <!-- CTA Botón Desktop + Selector de Idioma ES / EN / FR -->
      <div class="hidden lg:flex items-center gap-3">
        <div class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900/80 text-xs font-bold">
          <NuxtLink
            to="/"
            class="px-1 transition-colors"
            :class="locale === 'es' ? 'text-red-500 font-extrabold' : 'text-zinc-500 hover:text-white'"
            title="Versión en Español"
          >ES</NuxtLink>
          <span class="text-zinc-700">/</span>
          <NuxtLink
            to="/en"
            class="px-1 transition-colors"
            :class="locale === 'en' ? 'text-red-500 font-extrabold' : 'text-zinc-500 hover:text-white'"
            title="Switch to English (US)"
          >EN</NuxtLink>
          <span class="text-zinc-700">/</span>
          <NuxtLink
            to="/fr"
            class="px-1 transition-colors"
            :class="locale === 'fr' ? 'text-red-500 font-extrabold' : 'text-zinc-500 hover:text-white'"
            title="Version Française (France & UE)"
          >FR</NuxtLink>
        </div>

        <a :href="ctaHref" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E7000B] hover:bg-red-700 text-white hover:text-white text-sm font-semibold transition-all duration-300 shadow-lg shadow-red-950/40">
          <span>{{ ctaLabel }}</span>
          <i class="bi bi-arrow-up-right text-xs"></i>
        </a>
      </div>
    </div>

    <!-- Menú flotante en móviles (overlay) -->
    <transition name="fade-slide">
      <nav v-if="isMenuOpen" class="lg:hidden absolute top-full left-4 right-4 bg-[#0c0c10] border border-white/10 shadow-2xl z-40 flex flex-col p-5 rounded-2xl mt-2 backdrop-blur-2xl space-y-2"
        aria-label="Menú flotante de navegación">
        <BaseButtonNavbarLanding v-for="(option, index) in options" :key="index" :highlight="option.highlight"
          :title="option.title" :url="option.url" :isSelected="option.url === currentRoute" @click="isMenuOpen = false" />
        
        <div class="pt-4 border-t border-white/10 flex flex-col gap-3">
          <div class="grid grid-cols-3 gap-2">
            <NuxtLink
              to="/"
              @click="isMenuOpen = false"
              class="inline-flex items-center justify-center py-2.5 rounded-xl border text-xs font-bold transition-colors"
              :class="locale === 'es' ? 'border-red-500/50 bg-red-600/20 text-white' : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white'"
            >ES</NuxtLink>
            <NuxtLink
              to="/en"
              @click="isMenuOpen = false"
              class="inline-flex items-center justify-center py-2.5 rounded-xl border text-xs font-bold transition-colors"
              :class="locale === 'en' ? 'border-red-500/50 bg-red-600/20 text-white' : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white'"
            >EN</NuxtLink>
            <NuxtLink
              to="/fr"
              @click="isMenuOpen = false"
              class="inline-flex items-center justify-center py-2.5 rounded-xl border text-xs font-bold transition-colors"
              :class="locale === 'fr' ? 'border-red-500/50 bg-red-600/20 text-white' : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white'"
            >FR</NuxtLink>
          </div>
          <a :href="ctaHref" @click="isMenuOpen = false" class="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#E7000B] hover:bg-red-700 text-white hover:text-white text-sm font-semibold">
            <span>{{ ctaLabel }}</span>
            <i class="bi bi-arrow-up-right text-xs"></i>
          </a>
        </div>
      </nav>
    </transition>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import HeaderTitle from '~/components/common/Title.vue';
import BaseButtonNavbarLanding from '~/components/common/BaseButtonNavbarLanding.vue';

const route = useRoute();
const { isColombia } = useColombiaGeo();
const locale = computed(() => {
  if (route?.path?.startsWith('/fr')) return 'fr';
  if (route?.path?.startsWith('/en')) return 'en';
  return 'es';
});

const isMenuOpen = ref(false);
const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const currentRoute = ref('#hero');

const spanishOptions = computed(() => {
  const items = [
    { title: "Inicio", url: "/#hero", highlight: false },
    { title: "Nosotros", url: "/#about", highlight: false },
    { title: "Clientes", url: "/#clientes", highlight: false },
    { title: "Servicios", url: "/#services", highlight: false },
    { title: "Proyectos", url: "/#portfolio", highlight: false }
  ];
  if (isColombia.value) {
    items.push({ title: "Carreras", url: "/carreras", highlight: false });
  }
  items.push(
    { title: "Blog", url: "/blog", highlight: false },
    { title: "Contacto", url: "/#contact", highlight: false }
  );
  return items;
});

const englishOptions = [
  { title: "Overview", url: "/en#hero", highlight: false },
  { title: "Why CODEVS", url: "/en#about", highlight: false },
  { title: "Clients", url: "/en#clients", highlight: false },
  { title: "Solutions", url: "/en#services", highlight: false },
  { title: "Case Studies", url: "/en#portfolio", highlight: false },
  { title: "Blog", url: "/blog", highlight: false },
  { title: "Contact", url: "/en#contact", highlight: false }
];

const frenchOptions = [
  { title: "Accueil", url: "/fr#hero", highlight: false },
  { title: "Expertise", url: "/fr#about", highlight: false },
  { title: "Clients", url: "/fr#clients", highlight: false },
  { title: "Solutions", url: "/fr#services", highlight: false },
  { title: "Réalisations", url: "/fr#portfolio", highlight: false },
  { title: "Blog", url: "/blog", highlight: false },
  { title: "Contact", url: "/fr#contact", highlight: false }
];

const options = computed(() => {
  if (locale.value === 'fr') return frenchOptions;
  if (locale.value === 'en') return englishOptions;
  return spanishOptions.value;
});

const ctaHref = computed(() => {
  if (locale.value === 'fr') return '/fr#contact';
  if (locale.value === 'en') return '/en#contact';
  return '/#contact';
});

const ctaLabel = computed(() => {
  if (locale.value === 'fr') return 'Lancer un Projet';
  if (locale.value === 'en') return 'Hire Engineers';
  return 'Iniciar Proyecto';
});

const menuAriaLabel = computed(() => {
  if (locale.value === 'fr') return 'Ouvrir le menu';
  if (locale.value === 'en') return 'Open menu';
  return 'Abrir menú';
});
</script>

<style scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

.hamburger {
  cursor: pointer;
  transition: transform 0.4s ease;
}

.hamburger svg {
  transition: transform 600ms cubic-bezier(0.4, 0, 0.2, 1);
}

.line {
  fill: none;
  stroke: #fff;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 3;
  transition: stroke-dasharray 600ms cubic-bezier(0.4, 0, 0.2, 1),
              stroke-dashoffset 600ms cubic-bezier(0.4, 0, 0.2, 1);
}

.line-top-bottom {
  stroke-dasharray: 12 63;
}

.hamburger.open svg {
  transform: rotate(45deg);
}

.hamburger.open .line-top-bottom {
  stroke-dasharray: 20 300;
  stroke-dashoffset: -32.42;
}
</style>
