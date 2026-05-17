<template>
  <section id="about" class="relative overflow-hidden bg-white py-28">
    <!-- Ambient background elements -->
    <div class="pointer-events-none absolute inset-0">
      <div class="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[#8B0101]/5 blur-[120px]" />
      <div class="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#8B0101]/4 blur-[100px]" />
      <!-- Subtle grid texture -->
      <div
        class="absolute inset-0 opacity-[0.08]"
        style="background-image: linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px); background-size: 48px 48px;"
      />
    </div>

    <div class="relative max-w-6xl mx-auto px-6 lg:px-10">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        <!-- ── Image column ── -->
        <div class="group relative flex items-center justify-center about-animate about-animate-1">
          <!-- Decorative border frame -->
          <div
            class="absolute -inset-3 rounded-2xl border border-[#8B0101]/30 transition-all duration-700 group-hover:border-[#8B0101]/60 group-hover:-inset-4"
          />
          <!-- Red accent corner line -->
          <div class="absolute -top-px -left-px w-16 h-16 border-t-2 border-l-2 border-[#8B0101] rounded-tl-2xl" />
          <div class="absolute -bottom-px -right-px w-16 h-16 border-b-2 border-r-2 border-[#8B0101] rounded-br-2xl" />

          <div class="relative overflow-hidden rounded-xl shadow-2xl shadow-gray-900/20 w-full max-w-md">
            <!-- Shimmer overlay on hover -->
            <div
              class="absolute inset-0 z-10 -translate-x-full skew-x-[-15deg] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-[200%]"
            />
            <img
              :src="logoSource"
              alt="About Delgar"
              class="w-full py-10 object-contain transition-transform duration-700 group-hover:scale-105"
            />
            <!-- Bottom gradient fade -->
            <div class="absolute bottom-0 inset-x-0 h-1/3 " />
          </div>
        </div>

        <!-- ── Content column ── -->
        <div class="space-y-0">
          <!-- Eyebrow label -->
          <p class="about-animate about-animate-2 mb-4 text-xs font-semibold tracking-[0.25em] uppercase text-[#8B0101]">
            Our Story
          </p>

          <!-- Title -->
          <h2
            class="about-animate about-animate-3 font-serif text-5xl font-bold leading-tight text-gray-900 mb-8"
            style="font-family: 'Georgia', 'Times New Roman', serif; letter-spacing: -0.02em;"
          >
            {{ title }}
            <span class="block mt-1 h-0.5 w-16 bg-gradient-to-r from-[#8B0101] to-transparent rounded-full" />
          </h2>

          <!-- Paragraphs -->
          <div class="space-y-4 text-gray-600 leading-relaxed text-[15px]">
            <p
              v-for="(para, i) in paragraphs"
              :key="para"
              class="about-animate wrap-break-word"
              :style="`animation-delay: ${0.35 + i * 0.08}s`"
              :class="`about-animate-${4 + i}`"
            >
              {{ para }}
            </p>
          </div>

          <!-- Social links -->
          <div class="about-animate about-animate-6 mt-10 flex items-center gap-3">
            <a
              v-for="social in socialLinks"
              :key="social.name"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="group/icon relative w-11 h-11 rounded-full border border-gray-200 bg-gray-50 flex items-center justify-center text-gray-500 hover:border-[#8B0101] hover:text-white hover:bg-[#8B0101] transition-all duration-300 hover:shadow-lg hover:shadow-[#8B0101]/20 hover:-translate-y-0.5"
              :aria-label="social.name"
              :title="`Visit on ${social.name}`"
            >
              <Icon
                :name="social.icon"
                class="w-5 h-5 transition-transform duration-300 group-hover/icon:scale-110"
              />
            </a>
          </div>

          <!-- CTA -->
          <div class="about-animate about-animate-7 mt-10">
            <NuxtLink
              v-if="isCtaLink"
              :to="ctaHref!"
              class="group/cta relative inline-flex items-center gap-3 overflow-hidden rounded-lg bg-[#8B0101] px-8 py-3.5 font-semibold text-white shadow-lg shadow-[#8B0101]/30 transition-all duration-300 hover:shadow-[#8B0101]/50 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
            >
              <span class="relative z-10">{{ ctaLabel }}</span>
              <!-- Arrow -->
              <svg class="relative z-10 w-4 h-4 transition-transform duration-300 group-hover/cta:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
              <!-- Shine sweep -->
              <span class="absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-500 group-hover/cta:translate-x-[200%]" />
              <!-- Hover bg -->
              <span class="absolute inset-0 bg-[#6B0001] opacity-0 transition-opacity duration-300 group-hover/cta:opacity-100" />
            </NuxtLink>

            <button
              v-else
              type="button"
              class="group/cta relative inline-flex items-center gap-3 overflow-hidden rounded-lg bg-[#8B0101] px-8 py-3.5 font-semibold text-white shadow-lg shadow-[#8B0101]/30 transition-all duration-300 hover:shadow-[#8B0101]/50 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
              @click="emit('cta')"
            >
              <span class="relative z-10">{{ ctaLabel }}</span>
              <svg class="relative z-10 w-4 h-4 transition-transform duration-300 group-hover/cta:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
              <span class="absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-500 group-hover/cta:translate-x-[200%]" />
              <span class="absolute inset-0 bg-[#6B0001] opacity-0 transition-opacity duration-300 group-hover/cta:opacity-100" />
            </button>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

const props = defineProps<{
  title: string;
  paragraphs: string[];
  socialLinks: SocialLink[];
  ctaLabel: string;
  logoSrc?: string;
  ctaHref?: string;
}>();

const emit = defineEmits<{ cta: [] }>();

const logoSource = computed(() => props.logoSrc || 'https://fpstorage.sgp1.cdn.digitaloceanspaces.com/www.delgar.store/logo/Delgars%20Logo.png');
const isCtaLink = computed(() => !!props.ctaHref);
</script>

<style scoped>
/* ── Staggered entrance animation ── */
.about-animate {
  opacity: 0;
  transform: translateY(24px);
  animation: about-rise 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.about-animate-1 { animation-delay: 0.05s; }
.about-animate-2 { animation-delay: 0.15s; }
.about-animate-3 { animation-delay: 0.22s; }
.about-animate-4 { animation-delay: 0.30s; }
.about-animate-5 { animation-delay: 0.38s; }
.about-animate-6 { animation-delay: 0.45s; }
.about-animate-7 { animation-delay: 0.52s; }

@keyframes about-rise {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>