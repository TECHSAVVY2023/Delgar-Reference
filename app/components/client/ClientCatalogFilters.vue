<template>
  <div
    :class="[
      'lg:col-span-1',
      mobileOpen ? 'fixed inset-0 z-40 overflow-y-auto bg-white' : 'hidden lg:block',
    ]"
  >
    <!-- Mobile close -->
    <button
      v-if="mobileOpen"
      type="button"
      aria-label="Close filters"
      class="lg:hidden fixed top-4 right-4 z-50 w-9 h-9 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-full transition"
      @click="emit('close')"
    >
      <Icon name="mdi:close" class="w-5 h-5" />
    </button>

    <div class="space-y-4 p-5 lg:p-0 pt-14 lg:pt-0">

      <!-- ── Categories ── -->
      <div class="relative overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm shadow-gray-100">
        <!-- Top accent bar -->
        <div class="h-0.5 w-full bg-gradient-to-r from-[#8B0101] via-[#8B0101]/40 to-transparent" />

        <div class="p-5">
          <div class="flex items-center gap-2.5 mb-5">
            <span class="h-px w-5 bg-[#8B0101]" />
            <h3 class="text-[11px] font-bold tracking-[0.25em] uppercase text-[#8B0101]">
              {{ filters.categoryTitle }}
            </h3>
          </div>

          <div class="space-y-1">
            <button
              v-for="category in categories"
              :key="category.name"
              type="button"
              :class="[
                'group w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-200',
                selectedCategory === category.name
                  ? 'bg-[#8B0101]/8 border border-[#8B0101]/20'
                  : 'hover:bg-gray-50 border border-transparent',
              ]"
              @click="emit('update:selectedCategory', category.name); emit('close')"
            >
              <span class="flex items-center gap-2.5">
                <span
                  :class="[
                    'w-7 h-7 rounded-lg flex items-center justify-center transition-colors duration-200 overflow-hidden',
                    selectedCategory === category.name ? 'bg-[#8B0101]/10' : 'bg-gray-100 group-hover:bg-gray-200'
                  ]"
                >
                  <img
                    v-if="category.image"
                    :src="category.image"
                    :alt="category.name"
                    class="w-full h-full object-cover"
                  />
                  <Icon
                    v-else
                    :name="category.icon"
                    class="w-4 h-4"
                    :class="selectedCategory === category.name ? 'text-[#8B0101]' : 'text-gray-500'"
                  />
                </span>
                <span
                  class="text-sm font-medium transition-colors duration-200"
                  :class="selectedCategory === category.name ? 'text-[#8B0101]' : 'text-gray-600 group-hover:text-gray-900'"
                >
                  {{ category.name }}
                </span>
              </span>
              <span
                :class="[
                  'text-[10px] font-bold px-2 py-0.5 rounded-full transition-colors duration-200',
                  selectedCategory === category.name
                    ? 'bg-[#8B0101] text-white'
                    : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200'
                ]"
              >
                {{ category.count }}
              </span>
            </button>
          </div>
        </div>
      </div>

      <!-- ── Price Range ── -->
      <div class="relative overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm shadow-gray-100">
        <div class="h-0.5 w-full bg-gradient-to-r from-[#8B0101] via-[#8B0101]/40 to-transparent" />

        <div class="p-5">
          <div class="flex items-center gap-2.5 mb-5">
            <span class="h-px w-5 bg-[#8B0101]" />
            <h3 class="text-[11px] font-bold tracking-[0.25em] uppercase text-[#8B0101]">
              {{ filters.priceTitle }}
            </h3>
          </div>

          <!-- Slider track -->
          <div class="relative flex items-center h-8 mb-2">
            <div class="absolute inset-0 flex items-center pointer-events-none" aria-hidden="true">
              <div class="h-1.5 w-full rounded-full" :style="priceSliderGradient" />
            </div>
            <input
              :value="priceRange[0]"
              type="range"
              min="0"
              :max="MAX_PRICE"
              class="price-range-input absolute w-full h-8 appearance-none bg-transparent cursor-pointer z-10"
              @input="handleMinPrice"
            />
            <input
              :value="priceRange[1]"
              type="range"
              min="0"
              :max="MAX_PRICE"
              class="price-range-input absolute w-full h-8 appearance-none bg-transparent cursor-pointer z-10"
              @input="handleMaxPrice"
            />
          </div>

          <!-- Price labels -->
          <div class="flex justify-between items-center mt-4 mb-5">
            <div class="flex flex-col items-start">
              <span class="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-0.5">{{ filters.fromLabel }}</span>
              <span class="text-sm font-bold text-gray-900">₱{{ priceRangeLow }}.00</span>
            </div>
            <div class="h-px flex-1 mx-3 bg-gray-100" />
            <div class="flex flex-col items-end">
              <span class="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-0.5">{{ filters.toLabel }}</span>
              <span class="text-sm font-bold text-gray-900">₱{{ priceRangeHigh }}.00</span>
            </div>
          </div>

          <!-- Apply button -->
          <button
            type="button"
            class="group relative w-full py-2.5 rounded-xl bg-[#8B0101] text-white text-sm font-bold tracking-wide overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-[#8B0101]/25 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
            @click="emit('apply')"
          >
            <span class="absolute inset-0 bg-[#6B0001] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span class="absolute inset-0 -translate-x-full skew-x-[-15deg] bg-gradient-to-r from-transparent via-white/15 to-transparent group-hover:translate-x-[250%] transition-transform duration-500" />
            <Icon name="mdi:arrow-right" class="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:translate-x-0.5" />
            <span class="relative z-10">{{ filters.applyLabel }}</span>
          </button>
        </div>
      </div>

      <!-- ── New Products ── -->
      <div class="relative overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm shadow-gray-100">
        <div class="h-0.5 w-full bg-gradient-to-r from-[#8B0101] via-[#8B0101]/40 to-transparent" />

        <div class="p-5">
          <div class="flex items-center gap-2.5 mb-5">
            <span class="h-px w-5 bg-[#8B0101]" />
            <h3 class="text-[11px] font-bold tracking-[0.25em] uppercase text-[#8B0101]">
              {{ filters.newProductsTitle }}
            </h3>
          </div>

          <div class="space-y-3">
            <div
              v-for="product in normalizedNewProducts"
              :key="product.name"
              class="group relative flex gap-3 p-3 rounded-xl border border-gray-100 cursor-pointer transition-all duration-200 hover:border-[#8B0101]/25 hover:bg-[#8B0101]/[0.02] hover:shadow-sm hover:-translate-y-0.5"
            >
              <!-- Image -->
              <div class="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
                <img
                  :src="product.image"
                  :alt="product.name"
                  class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
              </div>

              <!-- Info -->
              <div class="flex-1 min-w-0">
                <p class="text-sm font-semibold text-gray-900 truncate mb-2 group-hover:text-[#8B0101] transition-colors duration-200">
                  {{ product.name }}
                </p>
                <div class="space-y-1">
                  <div class="flex items-center justify-between">
                    <span class="text-[10px] uppercase tracking-wide text-gray-400 font-semibold">Retail</span>
                    <span class="text-xs font-bold text-[#8B0101]">₱{{ Number(product.retailPrice).toFixed(2) }}</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-[10px] uppercase tracking-wide text-gray-400 font-semibold">Wholesale</span>
                    <span class="text-xs font-bold text-[#8B0101]">₱{{ Number(product.wholesalePrice).toFixed(2) }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
.price-range-input {
  -webkit-appearance: none;
  appearance: none;
  background: transparent;
  height: 2rem;
}
.price-range-input::-webkit-slider-runnable-track {
  background: transparent;
  height: 0.375rem;
}
.price-range-input::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 18px;
  height: 18px;
  margin-top: -6px;
  border-radius: 50%;
  background: #8b0101;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(139,1,1,0.35);
  border: 2px solid white;
  transition: box-shadow 0.2s, transform 0.2s;
}
.price-range-input::-webkit-slider-thumb:hover {
  box-shadow: 0 4px 12px rgba(139,1,1,0.45);
  transform: scale(1.1);
}
.price-range-input::-moz-range-track {
  background: transparent;
  height: 0.375rem;
}
.price-range-input::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #8b0101;
  cursor: pointer;
  border: 2px solid white;
  box-shadow: 0 2px 6px rgba(139,1,1,0.35);
  transition: box-shadow 0.2s, transform 0.2s;
}
.price-range-input::-moz-range-thumb:hover {
  box-shadow: 0 4px 12px rgba(139,1,1,0.45);
  transform: scale(1.1);
}
</style>

<script setup lang="ts">
import { useClientCatalogFilters } from '~/composables/useClientCatalogFilters';

interface CategoryItem {
  name: string;
  count: number;
  icon: string;
  image?: string;
}
interface FilterLabels {
  categoryTitle: string;
  priceTitle: string;
  fromLabel: string;
  toLabel: string;
  applyLabel: string;
  newProductsTitle: string;
}
interface NewProduct {
  name: string;
  retailPrice: number | string;
  wholesalePrice: number | string;
  image: string;
}
interface ImageSection {
  mainImage: string;
}

const props = defineProps<{
  mobileOpen: boolean;
  categories: CategoryItem[];
  filters: FilterLabels;
  newProducts: NewProduct[];
  imageSection: ImageSection;
  selectedCategory: string;
  priceRange: [number, number];
  priceRangeLow: number;
  priceRangeHigh: number;
}>();

const emit = defineEmits<{
  "update:selectedCategory": [value: string];
  "update:priceRange": [value: [number, number]];
  close: [];
  apply: [];
}>();

const {
  MAX_PRICE,
  normalizedNewProducts,
  priceSliderGradient,
  handleMinPrice,
  handleMaxPrice,
  clampPriceRange
} = useClientCatalogFilters(props, emit);
</script>