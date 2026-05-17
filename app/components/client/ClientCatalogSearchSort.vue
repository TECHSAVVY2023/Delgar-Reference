

<template>
  <div class="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
    <!-- Mobile Filters Button -->
    <button
      type="button"
      class="lg:hidden px-3 py-2 border border-gray-300 rounded-lg text-gray-700 text-sm font-medium hover:bg-gray-50 transition flex items-center gap-2"
      aria-label="Open filters menu"
      @click="emit('open-filters')"
    >
      <Icon name="mdi:filter-menu" class="w-5 h-5" />
      {{ filtersLabel }}
    </button>

    <!-- Search & Category Section -->
    <div class="flex-1 relative w-full sm:w-auto min-w-0">
      <div class="flex flex-wrap gap-2 items-center">
        <!-- Category Select -->
        <select
          :value="selectedCategory"
          class="w-full sm:w-auto min-w-0 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 transition text-sm"
          :style="{ '--tw-ring-color': BRAND_COLOR } as any"
          aria-label="Select product category"
          @change="handleCategoryChange"
        >
         
          <option v-for="cat in categories" :key="cat.name" :value="cat.name">
            {{ cat.name }} ({{ cat.count }})
          </option>
        </select>

        <!-- Search Input -->
        <input
          :value="searchQuery"
          type="text"
          :placeholder="searchPlaceholder"
          class="flex-1 min-w-0 w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 transition text-sm"
          :style="{ '--tw-ring-color': BRAND_COLOR } as any"
          aria-label="Search products"
          @input="handleSearchInput"
          @keydown.enter="emit('search')"
        />

        <!-- Search Button -->
        <button
          type="button"
          class="px-3 py-2 text-white rounded-lg text-sm transition"
          :style="{ backgroundColor: BRAND_COLOR }"
          aria-label="Search products"
          @mouseenter="handleSearchButtonHoverIn"
          @mouseleave="handleSearchButtonHoverOut"
          @click="emit('search')"
        >
          <Icon name="mdi:magnify" class="w-5 h-5" />
        </button>
      </div>
    </div>

    <!-- Compare Button -->
    <button
      type="button"
      class="flex items-center gap-2 text-sm font-medium hover:opacity-80 transition whitespace-nowrap px-3 py-2 rounded-lg"
      :style="{ color: BRAND_COLOR }"
      aria-label="Compare selected products"
      @click="emit('compare')"
    >
      <Icon name="mdi:compare" class="w-5 h-5" />
      {{ compareLabel }}
    </button>
  </div>
</template>

<script setup lang="ts">
/**
 * Catalog Search & Sort Bar
 * Header component for product search, category filtering, and comparison
 * Responsive: Single column on mobile, row layout on tablet+
 */

// Design constants
const BRAND_COLOR = '#8B0101';
const BRAND_DARK = '#6B0001';

interface CatalogCategory {
  name: string;
  count: number;
  icon: string;
}

const props = defineProps<{
  allCategoriesOption: string;
  searchPlaceholder: string;
  filtersLabel: string;
  compareLabel: string;
  searchQuery: string;
  categories: CatalogCategory[];
  selectedCategory: string;
}>();

const emit = defineEmits<{
  "update:searchQuery": [value: string];
  "update:selectedCategory": [value: string];
  "open-filters": [];
  compare: [];
  search: [];
}>();

/**
 * Handle search input change
 */
function handleSearchInput(event: Event) {
  const input = event.target as HTMLInputElement;
  emit('update:searchQuery', input?.value ?? '');
}

/**
 * Handle category selection change
 */
function handleCategoryChange(event: Event) {
  const select = event.target as HTMLSelectElement;
  emit('update:selectedCategory', select?.value ?? '');
}

/**
 * Handle search button hover - change background color
 */
function handleSearchButtonHoverIn(event: MouseEvent) {
  const button = event.currentTarget as HTMLButtonElement;
  if (button) button.style.backgroundColor = BRAND_DARK;
}

/**
 * Handle search button hover out - reset background color
 */
function handleSearchButtonHoverOut(event: MouseEvent) {
  const button = event.currentTarget as HTMLButtonElement;
  if (button) button.style.backgroundColor = BRAND_COLOR;
}
</script>