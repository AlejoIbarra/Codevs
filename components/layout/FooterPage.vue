<template>
  <footer id="footer" class="bg-black text-white py-16 border-t border-zinc-900">
    <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

      <!-- Sobre CODEVS -->
      <div class="space-y-4">
        <a :href="homeAnchor" class="flex items-center text-3xl font-extrabold text-white">
          <span class="text-red-600">CODEVS</span>
        </a>
        <div class="space-y-2 text-sm text-gray-400">
          <p v-if="locale === 'fr'">France, Union Européenne &amp; Couverture Internationale</p>
          <p v-else-if="locale === 'en'">Colombia • US, France &amp; European Union Coverage</p>
          <p v-else>Colombia • Cobertura en Francia, Unión Europea, EE.UU. y LATAM</p>
          <p class="pt-3"><strong class="text-white">{{ locale === 'fr' ? 'Téléphone / WA :' : locale === 'en' ? 'Phone / WA:' : 'Celular / WA:' }}</strong> <span>+57 313 806 6800</span></p>
          <p><strong class="text-white">Email:</strong> <span>comercial@codevs.dev</span></p>
        </div>

        <!-- Botón de Contacto Rápido por WhatsApp (Paleta Blanco, Negro y Rojo) -->
        <div class="pt-1">
          <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer"
            class="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white hover:bg-[#E7000B] text-zinc-950 hover:text-white text-sm font-bold transition-all duration-300 shadow-lg hover:-translate-y-0.5 group">
            <i class="bi bi-whatsapp text-lg text-[#E7000B] group-hover:text-white transition-colors"></i>
            <span>{{ locale === 'fr' ? 'Discuter sur WhatsApp' : locale === 'en' ? 'Chat on WhatsApp' : 'Contactar por WhatsApp' }}</span>
          </a>
        </div>

        <div class="flex space-x-3 pt-2">
          <a href="https://www.facebook.com/profile.php?id=61576300478505" target="_blank" rel="noopener noreferrer"
            class="w-10 h-10 bg-zinc-900 hover:bg-red-600 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition duration-300"
            aria-label="Facebook">
            <i class="bi bi-facebook text-base"></i>
          </a>
          <a href="https://www.instagram.com/codevs_dev/" target="_blank" rel="noopener noreferrer"
            class="w-10 h-10 bg-zinc-900 hover:bg-red-600 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition duration-300"
            aria-label="Instagram">
            <i class="bi bi-instagram text-base"></i>
          </a>
        </div>
      </div>

      <!-- Links de navegación -->
      <div>
        <h4 class="text-base font-bold text-white mb-6 border-l-2 border-red-600 pl-3">
          {{ locale === 'fr' ? 'Navigation' : locale === 'en' ? 'Navigation' : 'Navegación' }}
        </h4>
        <ul class="space-y-3 text-sm text-gray-400">
          <li><a :href="locale === 'fr' ? '/fr#hero' : locale === 'en' ? '/en#hero' : '/#hero'" class="hover:text-red-500 transition">{{ locale === 'fr' ? 'Accueil' : locale === 'en' ? 'Home / Overview' : 'Inicio' }}</a></li>
          <li><a :href="locale === 'fr' ? '/fr#about' : locale === 'en' ? '/en#about' : '/#about'" class="hover:text-red-500 transition">{{ locale === 'fr' ? 'Notre Expertise' : locale === 'en' ? 'Why CODEVS' : 'Nosotros' }}</a></li>
          <li><a :href="locale === 'fr' ? '/fr#services' : locale === 'en' ? '/en#services' : '/#services'" class="hover:text-red-500 transition">{{ locale === 'fr' ? 'Solutions' : locale === 'en' ? 'Solutions' : 'Servicios' }}</a></li>
          <li><a :href="locale === 'fr' ? '/fr#portfolio' : locale === 'en' ? '/en#portfolio' : '/#portfolio'" class="hover:text-red-500 transition">{{ locale === 'fr' ? 'Réalisations' : locale === 'en' ? 'Case Studies' : 'Proyectos' }}</a></li>
          <li>
            <NuxtLink :to="locale === 'fr' ? '/fr/carrieres' : locale === 'en' ? '/en/careers' : '/carreras'" class="hover:text-white text-[#ff4d55] font-bold transition flex items-center gap-1.5">
              <span>{{ locale === 'fr' ? 'Carrières (Rejoindre l\'équipe)' : locale === 'en' ? 'Careers (Join the Team)' : 'Trabaja con Nosotros' }}</span>
              <span class="text-[10px] uppercase px-1.5 py-0.5 rounded bg-red-600/20 text-[#ff4d55] border border-red-500/30">{{ locale === 'fr' ? 'Recrutement' : 'Hiring' }}</span>
            </NuxtLink>
          </li>
          <li><NuxtLink to="/blog" class="hover:text-red-500 text-zinc-300 transition font-medium">{{ locale === 'fr' ? 'Blog Tech' : locale === 'en' ? 'Tech Blog' : 'Blog de Tecnología' }}</NuxtLink></li>
          <li><a :href="locale === 'fr' ? '/fr#contact' : locale === 'en' ? '/en#contact' : '/#contact'" class="hover:text-red-500 transition">{{ locale === 'fr' ? 'Contacter nos Architectes' : locale === 'en' ? 'Contact Leadership' : 'Contacto' }}</a></li>
        </ul>
      </div>

      <!-- Servicios Destacados con Enlaces Directos de Autoridad SEO -->
      <div>
        <h4 class="text-base font-bold text-white mb-6 border-l-2 border-red-600 pl-3">
          {{ locale === 'fr' ? 'Ingénierie & Conseil (FR / UE)' : locale === 'en' ? 'Digital Engineering' : 'Servicios Digitales' }}
        </h4>
        <ul v-if="locale === 'fr'" class="space-y-3 text-sm text-gray-400">
          <li><NuxtLink to="/fr/services/developpement-logiciel" class="hover:text-red-500 transition">Développement Logiciel Sur Mesure</NuxtLink></li>
          <li><NuxtLink to="/fr/services/conseil-logiciel" class="hover:text-red-500 transition font-medium text-red-400">Conseil IT, Audit &amp; CTO Fractionnel</NuxtLink></li>
          <li><NuxtLink to="/fr/services/developpement-logiciel/france" class="hover:text-red-500 transition">Développement Logiciel en France</NuxtLink></li>
          <li><NuxtLink to="/fr/services/developpement-logiciel/union-europeenne" class="hover:text-red-500 transition">Ingénierie Logicielle Union Européenne</NuxtLink></li>
          <li><NuxtLink to="/fr/services/developpement-logiciel/paris" class="hover:text-red-500 transition">Agence Logicielle &amp; IA — Paris</NuxtLink></li>
          <li><NuxtLink to="/servicios/automatizaciones-omnicanalidad" class="hover:text-red-500 transition">Agents IA &amp; Automatisation WhatsApp</NuxtLink></li>
          <li><NuxtLink to="/servicios/desarrollo-mvp-startups" class="hover:text-red-500 transition font-medium text-zinc-300">Développement MVP &amp; Startups</NuxtLink></li>
        </ul>
        <ul v-else-if="locale === 'en'" class="space-y-3 text-sm text-gray-400">
          <li><NuxtLink to="/en/servicios/desarrollo-software" class="hover:text-red-500 transition">Custom Software Development</NuxtLink></li>
          <li><NuxtLink to="/en/servicios/consultoria-software" class="hover:text-red-500 transition font-medium text-red-400">Software Consulting &amp; Fractional CTO</NuxtLink></li>
          <li><NuxtLink to="/fr/services/developpement-logiciel/france" class="hover:text-red-500 transition">France &amp; European Union Delivery</NuxtLink></li>
          <li><NuxtLink to="/servicios/desarrollo-web" class="hover:text-red-500 transition">High-Performance Web Platforms</NuxtLink></li>
          <li><NuxtLink to="/servicios/apps-moviles" class="hover:text-red-500 transition">iOS &amp; Android Mobile Apps</NuxtLink></li>
          <li><NuxtLink to="/servicios/automatizaciones-omnicanalidad" class="hover:text-red-500 transition">AI Agents &amp; Omnichannel Automation</NuxtLink></li>
          <li><NuxtLink to="/servicios/desarrollo-mvp-startups" class="hover:text-red-500 transition font-medium text-zinc-300">MVP &amp; Scaleup Engineering</NuxtLink></li>
        </ul>
        <ul v-else class="space-y-3 text-sm text-gray-400">
          <li><NuxtLink to="/servicios/desarrollo-software" class="hover:text-red-500 transition">Desarrollo de Software a Medida</NuxtLink></li>
          <li><NuxtLink to="/servicios/consultoria-software" class="hover:text-red-500 transition font-medium text-red-400">Consultoría de Software &amp; Consultora TI</NuxtLink></li>
          <li><NuxtLink to="/fr/services/developpement-logiciel/france" class="hover:text-red-500 transition">Servicios en Francia &amp; Unión Europea</NuxtLink></li>
          <li><NuxtLink to="/servicios/desarrollo-web" class="hover:text-red-500 transition">Páginas Web Profesionales</NuxtLink></li>
          <li><NuxtLink to="/servicios/seo-avanzado" class="hover:text-red-500 transition">Posicionamiento SEO Local Google #1</NuxtLink></li>
          <li><NuxtLink to="/servicios/apps-moviles" class="hover:text-red-500 transition">Aplicaciones Móviles iOS &amp; Android</NuxtLink></li>
          <li><NuxtLink to="/servicios/automatizaciones-omnicanalidad" class="hover:text-red-500 transition">Automatizaciones &amp; Omnicanalidad</NuxtLink></li>
          <li><NuxtLink to="/servicios/desarrollo-mvp-startups" class="hover:text-red-500 transition font-medium text-zinc-300">Desarrollo de MVPs &amp; Startups</NuxtLink></li>
        </ul>
      </div>

      <!-- Newsletter -->
      <div class="space-y-4">
        <h4 class="text-base font-bold text-white mb-2 border-l-2 border-red-600 pl-3">Newsletter</h4>
        <p class="text-sm text-gray-400">
          {{ locale === 'fr'
            ? 'Recevez nos analyses sur l\'architecture logicielle, les bases de données cloud, l\'IA et la conformité RGPD.'
            : locale === 'en'
            ? 'Receive engineering insights on modern web architecture, cloud databases, AI agents, and performance.'
            : 'Recibe artículos sobre desarrollo web moderno, optimización de velocidad y tendencias digitales.'
          }}
        </p>
        <form @submit.prevent class="flex flex-col space-y-2">
          <div class="flex">
            <input type="email" :placeholder="locale === 'fr' ? 'prenom@entreprise.fr' : locale === 'en' ? 'name@company.com' : 'correo@empresa.com'" required
              class="w-full px-3.5 py-2.5 rounded-l-xl bg-zinc-900 border border-zinc-800 text-white text-sm focus:outline-none focus:border-red-600" />
            <button type="submit" class="bg-[#E7000B] hover:bg-red-700 px-5 rounded-r-xl text-white text-sm font-semibold transition">
              {{ locale === 'fr' ? 'S\'inscrire' : locale === 'en' ? 'Join' : 'Unirme' }}
            </button>
          </div>
        </form>
      </div>

    </div>

    <!-- Copyright & Enlaces Legales para Google Trust & E-E-A-T -->
    <div class="mt-16 pt-8 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
      <p v-if="locale === 'fr'">© <span>{{ currentYear }}</span> <a href="https://www.codevs.dev/fr" class="text-gray-400 hover:text-white font-semibold">CODEVS</a>. Ingénierie Logicielle, Bases de Données &amp; IA pour la France, l'Union Européenne, les États-Unis et l'Amérique Latine. Tous droits réservés.</p>
      <p v-else-if="locale === 'en'">© <span>{{ currentYear }}</span> <a href="https://www.codevs.dev/en" class="text-gray-400 hover:text-white font-semibold">CODEVS</a>. Serving the United States, France, the European Union, and LATAM. All rights reserved.</p>
      <p v-else>© <span>{{ currentYear }}</span> <a href="https://www.codevs.dev/" class="text-gray-400 hover:text-white font-semibold">CODEVS</a>. Colombia. Cobertura en toda América, Estados Unidos, Francia y la Unión Europea. Todos los derechos reservados.</p>
      
      <div class="flex flex-wrap items-center gap-4 text-gray-400">
        <NuxtLink to="/" class="hover:text-red-500 font-bold transition-colors" :class="locale === 'es' ? 'text-red-500' : 'text-zinc-300'">
          ES
        </NuxtLink>
        <span>•</span>
        <NuxtLink to="/en" class="hover:text-red-500 font-bold transition-colors" :class="locale === 'en' ? 'text-red-500' : 'text-zinc-300'">
          EN (US)
        </NuxtLink>
        <span>•</span>
        <NuxtLink to="/fr" class="hover:text-red-500 font-bold transition-colors" :class="locale === 'fr' ? 'text-red-500' : 'text-zinc-300'">
          FR (France &amp; UE)
        </NuxtLink>
        <span>•</span>
        <NuxtLink to="/politica-privacidad" class="hover:text-red-500 transition-colors">
          {{ locale === 'fr' ? 'Confidentialité & RGPD' : locale === 'en' ? 'Privacy & Data' : 'Privacidad & Datos' }}
        </NuxtLink>
        <span>•</span>
        <button type="button" @click="openCookieSettings" class="hover:text-red-500 transition-colors cursor-pointer">
          {{ locale === 'fr' ? 'Préférences Cookies' : locale === 'en' ? 'Cookie Settings' : 'Preferencias de Cookies' }}
        </button>
        <span>•</span>
        <a href="/sitemap.xml" target="_blank" class="hover:text-red-500 transition-colors">
          Sitemap
        </a>
      </div>
    </div>
  </footer>

  <!-- Floating WhatsApp Action (Strict Black, White & Red Palette) -->
  <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer"
    class="fixed left-6 bottom-6 flex items-center gap-2.5 px-4 py-2.5 bg-[#0A0A0E] hover:bg-[#E7000B] text-white border border-white/20 rounded-full shadow-2xl z-50 transition duration-300 hover:scale-105 group"
    :aria-label="locale === 'fr' ? 'Contacter sur WhatsApp' : locale === 'en' ? 'Chat on WhatsApp' : 'Contactar por WhatsApp'">
    <i class="bi bi-whatsapp text-lg text-[#E7000B] group-hover:text-white transition-colors"></i>
    <span class="text-xs font-bold hidden sm:inline">{{ locale === 'fr' ? 'Discuter sur WhatsApp' : locale === 'en' ? 'Chat on WhatsApp' : 'Chatear por WhatsApp' }}</span>
  </a>

  <!-- Scroll Top Button -->
  <a :href="homeAnchor" id="scroll-top"
    class="fixed right-6 bottom-6 w-11 h-11 bg-[#E7000B] hover:bg-red-700 rounded-xl flex items-center justify-center shadow-2xl shadow-red-950/50 z-50 transition duration-300 hover:scale-105"
    :aria-label="locale === 'fr' ? 'Haut de page' : locale === 'en' ? 'Back to top' : 'Volver arriba'">
    <i class="bi bi-arrow-up text-white text-lg"></i>
  </a>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const locale = computed(() => {
  if (route?.path?.startsWith('/fr')) return 'fr';
  if (route?.path?.startsWith('/en')) return 'en';
  return 'es';
});

const homeAnchor = computed(() => {
  if (locale.value === 'fr') return '/fr#hero';
  if (locale.value === 'en') return '/en#hero';
  return '/#hero';
});

const currentYear = computed(() => new Date().getFullYear());

const whatsappUrl = computed(() => {
  if (locale.value === 'fr') {
    const msg = encodeURIComponent(
      'Bonjour CODEVS, je vous contacte depuis codevs.dev/fr pour un projet de développement logiciel, bases de données ou agents IA (France / Union Européenne). Pouvons-nous échanger ?'
    );
    return `https://wa.me/573138066800?text=${msg}`;
  }
  if (locale.value === 'en') {
    const msg = encodeURIComponent(
      'Hello CODEVS, I am reaching out from codevs.dev/en regarding a custom software, database architecture, or AI project. Could we discuss details?'
    );
    return `https://wa.me/573138066800?text=${msg}`;
  }
  const msg = encodeURIComponent(
    'Hola CODEVS, me comunico desde su sitio web codevs.dev. Estoy interesado en cotizar un servicio para mi negocio (Desarrollo Web / Software a la Medida / SEO). ¿Me podrían brindar más información?'
  );
  return `https://wa.me/573138066800?text=${msg}`;
});

const openCookieSettings = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-cookie-settings'));
  }
};
</script>
