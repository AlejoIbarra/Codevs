<template>
  <section
    id="contact"
    ref="contactSection"
    class="contact-section bg-black text-zinc-200 py-20 lg:py-28 border-t border-white/[0.08] relative overflow-hidden"
  >
    <div class="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
      
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start contact-content">
        
        <!-- Columna Izquierda: Simple, Directa y Confiable (5 cols) -->
        <div class="lg:col-span-5 space-y-8 contact-header">
          <div class="space-y-4">
            <div class="resend-badge">
              <span class="w-1.5 h-1.5 rounded-full bg-[#E7000B]"></span>
              <span>Contacto Directo</span>
            </div>
            <h2 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.08]">
              Cotiza hoy tu <span class="text-[#E7000B]">Software o Base de Datos.</span>
            </h2>
            <p class="text-zinc-400 text-sm sm:text-base leading-relaxed">
              Cuéntanos qué deseas construir o mejorar. Un <strong class="text-white font-semibold">Ingeniero Senior</strong> analizará tu requerimiento y te responderá en menos de 24 horas.
            </p>
          </div>

          <!-- Canales Directos Compactos -->
          <div class="space-y-3 pt-2 border-t border-white/[0.08]">
            <a href="https://wa.me/573138066800?text=Hola%20CODEVS,%20quiero%20cotizar%20un%20proyecto%20de%20desarrollo%20de%20software%20/%20bases%20de%20datos." target="_blank" rel="noopener noreferrer" 
               class="flex items-center justify-between p-4 rounded-xl bg-[#09090b] border border-white/[0.08] hover:border-[#E7000B]/50 transition-colors group">
              <div class="flex items-center gap-3.5">
                <div class="w-9 h-9 rounded-lg bg-[#E7000B]/15 text-[#E7000B] flex items-center justify-center shrink-0">
                  <i class="bi bi-whatsapp text-base"></i>
                </div>
                <div>
                  <div class="text-sm font-bold text-white group-hover:text-[#E7000B] transition-colors">+57 313 806 6800</div>
                  <div class="text-xs text-zinc-500">WhatsApp Directo • Respuesta &lt; 5 min</div>
                </div>
              </div>
              <i class="bi bi-arrow-up-right text-xs text-zinc-500 group-hover:text-white"></i>
            </a>

            <a href="mailto:comercial@codevs.dev"
               class="flex items-center justify-between p-4 rounded-xl bg-[#09090b] border border-white/[0.08] hover:border-white/[0.2] transition-colors group">
              <div class="flex items-center gap-3.5">
                <div class="w-9 h-9 rounded-lg bg-white/[0.04] text-zinc-300 flex items-center justify-center shrink-0">
                  <i class="bi bi-envelope text-base"></i>
                </div>
                <div>
                  <div class="text-sm font-bold text-white">comercial@codevs.dev</div>
                  <div class="text-xs text-zinc-500">Cotizaciones formales y licitaciones</div>
                </div>
              </div>
              <i class="bi bi-arrow-up-right text-xs text-zinc-500 group-hover:text-white"></i>
            </a>
          </div>

          <!-- 3 Garantías Limpias -->
          <ul class="space-y-2.5 text-xs sm:text-sm text-zinc-400">
            <li class="flex items-center gap-2.5"><i class="bi bi-check-circle-fill text-[#E7000B]"></i> Prototipo y diseño de BD en los primeros 7 días.</li>
            <li class="flex items-center gap-2.5"><i class="bi bi-check-circle-fill text-[#E7000B]"></i> Pagos por hitos entregados y garantía por contrato.</li>
            <li class="flex items-center gap-2.5"><i class="bi bi-check-circle-fill text-[#E7000B]"></i> 100% propiedad intelectual del código fuente.</li>
          </ul>
        </div>

        <!-- Columna Derecha: Formulario Ultra-Sencillo (7 cols) -->
        <div class="lg:col-span-7 resend-card p-6 sm:p-9 shadow-2xl">
          <div class="resend-hairline-top"></div>
          
          <!-- Selector Rápido -->
          <div class="mb-6 space-y-2.5">
            <label class="block text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              ¿Qué necesitas?
            </label>
            <div class="flex flex-wrap gap-2">
              <button 
                type="button"
                v-for="type in projectTypes" 
                :key="type"
                @click="selectProjectType(type)"
                :class="[
                  'px-3 py-1.5 rounded-full text-xs font-semibold transition-colors border cursor-pointer',
                  selectedType === type 
                    ? 'bg-white text-black border-white' 
                    : 'bg-black text-zinc-400 border-white/[0.08] hover:border-white/[0.2] hover:text-white'
                ]"
              >
                {{ type }}
              </button>
            </div>
          </div>

          <form ref="form" @submit.prevent="sendEmail" class="space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-zinc-400 mb-1.5">Nombre Completo *</label>
                <input type="text" name="name" v-model="nameField" placeholder="Juan Pérez" required
                  class="w-full px-3.5 py-3 bg-black border border-white/[0.1] text-white placeholder-zinc-600 rounded-xl focus:outline-none focus:border-[#E7000B] text-sm transition-colors" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-zinc-400 mb-1.5">Correo o WhatsApp *</label>
                <input type="text" name="email" v-model="emailField" placeholder="gerencia@empresa.com" required
                  class="w-full px-3.5 py-3 bg-black border border-white/[0.1] text-white placeholder-zinc-600 rounded-xl focus:outline-none focus:border-[#E7000B] text-sm transition-colors" />
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold text-zinc-400 mb-1.5">Cuéntanos brevemente tu proyecto *</label>
              <textarea name="message" v-model="messageField" rows="3" placeholder="¿Qué sistema quieres crear, automatizar o escalar?" required
                class="w-full px-3.5 py-3 bg-black border border-white/[0.1] text-white placeholder-zinc-600 rounded-xl focus:outline-none focus:border-[#E7000B] text-sm transition-colors resize-none"></textarea>
            </div>

            <div class="pt-2 space-y-3">
              <div v-if="loading" class="text-xs text-zinc-400 flex items-center gap-2">
                <i class="bi bi-arrow-repeat animate-spin text-[#E7000B]"></i>
                <span>Enviando solicitud a nuestro equipo...</span>
              </div>
              <div v-if="error" class="text-xs text-red-400 p-3 rounded-lg bg-red-950/30 border border-red-500/40">{{ error }}</div>
              <div v-if="success" class="text-xs text-white p-3 rounded-xl bg-white/[0.06] border border-white/[0.15] font-medium">
                ✓ ¡Solicitud enviada! Un Ingeniero Senior te contactará en menos de 24 horas.
              </div>

              <div class="flex flex-wrap items-center gap-3">
                <button type="submit" :disabled="loading"
                  class="resend-btn-brand !py-3 !px-6 w-full sm:w-auto cursor-pointer disabled:opacity-50">
                  <span>Solicitar Cotización</span>
                  <i class="bi bi-arrow-right text-xs"></i>
                </button>

                <a
                  href="https://wa.me/573138066800?text=Hola%20CODEVS,%20quiero%20cotizar%20un%20proyecto%20directamente%20por%20WhatsApp."
                  target="_blank"
                  rel="noopener noreferrer"
                  class="resend-btn-ghost !py-3 !px-5 w-full sm:w-auto"
                >
                  <i class="bi bi-whatsapp text-sm text-[#E7000B]"></i>
                  <span>Prefiero WhatsApp</span>
                </a>
              </div>
            </div>
          </form>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import emailjs from 'emailjs-com'

const contactSection = ref(null);
const form = ref(null)
const loading = ref(false)
const success = ref(false)
const error = ref('')

const projectTypes = [
  'Software a la Medida / ERP',
  'Agentes de IA & WhatsApp 24/7',
  'Arquitectura de Bases de Datos',
  'Mentoría / Clases de Programación y BD',
  'Página Web / E-Commerce',
  'App Móvil / Startup MVP'
];

const selectedType = ref('Software a la Medida / ERP');
const nameField = ref('');
const emailField = ref('');
const subjectField = ref('Software a la Medida / ERP - Proyecto CODEVS');
const messageField = ref('');

const selectProjectType = (type) => {
  selectedType.value = type;
  subjectField.value = `${type} - Proyecto CODEVS`;
};

const SERVICE_ID = 'service_hr46a0m'
const TEMPLATE_ID = 'template_ukb8rwn'
const USER_ID = 'acYcG-H_ve6kHe1tn'

const sendEmail = async () => {
  loading.value = true
  success.value = false
  error.value = ''

  const payload = {
    name: nameField.value,
    email: emailField.value,
    subject: subjectField.value,
    message: messageField.value,
    lang: 'es'
  }

  let delivered = false

  // 1. Envío interno directo por SMTP del servidor Nuxt (/api/contact -> alejandroibarrab0532@gmail.com)
  try {
    const res = await $fetch('/api/contact', {
      method: 'POST',
      body: payload
    })
    if (res && res.ok) {
      delivered = true
    }
  } catch (apiErr) {
    // Continúa al respaldo automático si está en hosting estático
  }

  // 2. Respaldo / Doble confirmación interna vía EmailJS REST API
  if (!delivered) {
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: payload.name,
          from_name: payload.name,
          email: payload.email,
          reply_to: payload.email,
          subject: payload.subject,
          message: payload.message,
          to_email: 'alejandroibarrab0532@gmail.com'
        },
        USER_ID
      )
      delivered = true
    } catch (ejsErr) {
      // Fallback final con sendForm
      try {
        if (form.value) {
          await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.value, USER_ID)
          delivered = true
        }
      } catch (_) {}
    }
  }

  if (delivered) {
    success.value = true
    nameField.value = ''
    emailField.value = ''
    messageField.value = ''
    subjectField.value = `${selectedType.value} - Proyecto CODEVS`
  } else {
    error.value = 'No se pudo conectar con el servidor de correo. Por favor escríbenos con 1 clic por WhatsApp.'
  }

  loading.value = false
}
</script>
