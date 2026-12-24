<template>
  <section id="blog" ref="blogSection" class="blog-section relative bg-black text-white overflow-hidden py-24 lg:py-32 border-t border-white/[0.08]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      
      <!-- Section Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6 blog-header">
        <div class="max-w-2xl">
          <div class="resend-badge mb-4">
            <span class="w-1.5 h-1.5 rounded-full bg-[#E7000B]"></span>
            <span>{{ isEn ? 'Engineering Journal' : 'Blog Técnico' }}</span>
          </div>
          <h2 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.06]">
            {{ isEn ? 'Engineering &' : 'Blog de' }}
            <span class="text-[#E7000B]">
              {{ isEn ? 'Tech Insights.' : 'Tecnología & SEO.' }}
            </span>
          </h2>
          <p class="text-zinc-400 text-base sm:text-lg mt-4 leading-relaxed">
            {{ isEn 
              ? 'Deep technical analysis on game engine architecture, vector databases, and extreme-scale edge computing.' 
              : 'Estrategias de desarrollo de software, arquitectura cloud y tecnologías de alto rendimiento para Colombia y el mundo.'
            }}
          </p>
        </div>

        <div>
          <NuxtLink
            to="/blog"
            class="resend-btn-primary group"
          >
            <span>{{ isEn ? 'Explore All Articles' : 'Ver Todos los Artículos' }}</span>
            <i class="bi bi-arrow-right text-xs group-hover:translate-x-0.5 transition-transform"></i>
          </NuxtLink>
        </div>
      </div>

      <!-- Articles Grid (3 Columns) -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 blog-grid">
        <article
          v-for="(post, index) in featuredPosts"
          :key="index"
          class="blog-item resend-card group flex flex-col justify-between"
        >
          <div class="resend-hairline-top"></div>
          <div>
            <!-- Image Frame -->
            <div class="relative h-52 overflow-hidden border-b border-white/[0.08] bg-zinc-950">
              <img
                :src="post.image"
                :alt="post.title"
                class="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transform transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              />
              
              <span class="absolute top-4 left-4 bg-black/85 backdrop-blur-md border border-white/[0.12] text-white text-[11px] font-semibold tracking-wider px-3 py-1 rounded-full uppercase">
                {{ post.category }}
              </span>

              <span class="absolute bottom-3 right-4 bg-black/85 border border-white/[0.12] text-zinc-300 text-[11px] font-medium px-2.5 py-1 rounded-full backdrop-blur-md flex items-center gap-1.5">
                <i class="bi bi-clock text-[#E7000B] text-xs"></i>
                {{ post.readTime }}
              </span>
            </div>

            <!-- Content -->
            <div class="p-7 space-y-3.5">
              <div class="flex items-center gap-3 text-xs text-zinc-500 font-medium">
                <span><i class="bi bi-calendar3 mr-1 text-[#E7000B]"></i>{{ post.date }}</span>
                <span>•</span>
                <span><i class="bi bi-person mr-1 text-[#E7000B]"></i>{{ post.author }}</span>
              </div>

              <h3 class="text-lg sm:text-xl font-extrabold text-white group-hover:text-[#E7000B] transition-colors duration-300 leading-snug">
                <NuxtLink :to="`/blog/${post.slug}`">
                  {{ post.title }}
                </NuxtLink>
              </h3>

              <p class="text-zinc-400 text-sm leading-relaxed line-clamp-3">
                {{ post.excerpt }}
              </p>
            </div>
          </div>

          <!-- Card Footer -->
          <div class="p-7 pt-0">
            <div class="pt-4 border-t border-white/[0.08] flex items-center justify-between">
              <NuxtLink
                :to="`/blog/${post.slug}`"
                class="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#E7000B] transition-colors group/link"
              >
                <span>{{ isEn ? 'Read Technical Deep-Dive' : 'Leer Artículo' }}</span>
                <i class="bi bi-arrow-right text-xs group-hover/link:translate-x-1 transition-transform"></i>
              </NuxtLink>
              <span class="text-[11px] text-zinc-600 font-semibold uppercase tracking-wider">CODEVS</span>
            </div>
          </div>
        </article>
      </div>

    </div>
  </section>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const route = useRoute();
const isEn = computed(() => route?.path ? route.path.startsWith('/en') : false);

const blogSection = ref(null);
let ctx = null;

onMounted(() => {
  if (import.meta.client) {
    gsap.registerPlugin(ScrollTrigger);

    ctx = gsap.context(() => {
      gsap.from('.blog-header', {
        scrollTrigger: {
          trigger: blogSection.value,
          start: 'top 88%',
          once: true
        },
        y: 35,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out'
      });

      gsap.from('.blog-item', {
        scrollTrigger: {
          trigger: blogSection.value,
          start: 'top 80%',
          once: true
        },
        y: 40,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'all'
      });
    });
  }
});

onBeforeUnmount(() => {
  if (ctx) ctx.revert();
});

const featuredPosts = computed(() => {
  if (isEn.value) {
    return [
      {
        slug: 'tecnologias-arquitectura-gta-6-rage-engine',
        title: 'The Engineering Behind GTA 6: RAGE 9, GPU Procedural Physics, Neural Network NPCs & Zero-Latency Streaming',
        excerpt: 'In-depth systems architecture analysis of Rockstar Games RAGE 9 engine: micro-geometry rasterization, GPU Navier-Stokes hydrodynamics, autonomous agent memory, and direct NVMe-to-VRAM streaming.',
        category: 'Software Engineering',
        image: '/img/blog/blog-inside-post.jpg',
        date: 'Nov 19, 2026',
        author: 'CODEVS Architecture Lab',
        readTime: '16 min read'
      },
      {
        slug: 'bases-de-datos-vectoriales-rag-empresarial-ia',
        title: 'Vector Databases & Enterprise RAG in 2026: Architecting Zero-Hallucination AI Memory for Scaleups',
        excerpt: 'Engineering guide to production RAG: PostgreSQL pgvector integration, HNSW indexing, hybrid dense/sparse retrieval with BM25, Cohere cross-encoder reranking, and Redis semantic caching.',
        category: 'Cloud Databases',
        image: '/img/blog/blog-4.jpg',
        date: 'Nov 17, 2026',
        author: 'CODEVS Data & AI Division',
        readTime: '15 min read'
      },
      {
        slug: 'arquitectura-microfrontends-edge-computing-2026',
        title: 'Microfrontends on the Edge with Nuxt 3 & Cloudflare Workers: Eliminating High-Traffic Bottlenecks',
        excerpt: 'How to decompose monolithic web architectures into autonomous microfrontends deployed on edge CDNs. Sub-25ms global latency, isolated blast radius, and 100% uptime under extreme concurrency.',
        category: 'Web Architecture',
        image: '/img/blog/blog-3.jpg',
        date: 'Nov 12, 2026',
        author: 'CODEVS Cloud & Edge Team',
        readTime: '14 min read'
      }
    ];
  }

  return [
    {
      slug: 'tecnologias-arquitectura-gta-6-rage-engine',
      title: 'La Ingeniería Detrás de GTA 6: RAGE 9, Física Procedural en GPU, Redes Neuronales para NPCs y Streaming en Tiempo Real',
      excerpt: 'Análisis técnico exhaustivo de la arquitectura del motor RAGE 9 de Rockstar Games para Grand Theft Auto VI: renderizado nanométrico PBR, hidrodinámica en GPU y agentes autónomos.',
      category: 'Ingeniería de Software',
      image: '/img/blog/blog-inside-post.jpg',
      date: '19 Noviembre, 2026',
      author: 'Laboratorio de Arquitectura CODEVS',
      readTime: '16 min de lectura'
    },
    {
      slug: 'bases-de-datos-vectoriales-rag-empresarial-ia',
      title: 'Bases de Datos Vectoriales y Arquitectura RAG en 2026: Cómo Dotar a la IA Empresarial de Memoria Exacta sin Alucinaciones',
      excerpt: 'Guía técnica profunda para arquitectar sistemas RAG empresariales: integración de pgvector en PostgreSQL, indexación HNSW e IVFFlat, búsqueda híbrida y caché semántico con Redis.',
      category: 'Bases de Datos',
      image: '/img/blog/blog-4.jpg',
      date: '17 Noviembre, 2026',
      author: 'División de Datos & IA CODEVS',
      readTime: '15 min de lectura'
    },
    {
      slug: 'arquitectura-microfrontends-edge-computing-2026',
      title: 'Microfrontends en el Edge con Nuxt 3 y Cloudflare Workers: Eliminando Cuellos de Botella en Plataformas de Alto Tráfico',
      excerpt: 'Cómo descomponer monolitos web lentos en microfrontends modulares desacoplados desplegados en el Edge con Nuxt 3, Module Federation y Cloudflare Workers con latencias sub-25ms.',
      category: 'Arquitectura Web',
      image: '/img/blog/blog-3.jpg',
      date: '12 Noviembre, 2026',
      author: 'División Cloud & Edge CODEVS',
      readTime: '14 min de lectura'
    }
  ];
});
</script>