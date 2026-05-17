<script setup lang="ts">
import type { ProductFormData } from "~/composables/useCreateProduct";
import {
  SECTION_HEADERS,
  PLACEHOLDERS,
} from "~/composables/constants/product";

const props = defineProps<{
  formData: ProductFormData;
  categories: { id: number; name: string }[];
  brands: string[];
  units: string[];
  sellingTypes: string[];
  barcodeSymbologies: string[];
}>();

const emit = defineEmits<{
  (event: "generate-sku"): void;
  (event: "generate-item-code"): void;
}>();
</script>

<template>
  <div class="group relative bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-500 overflow-hidden">
    <div class="absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r from-amber-300 via-amber-400 to-amber-300 opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

    <div class="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 md:px-7 py-4 sm:py-5 border-b border-gray-100/80 bg-linear-to-r from-amber-50/60 to-transparent">
      <div class="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-amber-100/80 ring-1 ring-amber-200/60 transition-transform duration-300 group-hover:scale-110 shrink-0">
        <Icon name="mdi:information" class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500" />
      </div>
      <h2 class="text-xs sm:text-sm font-semibold tracking-wide text-gray-700 uppercase">{{ SECTION_HEADERS.PRODUCT_INFO }}</h2>
    </div>

    <div class="px-4 sm:px-6 md:px-7 py-4 sm:py-5 md:py-6 space-y-4 sm:space-y-5">

      <!-- Product Name & Slug -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div class="space-y-1 sm:space-y-1.5 group/field">
          <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest transition-colors duration-200 group-focus-within/field:text-amber-500">
            Product Name <span class="text-amber-400 ml-0.5">*</span>
          </label>
          <input
            v-model="props.formData.productName"
            type="text"
            :placeholder="PLACEHOLDERS.PRODUCT_NAME"
            class="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-800 bg-gray-50/80 border border-gray-200 rounded-xl outline-none placeholder-gray-300 transition-all duration-300 hover:border-gray-300 hover:bg-white focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
            aria-label="Product name"
          />
        </div>
        <div class="space-y-1 sm:space-y-1.5 group/field">
          <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest transition-colors duration-200 group-focus-within/field:text-amber-500">
            Slug <span class="text-amber-400 ml-0.5">*</span>
          </label>
          <input
            v-model="props.formData.slug"
            type="text"
            class="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-800 bg-gray-50/80 border border-gray-200 rounded-xl outline-none placeholder-gray-300 transition-all duration-300 hover:border-gray-300 hover:bg-white focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
            aria-label="Product slug"
          />
        </div>
      </div>

      <!-- SKU & Selling Type -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div class="space-y-1 sm:space-y-1.5 group/field">
          <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest transition-colors duration-200 group-focus-within/field:text-amber-500">
            SKU <span class="text-amber-400 ml-0.5">*</span>
          </label>
          <div class="flex gap-2">
            <input
              v-model="props.formData.sku"
              type="text"
              class="flex-1 min-w-0 px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-800 bg-gray-50/80 border border-gray-200 rounded-xl outline-none placeholder-gray-300 transition-all duration-300 hover:border-gray-300 hover:bg-white focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
              aria-label="SKU"
            />
            <button
              type="button"
              @click="emit('generate-sku')"
              class="px-2.5 sm:px-3.5 py-2 sm:py-2.5 text-[10px] sm:text-xs font-semibold text-amber-600 bg-amber-50 border border-amber-200 rounded-xl whitespace-nowrap transition-all duration-200 hover:bg-amber-100 hover:border-amber-300 hover:shadow-sm active:scale-95"
              aria-label="Generate SKU"
            >
              Generate
            </button>
          </div>
        </div>
        <div class="space-y-1 sm:space-y-1.5 group/field">
          <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest transition-colors duration-200 group-focus-within/field:text-amber-500">
            Selling Type <span class="text-amber-400 ml-0.5">*</span>
          </label>
          <select
            v-model="props.formData.sellingType"
            class="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-800 bg-gray-50/80 border border-gray-200 rounded-xl outline-none transition-all duration-300 hover:border-gray-300 hover:bg-white focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-100 appearance-none cursor-pointer"
            aria-label="Selling type"
          >
            <option value="">Select</option>
            <option v-for="type in props.sellingTypes" :key="type" :value="type">{{ type }}</option>
          </select>
        </div>
      </div>

      <!-- Category & Unit -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div class="space-y-1 sm:space-y-1.5 group/field">
          <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest transition-colors duration-200 group-focus-within/field:text-amber-500">
            Category <span class="text-amber-400 ml-0.5">*</span>
          </label>
          <select
            v-model="props.formData.categoryId"
            class="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-800 bg-gray-50/80 border border-gray-200 rounded-xl outline-none transition-all duration-300 hover:border-gray-300 hover:bg-white focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-100 appearance-none cursor-pointer"
            aria-label="Category"
          >
            <option :value="null">Select</option>
            <option v-for="cat in props.categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
          </select>
        </div>
        <div class="space-y-1 sm:space-y-1.5 group/field">
          <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest transition-colors duration-200 group-focus-within/field:text-amber-500">
            Unit <span class="text-amber-400 ml-0.5">*</span>
          </label>
          <select
            v-model="props.formData.unit"
            class="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-800 bg-gray-50/80 border border-gray-200 rounded-xl outline-none transition-all duration-300 hover:border-gray-300 hover:bg-white focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-100 appearance-none cursor-pointer"
            aria-label="Unit"
          >
            <option value="">Select</option>
            <option v-for="unit in props.units" :key="unit" :value="unit">{{ unit }}</option>
          </select>
        </div>
      </div>

      <!-- Brand & Expiry Date -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div class="space-y-1 sm:space-y-1.5 group/field">
          <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest transition-colors duration-200 group-focus-within/field:text-amber-500">
            Brand
          </label>
          <input
            v-model="props.formData.brand"
            type="text"
            class="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-800 bg-gray-50/80 border border-gray-200 rounded-xl outline-none placeholder-gray-300 transition-all duration-300 hover:border-gray-300 hover:bg-white focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
            aria-label="Brand"
          />
        </div>
        <div class="space-y-1 sm:space-y-1.5 group/field">
          <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest transition-colors duration-200 group-focus-within/field:text-amber-500">
            Expiry Date
          </label>
          <input
            v-model="props.formData.expDate"
            type="date"
            class="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-800 bg-gray-50/80 border border-gray-200 rounded-xl outline-none transition-all duration-300 hover:border-gray-300 hover:bg-white focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
            aria-label="Expiry date"
          />
        </div>
      </div>

      <!-- Item Code & Barcode Symbology -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div class="space-y-1 sm:space-y-1.5 group/field">
          <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest transition-colors duration-200 group-focus-within/field:text-amber-500">
            Item Code <span class="text-amber-400 ml-0.5">*</span>
          </label>
          <div class="flex gap-2">
            <input
              v-model="props.formData.itemCode"
              type="text"
              class="flex-1 min-w-0 px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-800 bg-gray-50/80 border border-gray-200 rounded-xl outline-none placeholder-gray-300 transition-all duration-300 hover:border-gray-300 hover:bg-white focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
              aria-label="Item code"
            />
            <button
              type="button"
              @click="emit('generate-item-code')"
              class="px-2.5 sm:px-3.5 py-2 sm:py-2.5 text-[10px] sm:text-xs font-semibold text-amber-600 bg-amber-50 border border-amber-200 rounded-xl whitespace-nowrap transition-all duration-200 hover:bg-amber-100 hover:border-amber-300 hover:shadow-sm active:scale-95"
              aria-label="Generate item code"
            >
              Generate
            </button>
          </div>
        </div>
        <div class="space-y-1 sm:space-y-1.5 group/field">
          <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest transition-colors duration-200 group-focus-within/field:text-amber-500">
            Barcode Symbology <span class="text-amber-400 ml-0.5">*</span>
          </label>
          <select
            v-model="props.formData.barcodeSymbology"
            class="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-800 bg-gray-50/80 border border-gray-200 rounded-xl outline-none transition-all duration-300 hover:border-gray-300 hover:bg-white focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-100 appearance-none cursor-pointer"
            aria-label="Barcode symbology"
          >
            <option value="">Select</option>
            <option v-for="sym in props.barcodeSymbologies" :key="sym" :value="sym">{{ sym }}</option>
          </select>
        </div>
      </div>

      <!-- Description -->
      <div class="space-y-1 sm:space-y-1.5 group/field">
        <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest transition-colors duration-200 group-focus-within/field:text-amber-500">
          Description
        </label>
        <textarea
          v-model="props.formData.description"
          class="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-gray-800 bg-gray-50/80 border border-gray-200 rounded-xl outline-none placeholder-gray-300 transition-all duration-300 hover:border-gray-300 hover:bg-white focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-100 resize-none leading-relaxed"
          rows="4"
          :placeholder="PLACEHOLDERS.DESCRIPTION"
          aria-label="Product description"
        />
      </div>
    </div>
  </div>
</template>