<script setup lang="ts">
/**
 * Story Section Component
 * Highlights company narrative with statistics and achievement metrics
 * Features glassmorphism design with gradient accents
 */

// ==================== Design Constants ====================
// Brand colors
const BRAND_COLOR = '#8B0101';
const BRAND_COLOR_LIGHT = '#FAF9F6';
const STAT_ACCENT_COLOR = '#FFEAEA';  // Light red for stat cards

// Layout dimensions
const CONTAINER_ROUNDED = 'rounded-[2.5rem]';
const CONTAINER_PADDING = 'p-12 md:p-16';
const BLUR_CIRCLE_SIZE = 'w-64 h-64';
const BLUR_OFFSET = '-top-20 -left-20';

// Spacing
const SECTION_GAP = 'gap-12';
const LABEL_MARGIN = 'mb-2';
const TITLE_MARGIN = 'mb-10';
const STAT_LABEL_MARGIN = 'mb-1';
const STAT_CARD_PADDING = 'p-6';
const STAT_CARD_ROUNDED = 'rounded-2xl';

// ==================== Type Definitions ====================
/**
 * Statistic data structure
 * @interface Stat
 * @property {string} value - Numeric or text value to display
 * @property {string} label - Description of the statistic
 */
interface Stat {
  value: string;
  label: string;
}

// ==================== Props ====================
/**
 * Story Section Props
 * @param {string} sectionLabel - Section identifier text (e.g., "Our Philosophy")
 * @param {string} title - Main headline for the story section
 * @param {string[]} paragraphs - Array of paragraph text blocks
 * @param {Stat[]} stats - Statistics to display in right column
 */
defineProps<{
  sectionLabel: string;
  title: string;
  paragraphs: string[];
  stats: Stat[];
}>();
</script>

<template>
  <!-- ==================== Story Section ==================== -->
  <section class="relative bg-gradient-to-b from-white via-slate-50 to-white py-24 overflow-hidden">
    <!-- ==================== Decorative Background ==================== -->
    <div class="absolute rounded-full blur-3xl" :style="{ backgroundColor: `${BRAND_COLOR}/0.1`, top: '-5rem', left: '-5rem', width: '16rem', height: '16rem' }" />

    <!-- ==================== Content Container ==================== -->
    <div class="mx-auto px-3 sm:px-4 lg:px-6" :style="{ maxWidth: '96rem' }">
      <!-- ==================== Glassmorphism Card ==================== -->
      <div class="relative bg-white/70 backdrop-blur-xl shadow-2xl ring-1 ring-slate-200 overflow-hidden" :class="CONTAINER_ROUNDED">
        <!-- Gradient overlay for depth -->
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.85),transparent_65%)]" />
        
        <!-- Content wrapper -->
        <div class="relative" :class="CONTAINER_PADDING">
          <!-- ==================== Header ==================== -->
          <div class="flex items-center gap-3" :class="LABEL_MARGIN">
            <div class="w-2 h-10 rounded-md" :style="{ backgroundColor: BRAND_COLOR }" />
            <span class="font-semibold text-xl" :style="{ color: BRAND_COLOR }">{{ sectionLabel }}</span>
          </div>
          
          <h2 class="text-4xl font-bold text-slate-900 max-w-2xl" :class="TITLE_MARGIN">
            {{ title }}
          </h2>

          <!-- ==================== Content Grid ==================== -->
          <div class="grid grid-cols-1 lg:grid-cols-3" :class="SECTION_GAP">
            <!-- Left: Paragraphs -->
            <div class="lg:col-span-2 space-y-6 text-slate-600 leading-relaxed">
              <p v-for="(para, i) in paragraphs" :key="i" class="text-base sm:text-lg">
                {{ para }}
              </p>
            </div>

            <!-- Right: Statistics -->
            <div class="flex flex-col gap-6">
              <div
                v-for="stat in stats"
                :key="stat.label"
                :class="[STAT_CARD_PADDING, STAT_CARD_ROUNDED, 'flex-1 text-center lg:text-left border border-white/60 shadow-lg']"
                :style="{ backgroundImage: `linear-gradient(to bottom right, white, ${STAT_ACCENT_COLOR}, white)` }"
              >
                <p :class="['text-3xl sm:text-4xl font-bold', STAT_LABEL_MARGIN]" :style="{ color: BRAND_COLOR }">{{ stat.value }}</p>
                <p class="text-sm font-medium text-slate-600">{{ stat.label }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/**
 * Story section responsive styling
 * Glassmorphism card with premium gradient effects
 */

/* Maintain consistent spacing and alignment */
@media (max-width: 1024px) {
  .stat-card {
    text-align: center;
  }
}

@media (min-width: 1024px) {
  .stat-card {
    text-align: left;
  }
}
</style>
