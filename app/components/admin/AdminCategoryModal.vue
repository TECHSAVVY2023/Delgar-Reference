<script setup lang="ts">
import type { Category } from '~/composables/useCategory';
import { useAdminCategoryModal } from '~/composables/useAdminCategoryModal';

const props = defineProps<{
  show: boolean;
  mode: 'add' | 'edit';
  category?: Category | null;
}>();

const emit = defineEmits<{
  (event: 'close'): void;
  (event: 'submit', data: { name: string; slug: string; status: 'Active' | 'Inactive'; image?: string; imageFile?: File | null }): void;
}>();

const {
  formData,
  selectedImage,
  imagePreview,
  validationErrorMessage,
  modalTitle,
  submitButtonText,
  submitButtonIcon,
  headerIcon,
  onImageChange,
  handleSubmit,
  MODAL_CONFIG,
  STATUS_OPTIONS,
  IMAGE_UPLOAD_CONFIG
} = useAdminCategoryModal(props, emit);
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="props.show && (props.mode === 'add' || props.category)"
        class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-md"
        style="font-family: 'Nunito Sans', sans-serif"
        @click.self="$emit('close')"
      >
        <div
          class="bg-white rounded-2xl shadow-[0_32px_64px_-12px_rgba(0,0,0,0.25)] w-full max-w-[90vw] sm:max-w-xs overflow-hidden ring-1 ring-black/6"
          @click.stop
        >
          <div class="h-0.5 w-full bg-linear-to-r from-amber-400 via-amber-500 to-amber-300" />

          <!-- Header -->
          <div class="px-4 sm:px-6 pt-4 sm:pt-5 pb-3 sm:pb-4 flex items-center justify-between border-b border-gray-100">
            <div class="flex items-center gap-2 sm:gap-3">
              <span class="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-amber-50 ring-1 ring-amber-200/60 flex-shrink-0">
                <Icon :name="headerIcon" class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500" />
              </span>
              <h2 class="text-xs sm:text-sm font-semibold text-gray-900 tracking-tight">{{ modalTitle }}</h2>
            </div>
            <button
              type="button"
              class="group p-1 sm:p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all duration-150 active:scale-90"
              @click="$emit('close')"
              aria-label="Close modal"
            >
              <Icon name="mdi:close" class="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:rotate-90" />
            </button>
          </div>

          <!-- Form -->
          <form @submit.prevent="handleSubmit" class="px-4 sm:px-6 py-4 sm:py-5 space-y-4 sm:space-y-5">
            <!-- Error -->
            <Transition name="error">
              <div v-if="validationErrorMessage" class="flex items-start gap-2 sm:gap-2.5 p-2.5 sm:p-3 bg-red-50 border border-red-100 rounded-xl">
                <Icon name="mdi:alert-circle" class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-400 mt-0.5 shrink-0" />
                <p class="text-[11px] sm:text-xs text-red-600 leading-relaxed">{{ validationErrorMessage }}</p>
              </div>
            </Transition>

            <!-- Name -->
            <div>
              <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5 sm:mb-2">
                Category Name <span class="text-red-400">*</span>
              </label>
              <input
                v-model="formData.name"
                type="text"
                placeholder="e.g. Seafood"
                aria-label="Category name"
                class="w-full px-3 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-900 bg-gray-50 border border-gray-200 rounded-xl placeholder:text-gray-300 outline-none focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 hover:border-gray-300 transition-all duration-200"
              />
            </div>

            <!-- Slug -->
            <div>
              <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5 sm:mb-2">
                Slug <span class="normal-case font-normal text-gray-400 text-[10px] sm:text-[11px] tracking-normal ml-1">(optional)</span>
              </label>
              <input
                v-model="formData.slug"
                type="text"
                placeholder="e.g. seafood"
                aria-label="Category slug"
                class="w-full px-3 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-900 bg-gray-50 border border-gray-200 rounded-xl placeholder:text-gray-300 outline-none focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 hover:border-gray-300 transition-all duration-200"
              />
              <p class="text-[10px] sm:text-[11px] text-gray-400 mt-1 sm:mt-1.5">Auto-generated from name if left empty</p>
            </div>

            <!-- Status -->
            <div>
              <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5 sm:mb-2">
                Status <span class="text-red-400">*</span>
              </label>
              <div class="relative">
                <select
                  v-model="formData.status"
                  aria-label="Category status"
                  class="w-full px-3 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-900 bg-gray-50 border border-gray-200 rounded-xl outline-none cursor-pointer appearance-none focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 hover:border-gray-300 transition-all duration-200"
                >
                  <option v-for="option in STATUS_OPTIONS.filter((s) => s !== 'All')" :key="option" :value="option">{{ option }}</option>
                </select>
                <Icon name="mdi:chevron-down" class="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <!-- Image (Add or Edit) -->
            <div>
              <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5 sm:mb-2">
                Image <span class="normal-case font-normal text-gray-400 text-[10px] sm:text-[11px] tracking-normal ml-1">(optional)</span>
              </label>
              <label class="group flex flex-col items-center justify-center w-full h-20 sm:h-24 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer bg-gray-50 hover:bg-amber-50/40 hover:border-amber-300 transition-all duration-200 overflow-hidden relative">
                <template v-if="imagePreview">
                  <img :src="imagePreview" class="h-full w-full object-cover" alt="Preview" />
                  <div class="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                    <Icon name="mdi:pencil" class="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                </template>
                <template v-else>
                  <Icon name="mdi:cloud-upload-outline" class="w-6 h-6 sm:w-7 sm:h-7 text-gray-300 group-hover:text-amber-400 transition-colors duration-200 mb-0.5 sm:mb-1" />
                  <span class="text-[10px] sm:text-xs text-gray-400 group-hover:text-amber-500 transition-colors duration-200">Click to upload image</span>
                </template>
                <input type="file" :accept="IMAGE_UPLOAD_CONFIG.ACCEPTED_TYPES" class="hidden" @change="onImageChange" aria-label="Category image" />
              </label>
              <p class="text-[10px] sm:text-[11px] text-gray-400 mt-1 sm:mt-1.5">{{ IMAGE_UPLOAD_CONFIG.HELP_TEXT }}</p>
            </div>

            <!-- Actions -->
            <div class="flex items-center gap-2 sm:gap-2.5 justify-end pt-0.5 sm:pt-1">
              <button
                type="button"
                class="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all duration-150 active:scale-95"
                @click="$emit('close')"
              >
                {{ MODAL_CONFIG.CANCEL_BUTTON_TEXT }}
              </button>
              <button
                type="submit"
                class="group relative px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-white bg-amber-500 rounded-xl shadow-[0_0_0_0_rgba(245,158,11,0)] hover:shadow-[0_0_16px_4px_rgba(245,158,11,0.30)] transition-all duration-300 flex items-center gap-1.5 sm:gap-2 overflow-hidden active:scale-95"
              >
                <span class="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-linear-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
                <Icon :name="submitButtonIcon" class="w-3 h-3 sm:w-3.5 sm:h-3.5 relative" />
                <span class="relative">{{ submitButtonText }}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active { transition: opacity 0.25s ease, transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1); }
.modal-leave-active { transition: opacity 0.18s ease, transform 0.15s ease-in; }
.modal-enter-from { opacity: 0; transform: scale(0.93) translateY(10px); }
.modal-leave-to { opacity: 0; transform: scale(0.97) translateY(4px); }
.error-enter-active { transition: opacity 0.2s ease, transform 0.2s ease, max-height 0.25s ease; }
.error-leave-active { transition: opacity 0.15s ease, max-height 0.2s ease; }
.error-enter-from { opacity: 0; transform: translateY(-4px); max-height: 0; }
.error-leave-to { opacity: 0; max-height: 0; }
</style>