<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

interface TitlePart {
  text: string
  color: string
}

defineProps<{
  titleParts: TitlePart[] | undefined
  intro: string
  ctaLabel: string
}>()

const particles = ref<{ x: number; y: number; size: number; speed: number; opacity: number }[]>([])
const animFrame = ref<number>(0)

onMounted(() => {
  particles.value = Array.from({ length: 18 }, () => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    speed: Math.random() * 0.015 + 0.005,
    opacity: Math.random() * 0.4 + 0.1,
  }))

  const animate = () => {
    particles.value = particles.value.map(p => ({
      ...p,
      y: p.y <= 0 ? 100 : p.y - p.speed,
      opacity: p.y < 10 ? p.y / 10 * (p.opacity) : p.opacity,
    }))
    animFrame.value = requestAnimationFrame(animate)
  }
  animFrame.value = requestAnimationFrame(animate)
})

onUnmounted(() => cancelAnimationFrame(animFrame.value))
</script>

<template>
  <section
    id="home"
    class="relative grid grid-cols-1 md:grid-cols-2 overflow-hidden"
    style="min-height: min(85vh, 980px)"
  >
    <!-- Left: Text Content -->
    <div
      class="relative flex items-center bg-[#FAF9F6] overflow-hidden
             py-14 pr-8 xl:pr-12
             pl-[max(1.25rem,calc((100vw-96rem)/2+1.25rem))]
             sm:pl-[max(1.5rem,calc((100vw-96rem)/2+1.5rem))]
             lg:pl-[max(2rem,calc((100vw-96rem)/2+2rem))]
             xl:pl-[max(3rem,calc((100vw-96rem)/2+3rem))]"
    >
      <!-- Ambient blobs -->
      <div class="pointer-events-none absolute -top-20 -right-10 w-72 h-72 rounded-full bg-[#8B0101]/5" />
      <div class="pointer-events-none absolute bottom-10 left-6 w-36 h-36 rounded-full bg-[#ADD8E6]/20" />

      <div class="relative z-10 max-w-xl space-y-6">
        <!-- Eyebrow -->
        <div class="flex items-center gap-3 animate-fade-in-up">
          <span class="w-8 h-0.5 bg-[#8B0101] inline-block" />
          <span class="text-[11px] font-medium tracking-[0.2em] uppercase text-[#8B0101]">
            Premium Frozen Products
          </span>
        </div>

        <!-- Headline -->
        <h1 class="font-barlow-condensed text-[clamp(2.8rem,5vw,5rem)] font-black leading-[0.93] tracking-tight">
          <span
            class="block animate-slide-up"
            :style="{ color: titleParts?.[0]?.color ?? '#1a1a1a' }"
          >{{ titleParts?.[0]?.text }}</span>
          <span
            class="block animate-slide-up animation-delay-150"
            :style="{ color: titleParts?.[1]?.color ?? '#8B0101' }"
          >{{ titleParts?.[1]?.text }}</span>
          <span
            class="block animate-slide-up animation-delay-300"
            :style="{ color: titleParts?.[2]?.color ?? '#1a1a1a' }"
          >{{ titleParts?.[2]?.text }}</span>
        </h1>

        <!-- Accent rule -->
        <div class="w-12 h-[3px] bg-[#8B0101] origin-left animate-expand-x animation-delay-500" />

        <!-- Intro -->
        <p class="text-sm text-gray-500 font-light leading-relaxed max-w-100 animate-fade-in-up animation-delay-500">
          {{ intro }}
        </p>

        <!-- CTA -->
        <div class="animate-fade-in-up animation-delay-700">
          <NuxtLink
            to="/client/catalog"
            class="group inline-flex items-center gap-2.5 px-7 py-3 bg-[#8B0101] text-white text-sm font-medium tracking-wide rounded-[4px] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(139,1,1,0.35)]"
          >
            {{ ctaLabel }}
            <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Right: Logo + Particles -->
    <div class="relative flex items-center justify-center bg-[#8B0101] overflow-hidden min-h-[50vw] md:min-h-0">
      <!-- Floating particles (JS animated) -->
      <svg class="pointer-events-none absolute inset-0 w-full h-full" aria-hidden="true">
        <circle
          v-for="(p, i) in particles"
          :key="i"
          :cx="`${p.x}%`"
          :cy="`${p.y}%`"
          :r="p.size"
          :fill="`rgba(255,255,255,${p.opacity})`"
        />
      </svg>

      <!-- Background rings -->
      <div class="pointer-events-none absolute inset-0">
        <div class="absolute -top-[10%] -right-[10%] w-[70%] pb-[70%] rounded-full border border-white/6" />
        <div class="absolute top-[5%] right-[5%] w-[55%] pb-[55%] rounded-full border border-white/8" />
        <div class="absolute -bottom-[15%] -left-[10%] w-[60%] pb-[60%] rounded-full bg-black/10" />
      </div>

      <!-- Vertical label -->
      <div class="hidden md:flex absolute left-0 top-0 bottom-0 w-14 items-center justify-center" aria-hidden="true">
        <span class="font-barlow-condensed text-[0.6rem] font-bold tracking-[0.35em] uppercase text-white/20 [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
          FRESHNESS · QUALITY · TRUST ·
        </span>
      </div>

      <!-- Logo with orbit rings -->
      <div class="relative z-10 flex items-center justify-center animate-scale-in animation-delay-300">
        <div class="relative w-[clamp(160px,22vw,260px)] aspect-square">
          <div class="absolute -inset-4 rounded-full border border-white/12 animate-spin-slow" />
          <div class="absolute -inset-7.5 rounded-full border border-dashed border-white/[0.07] animate-spin-reverse" />

          <div class="w-full h-full rounded-full  flex items-center justify-center overflow-hidden shadow-[0_0_0_1px_rgba(255,255,255,0.2),0_30px_80px_rgba(0,0,0,0.3)] animate-float">
            <img
              src="https://fpstorage.sgp1.cdn.digitaloceanspaces.com/www.delgar.store/logo/Delgars%20Logo.png"
              alt="Delgar Frozen Products"
              class="w-[82%] h-[82%] object-contain rounded-full"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>