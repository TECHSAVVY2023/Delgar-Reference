<script setup lang="ts">
import type { ProductFormData } from "~/composables/useCreateProduct";
import {
  SECTION_HEADERS,
  IMAGE_UPLOAD_CONFIG,
  ERROR_MESSAGES,
} from "~/composables/constants/product";
import { useAdminCreateImages } from '~/composables/useAdminCreateImages';

const props = defineProps<{
  formData: ProductFormData;
}>();

const emit = defineEmits<{
  (event: "upload-file", file: File): void;
}>();

const { onFileChange } = useAdminCreateImages(emit);
</script>

<template>
  <div class="group relative bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-500 overflow-hidden">
    <div class="absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r from-amber-300 via-amber-400 to-amber-300 opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

    <div class="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 md:px-7 py-4 sm:py-5 border-b border-gray-100/80 bg-linear-to-r from-amber-50/60 to-transparent">
      <div class="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-amber-100/80 ring-1 ring-amber-200/60 transition-transform duration-300 group-hover:scale-110 shrink-0">
        <Icon name="mdi:image" class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500" />
      </div>
      <h2 class="text-xs sm:text-sm font-semibold tracking-wide text-gray-700 uppercase">{{ SECTION_HEADERS.IMAGES }}</h2>
    </div>

    <div class="px-4 sm:px-6 md:px-7 py-4 sm:py-5 md:py-6 space-y-4 sm:space-y-5">
      <!-- Upload row -->
      <div class="flex flex-wrap items-center gap-3 sm:gap-4">
        <input
          id="productImage"
          type="file"
          class="hidden"
          :accept="IMAGE_UPLOAD_CONFIG.ACCEPTED_TYPES"
          @change="onFileChange"
          aria-label="Upload product image"
        />
        <label
          for="productImage"
          class="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white bg-amber-400 rounded-xl cursor-pointer transition-all duration-200 hover:bg-amber-500 hover:shadow-md hover:shadow-amber-100 active:scale-95 select-none"
        >
          <Icon name="mdi:upload" class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          Choose Image
        </label>
        <span class="text-[10px] sm:text-xs text-gray-400 font-medium">
          {{ IMAGE_UPLOAD_CONFIG.HELP_TEXT }}
        </span>
      </div>

      <!-- Preview -->
      <div v-if="props.formData.image" class="flex flex-col items-start gap-2">
        <span class="text-[10px] sm:text-xs font-semibold text-gray-400 uppercase tracking-widest">Preview</span>
        <div class="relative group/preview p-1 bg-linear-to-br from-amber-50 to-gray-50 rounded-2xl border border-gray-100 shadow-sm transition-shadow duration-300 hover:shadow-md inline-flex">
          <img
            :src="props.formData.image"
            alt="Product preview"
            class="w-28 h-28 sm:w-36 sm:h-36 object-cover rounded-xl border border-white shadow-inner"
          />
          <div class="absolute inset-1 rounded-xl bg-white/0 group-hover/preview:bg-white/10 transition-colors duration-300 pointer-events-none" />
        </div>
      </div>

      <p v-else class="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-400">
        <Icon name="mdi:image-off-outline" class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-300" />
        {{ ERROR_MESSAGES.NO_IMAGE }}
      </p>
    </div>
  </div>
</template>