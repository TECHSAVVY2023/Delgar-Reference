<script setup lang="ts">
/**
 * About Us Hero Component
 * Premium hero section with split layout: text on left, circular image on right
 * Features decorative gradient background and responsive design
 */

// ==================== Design Constants ====================
// Brand colors
const BRAND_COLOR = '#8B0101';
const BRAND_COLOR_DARK = '#B20000';
const BRAND_COLOR_LIGHT = '#FAF9F6';

// Layout dimensions
const HERO_MIN_HEIGHT_MOBILE = '70vh';
const HERO_MIN_HEIGHT_TABLET = '75vh';
const CIRCLE_MIN_HEIGHT_MOBILE = '44vh';

// Circle sizing
const CIRCLE_SIZE_MOBILE = 'min(58vw, 260px)';
const CIRCLE_SIZE_TABLET = 'min(48vw, 420px)';
const CIRCLE_MARGIN_TABLET = '-ml-10';
const CIRCLE_MARGIN_LARGE = '-ml-14';

// Border sizing
const CIRCLE_BORDER_MOBILE = 'border-8';
const CIRCLE_BORDER_TABLET = 'md:border-14';

// ==================== Props ====================
/**
 * Hero Section Props
 * @param {string} title - Main headline text
 * @param {string} subtitle - Supporting subtitle text
 * @param {string} image - Image URL for circular display
 * @param {string} imageAlt - Alt text for accessibility
 */
defineProps<{
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
}>();

// ==================== Event Handlers ====================
/**
 * Handle secondary CTA button hover - add subtle background tint
 */
function handleContactHoverEnter(event: MouseEvent): void {
  const target = event.currentTarget as HTMLElement;
  if (target) {
    target.style.backgroundColor = `${BRAND_COLOR}10`;
  }
}

/**
 * Reset secondary CTA button background on hover exit
 */
function handleContactHoverLeave(event: MouseEvent): void {
  const target = event.currentTarget as HTMLElement;
  if (target) {
    target.style.backgroundColor = 'transparent';
  }
}
</script>

<template>
  <section
    :style="{ minHeight: HERO_MIN_HEIGHT_MOBILE, '--md-min-height': HERO_MIN_HEIGHT_TABLET } as any"
    class="relative flex flex-col md:flex-row overflow-hidden w-full md:min-h-[75vh]"
  >
    <!-- ==================== Decorative Gradients Background ==================== -->
    <div class="absolute inset-0 pointer-events-none overflow-hidden">
      <!-- Brand color blur circles -->
      <div class="absolute -top-20 -left-24 w-72 h-72 rounded-full blur-3xl" :style="{ backgroundColor: `${BRAND_COLOR}/0.2` }" />
      <div class="absolute -bottom-24 -right-28 w-96 h-96 rounded-full blur-3xl" :style="{ backgroundColor: `${BRAND_COLOR}/0.1` }" />
      <!-- Radial gradient overlay -->
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.9),transparent_65%)]" />
    </div>

    <!-- ==================== Left Panel: Hero Content ==================== -->
    <div
      class="relative hero-left flex-1 flex items-center py-20 md:py-24 pr-5 sm:pr-6 lg:pr-8 xl:pr-12 pl-[max(1.25rem,calc((100vw-96rem)/2+1.25rem))] sm:pl-[max(1.5rem,calc((100vw-96rem)/2+1.5rem))] lg:pl-[max(2rem,calc((100vw-96rem)/2+2rem))] xl:pl-[max(3rem,calc((100vw-96rem)/2+3rem))]"
      :style="{ backgroundColor: BRAND_COLOR_LIGHT }"
    >
      <div class="max-w-xl space-y-6 text-left">
        <!-- Section label with accent bar -->
        <div class="flex items-center gap-3 mb-2">
          <div class="w-2 h-10 rounded-md" :style="{ backgroundColor: BRAND_COLOR }" />
          <span class="font-semibold text-sm uppercase tracking-widest" :style="{ color: BRAND_COLOR }">Who we are</span>
        </div>

        <!-- Main headline -->
        <h1 class="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 leading-tight tracking-tight">
          {{ title }}
        </h1>

        <!-- Subtitle -->
        <p class="text-base sm:text-lg text-slate-600 leading-relaxed">
          {{ subtitle }}
        </p>

        <!-- CTA Buttons -->
        <div class="flex flex-wrap gap-4 pt-6">
          <!-- Primary CTA: Explore products -->
          <NuxtLink
            to="/client/landing"
            class="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-semibold shadow-lg hover:shadow-xl transition"
            :style="{ backgroundImage: `linear-gradient(to right, ${BRAND_COLOR}, ${BRAND_COLOR_DARK})` }"
          >
            Explore products
            <span aria-hidden="true">→</span>
          </NuxtLink>

          <!-- Secondary CTA: Contact us -->
          <NuxtLink
            to="/client/landing#contact"
            class="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition"
            :style="{
              borderColor: BRAND_COLOR,
              color: BRAND_COLOR,
              borderWidth: '1px'
            }"
            @mouseenter="handleContactHoverEnter"
            @mouseleave="handleContactHoverLeave"
          >
            Contact us
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- ==================== Right Panel: Hero Image ==================== -->
    <div
      class="relative hero-right flex-1 flex items-center justify-center md:justify-end overflow-hidden md:min-h-0 pl-5 sm:pl-6 lg:pl-8 xl:pl-12 pr-[max(1.25rem,calc((100vw-96rem)/2+1.25rem))] sm:pr-[max(1.5rem,calc((100vw-96rem)/2+1.5rem))] lg:pr-[max(2rem,calc((100vw-96rem)/2+2rem))] xl:pr-[max(3rem,calc((100vw-96rem)/2+3rem))]"
      :style="{ backgroundColor: BRAND_COLOR, minHeight: CIRCLE_MIN_HEIGHT_MOBILE }"
    >
      <!-- Decorative overlays for image panel -->
      <div class="absolute inset-0 opacity-30">
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.25),transparent_70%)]" />
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(0,0,0,0.18),transparent_75%)]" />
      </div>

      <!-- Circular image container -->
      <div
        class="relative z-10 flex items-center justify-center w-full md:max-w-[min(48vw,420px)] md:-ml-10 lg:-ml-14"
        :style="{ maxWidth: CIRCLE_SIZE_MOBILE, aspectRatio: '1' }"
      >
        <div
          class="w-full h-full rounded-full border-8 md:border-14 bg-white/20 backdrop-blur-xl shadow-2xl flex items-center justify-center p-4 md:p-6"
          :style="{ borderColor: 'rgba(255,255,255,0.7)' }"
        >
          <img
            :src="image"
            :alt="imageAlt"
            class="w-full h-full object-contain rounded-full"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/**
 * Hero section responsive styling
 * Mobile-first approach with seamless desktop scaling
 */

/* Left panel: light background with premium feel */
.hero-left {
  background: linear-gradient(135deg, rgba(250, 249, 246, 1) 0%, rgba(255, 255, 255, 0.8) 100%);
  transition: background-color 0.3s ease-in-out;
}

/* Right panel: maintains aspect ratio and center alignment */
.hero-right {
  aspect-ratio: auto;
}

/* Smooth transitions for hover states and responsive changes */
@media (prefers-reduced-motion: no-preference) {
  .hero-left,
  .hero-right {
    transition: all 0.3s ease-out;
  }
}

/* Ensure circular image maintains aspect ratio */
img {
  display: block;
  max-width: 100%;
  height: auto;
}
</style>
