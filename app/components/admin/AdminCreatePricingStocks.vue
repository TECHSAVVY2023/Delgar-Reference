<script setup lang="ts">
import type { ProductFormData } from "~/composables/useCreateProduct";
import { SECTION_HEADERS } from "~/composables/constants/product";
import { useAdminCreatePricingStocks } from '~/composables/useAdminCreatePricingStocks';

const props = defineProps<{
  formData: ProductFormData;
  units: string[];
  showStockFields?: boolean;
}>();

const { showStock } = useAdminCreatePricingStocks(props);
</script>

<template>
  <div class="group relative bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-500 overflow-hidden">
    <div class="absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r from-amber-300 via-amber-400 to-amber-300 opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

    <div class="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 md:px-7 py-4 sm:py-5 border-b border-gray-100/80 bg-linear-to-r from-amber-50/60 to-transparent">
      <div class="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-amber-100/80 ring-1 ring-amber-200/60 transition-transform duration-300 group-hover:scale-110 shrink-0">
        <Icon name="mdi:shopping-outline" class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500" />
      </div>
      <h2 class="text-xs sm:text-sm font-semibold tracking-wide text-gray-700 uppercase">{{ SECTION_HEADERS.PRICING_STOCKS }}</h2>
    </div>

    <div class="px-4 sm:px-6 md:px-7 py-4 sm:py-5 md:py-6 space-y-4 sm:space-y-5">

      <!-- Pricing -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div
          v-if="props.formData.sellingType === 'Retail' || props.formData.sellingType === 'Both'"
          class="space-y-1 sm:space-y-1.5 group/field"
        >
          <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest transition-colors duration-200 group-focus-within/field:text-amber-500">
            Retail Price <span class="text-amber-400 ml-0.5">*</span>
          </label>
          <div class="relative">
            <span class="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-xs sm:text-sm font-semibold text-gray-400 pointer-events-none select-none">₱</span>
            <input
              v-model="props.formData.retailPrice"
              type="number"
              step="0.01"
              class="w-full pl-7 sm:pl-8 pr-3 sm:pr-4 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-800 bg-gray-50/80 border border-gray-200 rounded-xl outline-none placeholder-gray-300 transition-all duration-300 hover:border-gray-300 hover:bg-white focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
              aria-label="Retail price"
            />
          </div>
        </div>

        <div
          v-if="props.formData.sellingType === 'Wholesale' || props.formData.sellingType === 'Both'"
          class="space-y-1 sm:space-y-1.5 group/field"
        >
          <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest transition-colors duration-200 group-focus-within/field:text-amber-500">
            Wholesale Price <span class="text-amber-400 ml-0.5">*</span>
          </label>
          <div class="relative">
            <span class="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-xs sm:text-sm font-semibold text-gray-400 pointer-events-none select-none">₱</span>
            <input
              v-model="props.formData.wholesalePrice"
              type="number"
              step="0.01"
              class="w-full pl-7 sm:pl-8 pr-3 sm:pr-4 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-800 bg-gray-50/80 border border-gray-200 rounded-xl outline-none placeholder-gray-300 transition-all duration-300 hover:border-gray-300 hover:bg-white focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
              aria-label="Wholesale price"
            />
          </div>
        </div>
      </div>

      <div v-if="showStock" class="border-t border-gray-100" />

      <!-- Stock Fields -->
      <div v-if="showStock" class="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
        <div class="space-y-1 sm:space-y-1.5 group/field">
          <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest transition-colors duration-200 group-focus-within/field:text-amber-500">
            Quantity <span class="text-amber-400 ml-0.5">*</span>
          </label>
          <input
            v-model="props.formData.quantity"
            type="number"
            class="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-800 bg-gray-50/80 border border-gray-200 rounded-xl outline-none placeholder-gray-300 transition-all duration-300 hover:border-gray-300 hover:bg-white focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
            aria-label="Stock quantity"
          />
        </div>
        <div class="space-y-1 sm:space-y-1.5 group/field">
          <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest transition-colors duration-200 group-focus-within/field:text-amber-500">
            Threshold <span class="text-amber-400 ml-0.5">*</span>
          </label>
          <input
            v-model="props.formData.threshold"
            type="number"
            class="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-800 bg-gray-50/80 border border-gray-200 rounded-xl outline-none placeholder-gray-300 transition-all duration-300 hover:border-gray-300 hover:bg-white focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
            aria-label="Stock threshold"
          />
        </div>
        <div class="space-y-1 sm:space-y-1.5 group/field">
          <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest transition-colors duration-200 group-focus-within/field:text-amber-500">
            Stock Status
          </label>
          <select
            v-model="props.formData.status"
            class="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-800 bg-gray-50/80 border border-gray-200 rounded-xl outline-none transition-all duration-300 hover:border-gray-300 hover:bg-white focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-100 appearance-none cursor-pointer"
            aria-label="Stock status"
          >
            <option :value="true">In Stock</option>
            <option :value="false">Out of Stock</option>
          </select>
        </div>
      </div>
    </div>
  </div>
</template>