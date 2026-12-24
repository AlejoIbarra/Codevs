<template>
  <section id="faq" class="relative bg-white text-zinc-950 py-20 lg:py-24 overflow-hidden border-t border-zinc-200">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      
      <!-- Encabezado de la Sección FAQ -->
      <div class="text-center max-w-3xl mx-auto mb-12">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-xs font-semibold text-zinc-700 mb-4">
          <span class="w-1.5 h-1.5 rounded-full bg-[#E7000B]"></span>
          <span>Preguntas Frecuentes</span>
        </div>
        <h2 class="text-3xl sm:text-5xl font-extrabold text-zinc-950 tracking-tight leading-[1.08]">
          Dudas sobre <span class="text-[#E7000B]">Desarrollo de Software, Bases de Datos e IA</span>
        </h2>
        <p class="text-zinc-600 text-base sm:text-lg mt-4 leading-relaxed">
          Resolvemos tus dudas sobre desarrollo de software a la medida, arquitectura de bases de datos, consultoría técnica y automatización en Colombia, Latinoamérica y Estados Unidos.
        </p>
      </div>

      <!-- Acordeón Interactivo Limpio -->
      <div class="space-y-3">
        <div 
          v-for="(faq, index) in faqs" 
          :key="index"
          class="bg-[#FAFAFA] border border-zinc-200 hover:border-zinc-400 rounded-2xl overflow-hidden transition-colors"
        >
          <button 
            @click="toggle(index)"
            class="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer group"
            :aria-expanded="openIndex === index"
          >
            <h3 class="text-base sm:text-lg font-bold text-zinc-950 group-hover:text-[#E7000B] transition-colors">
              {{ faq.question }}
            </h3>
            <span 
              class="w-8 h-8 rounded-lg bg-white border border-zinc-200 flex items-center justify-center shrink-0 text-zinc-600 transition-all duration-200"
              :class="{ 'rotate-180 bg-[#E7000B] text-white border-[#E7000B]': openIndex === index }"
            >
              <i class="bi bi-chevron-down text-xs"></i>
            </span>
          </button>
          
          <div 
            v-show="openIndex === index"
            class="px-5 pb-5 sm:px-6 sm:pb-6 text-zinc-600 text-sm sm:text-base leading-relaxed border-t border-zinc-200 pt-4"
          >
            <p>{{ faq.answer }}</p>
          </div>
        </div>
      </div>

      <!-- Banner de Contacto -->
      <div class="mt-10 text-center">
        <p class="text-zinc-600 text-sm">
          ¿Tienes una pregunta específica sobre tu proyecto? 
          <a href="#contact" class="text-[#E7000B] font-semibold hover:underline ml-1">
            Habla directamente con nuestro equipo de ingeniería →
          </a>
        </p>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';

const openIndex = ref(0);

const toggle = (idx) => {
  openIndex.value = openIndex.value === idx ? null : idx;
};

const faqs = [
  {
    question: '¿Por qué CODEVS es la empresa #1 en desarrollo de software a la medida y arquitectura de bases de datos?',
    answer: 'En CODEVS tu proyecto no cae en manos de plantillas lentas ni código improvisado. Nuestro equipo está conformado por Ingenieros de Software Senior y Arquitectos Especialistas en Programación, Algoritmos y Bases de Datos (SQL, PostgreSQL, MySQL, MongoDB, Redis). Esto garantiza una arquitectura limpia, consultas de base de datos optimizadas al milisegundo, cero caídas en alta concurrencia y #1 en Google Core Web Vitals.'
  },
  {
    question: '¿Ofrecen diseño de bases de datos, optimización SQL, consultoría y mentorías de programación?',
    answer: 'Sí. Además de construir plataformas empresariales completas, lideramos la arquitectura, auditoría, migración y optimización de bases de datos relacionales y NoSQL para empresas cuyos sistemas actuales son lentos. Asimismo, nuestros arquitectos e ingenieros senior brindan formación corporativa a equipos de TI, asesoría técnica especializada y mentorías personalizadas en desarrollo de software moderno.'
  },
  {
    question: '¿Qué tipo de desarrollo de software a la medida e Inteligencia Artificial realizan?',
    answer: 'Diseñamos y programamos sistemas ERP y CRM a la medida (como nuestro caso de éxito con la firma de abogados Sin Huellas Nuevas Oportunidades, ahorrando +70% de tiempo operativo), agentes de IA autónomos 24/7 en WhatsApp Cloud API, plataformas SaaS, marketplaces como Moments Gallery, e-commerce de alta conversión y aplicaciones móviles iOS/Android.'
  },
  {
    question: '¿Cómo funciona la garantía de compra, el prototipo en 7 días y los pagos?',
    answer: 'Eliminamos el riesgo para tu empresa: 1) Realizamos un diagnóstico técnico gratuito en 15 minutos. 2) En los primeros 7 días te entregamos el prototipo interactivo en Figma y el modelo de base de datos para que veas cómo funcionará tu sistema antes del desarrollo a gran escala. 3) Trabajamos con pagos por hitos entregados, garantía de funcionamiento por contrato y entrega del 100% del código fuente a tu nombre.'
  },
  {
    question: '¿Cómo garantizan que mi empresa aparezca de primera en Google (SEO Técnico)?',
    answer: 'Aplicamos ingeniería SEO desde la raíz del código: SSR/SSG con Nuxt 3, tiempos de carga inferiores a 1 segundo, datos estructurados Schema.org para Google y buscadores de IA (ChatGPT, Perplexity, Gemini), palabras clave transaccionales y arquitectura semántica.'
  },
  {
    question: '¿Trabajan con empresas en toda Colombia, Latinoamérica y Estados Unidos?',
    answer: 'Sí. Desarrollamos software a la medida y bases de datos para empresas en Bogotá, Medellín, Cali, Barranquilla, Bucaramanga, todo el territorio colombiano, América Latina y Estados Unidos (Nearshore Software Engineering con huso horario sincronizado EST/CST y atención bilingüe).'
  }
];
</script>