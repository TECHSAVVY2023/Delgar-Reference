<script setup lang="ts">
/**
 * Trust/Why Us Section Component
 * Displays reasons why customers should trust the brand
 */

interface TrustReason {
  icon: string;
  title: string;
  description: string;
}

defineProps<{
  title: string;
  titleHighlight: string;
  subtitle: string;
  reasons: TrustReason[];
}>();
</script>

<template>
  <section class="relative bg-gray-50 py-20 md:py-28 overflow-hidden">

    <!-- Background decoration -->
    <div class="absolute inset-0 pointer-events-none">
      <!-- Soft radial glow top-right -->
      <div class="absolute -top-32 -right-32 w-125 h-125 rounded-full bg-red-50 blur-3xl opacity-60" />
      <!-- Subtle dot grid -->
      <div
        class="absolute inset-0 opacity-[0.035]"
        style="background-image: radial-gradient(circle, #111 1px, transparent 1px); background-size: 24px 24px;"
      />
    </div>

    <div class="relative max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">

      <!-- ── Heading ─────────────────────────────────────────────── -->
      <div class="max-w-2xl mx-auto mb-16 md:mb-20 text-center">
        <span class="inline-block text-[11px] font-bold tracking-[0.22em] uppercase text-[#8B0101] mb-4">
          Why choose us
        </span>
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight mb-4">
          {{ title }}&nbsp;<span class="text-[#8B0101]">{{ titleHighlight }}</span>
        </h2>
        <p class="text-base text-gray-500 leading-relaxed">
          {{ subtitle }}
        </p>
      </div>

      <!-- ── Cards grid ──────────────────────────────────────────── -->
      <div class="flex flex-wrap justify-center gap-5 lg:gap-6">
        <div
          v-for="(reason, index) in reasons"
          :key="index"
          class="group relative flex flex-col gap-5 rounded-2xl bg-white border border-gray-100 p-6 sm:p-7 shadow-sm hover:shadow-xl hover:shadow-gray-200/80 hover:-translate-y-1 transition-all duration-300 overflow-hidden w-full sm:w-[calc(50%-1.25rem)] lg:w-[calc(33.333%-1.25rem)] will-change-transform"
        >
          <!-- Card number watermark -->
          <span
            class="absolute top-4 right-5 text-5xl font-black text-gray-100 leading-none select-none transition-colors duration-300 group-hover:text-red-50"
            aria-hidden="true"
          >
            {{ String(index + 1).padStart(2, '0') }}
          </span>

          <!-- Icon -->
          <div class="relative w-12 h-12 rounded-xl bg-[#8B0101]/8 flex items-center justify-center transition-all duration-300 group-hover:bg-[#8B0101] group-hover:shadow-lg group-hover:shadow-red-900/25">
            <Icon
              :name="reason.icon"
              class="w-5 h-5 text-[#8B0101] transition-colors duration-300 group-hover:text-white"
            />
          </div>

          <!-- Text -->
          <div class="flex flex-col gap-2 relative">
            <h3 class="text-base font-bold text-gray-900 leading-snug">
              {{ reason.title }}
            </h3>
            <p class="text-sm text-gray-500 leading-relaxed">
              {{ reason.description }}
            </p>
          </div>

          <!-- Bottom accent line -->
          <div class="absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r from-[#8B0101] to-transparent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-400" />
        </div>
      </div>

    </div>
  </section>
</template>