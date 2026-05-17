<script setup lang="ts">
/**
 * Connect / CTA Section Component
 */

interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

defineProps<{
  title: string;
  subtitle: string;
  socialLinks: SocialLink[];
  backToHomeLabel: string;
  backToHomeHref: string;
  contactLabel: string;
  contactHref: string;
}>();
</script>

<template>
  <section class="relative overflow-hidden bg-white py-24 md:py-32">

    <!-- Background decoration -->
    <div class="absolute inset-0 pointer-events-none">
      <!-- Large centered red glow -->
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-175 h-100 rounded-full bg-[#8B0101] opacity-[0.05] blur-[80px]" />
      <!-- Top rule -->
      <div class="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-red-200 to-transparent" />
      <!-- Dot grid -->
      <div
        class="absolute inset-0 opacity-[0.03]"
        style="background-image: radial-gradient(circle, #8B0101 1px, transparent 1px); background-size: 32px 32px;"
      />
    </div>

    <div class="relative max-w-4xl mx-auto px-5 sm:px-8 text-center">

      <!-- Eyebrow -->
      <span class="inline-block text-[11px] font-bold tracking-[0.22em] uppercase text-[#8B0101] mb-5">
        Stay connected
      </span>

      <!-- Heading -->
      <h2 class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight mb-5">
        {{ title }}
      </h2>

      <!-- Subtitle -->
      <p class="text-base text-gray-500 leading-relaxed max-w-xl mx-auto mb-10">
        {{ subtitle }}
      </p>

      <!-- Social icons -->
      <div class="flex items-center justify-center gap-3 mb-10">
        <a
          v-for="social in socialLinks"
          :key="social.name"
          :href="social.url"
          target="_blank"
          rel="noopener noreferrer"
          class="group w-11 h-11 rounded-2xl border border-gray-200 bg-white flex items-center justify-center text-gray-400 hover:border-[#8B0101] hover:text-[#8B0101] hover:shadow-md hover:shadow-red-900/10 hover:-translate-y-0.5 transition-all duration-200"
          :aria-label="social.name"
        >
          <Icon :name="social.icon" class="w-5 h-5" />
        </a>
      </div>

      <!-- Divider with label -->
      <div class="flex items-center gap-4 max-w-xs mx-auto mb-10">
        <div class="flex-1 h-px bg-gray-200" />
        <span class="text-xs text-gray-400 font-medium uppercase tracking-widest">or</span>
        <div class="flex-1 h-px bg-gray-200" />
      </div>

      <!-- CTA Buttons -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
        <NuxtLink
          :to="backToHomeHref"
          class="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#8B0101] hover:bg-[#6B0001] text-white text-sm font-bold tracking-wide transition-all duration-200 shadow-lg shadow-red-900/25 hover:shadow-xl hover:shadow-red-900/30 active:scale-[0.98]"
        >
          <Icon name="mdi:home" class="w-4 h-4" />
          {{ backToHomeLabel }}
        </NuxtLink>

        <NuxtLink
          :to="contactHref"
          class="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-white border border-gray-200 hover:border-[#8B0101] text-gray-700 hover:text-[#8B0101] text-sm font-bold tracking-wide transition-all duration-200 hover:shadow-md hover:shadow-red-900/10 active:scale-[0.98]"
        >
          <Icon name="mdi:email-outline" class="w-4 h-4" />
          {{ contactLabel }}
        </NuxtLink>
      </div>

      <!-- Footer note -->
      <p class="mt-10 text-xs text-gray-400">
        Looking for something else? Reach out any time — we'd love to chat.
      </p>

    </div>
  </section>
</template>