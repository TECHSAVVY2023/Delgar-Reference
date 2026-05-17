<script setup lang="ts">
/**
 * Values Section Component
 * Displays core company values with icon and description cards
 * Features glassmorphism design with hover effects
 */

// ==================== Design Constants ====================
// Brand colors
const BRAND_COLOR = '#8B0101';
const BRAND_COLOR_DARK = '#B20000';

// Layout dimensions
const CIRCLE_SIZE = 'w-72 h-72';
const CIRCLE_OFFSET = '-top-16 -right-16';
const CONTAINER_PADDING = 'px-3 sm:px-4 lg:px-6';
const CONTAINER_MAX_WIDTH = '96rem';

// Grid and spacing
const GRID_COLS = 'grid-cols-1 md:grid-cols-3';
const GRID_GAP = 'gap-8';
const SECTION_MARGIN_BOTTOM = 'mb-16';
const SECTION_LABEL_MARGIN = 'mb-2';
const TITLE_MARGIN = 'mb-4';

// Card styling
const CARD_PADDING = 'p-8';
const CARD_ROUNDED = 'rounded-3xl';

// Icon styling
const ICON_BOX_SIZE = 'w-14 h-14';
const ICON_BOX_ROUNDED = 'rounded-xl';
const ICON_BOX_MARGIN = 'mb-6';
const ICON_SIZE = 'w-8 h-8';

// ==================== Type Definitions ====================
/**
 * Value item data structure
 * @interface ValueItem
 * @property {string} icon - Icon name from icon library
 * @property {string} title - Value title heading
 * @property {string} description - Value description text
 */
interface ValueItem {
  icon: string;
  title: string;
  description: string;
}

// ==================== Props ====================
/**
 * Values Section Props
 * @param {string} sectionLabel - Section identifier text (e.g., "Our Values")
 * @param {string} title - Main headline for the values section
 * @param {ValueItem[]} items - Array of value items to display
 */
defineProps<{
  sectionLabel: string;
  title: string;
  items: ValueItem[];
}>();
</script>

<template>
  <!-- ==================== Values Section ==================== -->
  <section class="relative bg-linear-to-br from-white via-slate-50 to-white py-24 overflow-hidden">
    <!-- ==================== Decorative Background ==================== -->
    <div class="absolute rounded-full blur-3xl" :class="[CIRCLE_SIZE, CIRCLE_OFFSET]" :style="{ backgroundColor: `${BRAND_COLOR}/0.1` }" />

    <!-- ==================== Content Container ==================== -->
    <div class="mx-auto" :class="CONTAINER_PADDING" :style="{ maxWidth: `${CONTAINER_MAX_WIDTH}` }">
      <!-- ==================== Header ==================== -->
      <div class="text-center" :class="SECTION_MARGIN_BOTTOM">
        <div class="flex items-center justify-center gap-3" :class="SECTION_LABEL_MARGIN">
          <div class="w-2 h-10 rounded-md" :style="{ backgroundColor: BRAND_COLOR }" />
          <span class="font-semibold text-xl" :style="{ color: BRAND_COLOR }">{{ sectionLabel }}</span>
        </div>
        <h2 class="text-4xl font-bold text-slate-900" :class="TITLE_MARGIN">{{ title }}</h2>
      </div>

      <!-- ==================== Values Grid ==================== -->
      <div :class="[GRID_COLS, GRID_GAP, 'grid']">
        <!-- Value Item Card -->
        <div
          v-for="item in items"
          :key="item.title"
          :class="[CARD_PADDING, CARD_ROUNDED, 'group relative overflow-hidden shadow-2xl border border-white/40 bg-white/70 backdrop-blur-xl hover:shadow-2xl transition']"
        >
          <!-- Gradient overlay -->
          <div class="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.7),transparent_55%)]" />
          
          <!-- Content -->
          <div class="relative z-10">
            <!-- Icon Box -->
            <div
              :class="[ICON_BOX_SIZE, ICON_BOX_ROUNDED, ICON_BOX_MARGIN, 'flex items-center justify-center shadow-inner']"
              :style="{ backgroundImage: `linear-gradient(to bottom right, ${BRAND_COLOR}, ${BRAND_COLOR_DARK})` }"
            >
              <Icon :name="item.icon" :class="[ICON_SIZE, 'text-white']" />
            </div>
            
            <!-- Title and Description -->
            <h3 class="text-xl font-bold text-slate-900 mb-3">{{ item.title }}</h3>
            <p class="text-slate-600 leading-relaxed">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/**
 * Values section responsive styling
 * Glassmorphism cards with hover effects
 */

/* Smooth transitions for hover states */
@media (prefers-reduced-motion: no-preference) {
  .group {
    transition: all 0.3s ease-out;
  }
}

/* Ensure cards have consistent height on all breakpoints */
@media (max-width: 768px) {
  .group {
    min-height: auto;
  }
}
</style>
