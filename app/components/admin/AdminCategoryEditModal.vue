<script setup lang="ts">
import type { Category } from '~/composables/useCategory';
import { useAdminCategoryEditModal } from '~/composables/useAdminCategoryEditModal';

const props = defineProps<{
  show: boolean;
  category: Category | null;
}>();

const emit = defineEmits<{
  (event: 'close'): void;
  (event: 'submit', data: { name: string; slug: string; status: 'Active' | 'Inactive' }): void;
}>();

const { formData } = useAdminCategoryEditModal(props);
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="props.show && props.category"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md"
        style="font-family: 'Nunito Sans', sans-serif"
        @click.self="$emit('close')"
      >
        <!-- Card -->
        <div
          class="bg-white rounded-2xl shadow-[0_32px_64px_-12px_rgba(0,0,0,0.25)] w-full max-w-xs overflow-hidden
                 ring-1 ring-black/6"
          @click.stop
        >
          <!-- Header -->
          <div class="px-6 pt-6 pb-5 flex items-center justify-between border-b border-gray-100">
            <div class="flex items-center gap-3">
              <span class="flex items-center justify-center w-8 h-8 rounded-lg bg-amber-50 ring-1 ring-amber-200/60">
                <Icon name="mdi:pencil" class="w-4 h-4 text-amber-500" />
              </span>
              <h2 class="text-sm font-semibold text-gray-900 tracking-tight">Edit Category</h2>
            </div>
            <button
              type="button"
              class="group p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100
                     transition-all duration-150 active:scale-90"
              @click="$emit('close')"
            >
              <Icon name="mdi:close" class="w-4 h-4 transition-transform duration-150 group-hover:rotate-90" />
            </button>
          </div>

          <!-- Form -->
          <form @submit.prevent="$emit('submit', formData)" class="p-6 space-y-5">
            <!-- Name -->
            <div class="group">
              <label class="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">
                Category Name <span class="text-red-400">*</span>
              </label>
              <input
                v-model="formData.name"
                type="text"
                placeholder="e.g. Seafood"
                class="w-full px-3.5 py-2.5 text-sm text-gray-900 bg-gray-50 border border-gray-200 rounded-xl
                       placeholder:text-gray-300 outline-none
                       focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20
                       hover:border-gray-300 transition-all duration-200"
              />
            </div>

            <!-- Slug -->
            <div>
              <label class="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">
                Slug <span class="text-gray-400 normal-case font-normal text-xs tracking-normal">(optional)</span>
              </label>
              <input
                v-model="formData.slug"
                type="text"
                placeholder="e.g. seafood"
                class="w-full px-3.5 py-2.5 text-sm text-gray-900 bg-gray-50 border border-gray-200 rounded-xl
                       placeholder:text-gray-300 outline-none
                       focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20
                       hover:border-gray-300 transition-all duration-200"
              />
              <p class="text-[11px] text-gray-400 mt-1.5 leading-relaxed">Auto-generated from name if left empty</p>
            </div>

            <!-- Status -->
            <div>
              <label class="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">
                Status <span class="text-red-400">*</span>
              </label>
              <select
                v-model="formData.status"
                class="w-full px-3.5 py-2.5 text-sm text-gray-900 bg-gray-50 border border-gray-200 rounded-xl
                       outline-none cursor-pointer appearance-none
                       focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20
                       hover:border-gray-300 transition-all duration-200"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <!-- Actions -->
            <div class="flex items-center gap-2.5 justify-end pt-1">
              <button
                type="button"
                class="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-xl
                       hover:bg-gray-50 hover:border-gray-300 transition-all duration-150 active:scale-95"
                @click="$emit('close')"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="group relative px-4 py-2 text-sm font-semibold text-white bg-amber-500 rounded-xl
                       shadow-[0_0_0_0_rgba(245,158,11,0)] hover:shadow-[0_0_16px_4px_rgba(245,158,11,0.30)]
                       transition-all duration-300 flex items-center gap-2 overflow-hidden active:scale-95"
              >
                <span class="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700
                             bg-linear-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
                <Icon name="mdi:pencil" class="w-3.5 h-3.5" />
                Update Category
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active {
  transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.modal-leave-active {
  transition: opacity 0.2s ease, transform 0.15s ease-in;
}
.modal-enter-from {
  opacity: 0;
  transform: scale(0.94) translateY(8px);
}
.modal-leave-to {
  opacity: 0;
  transform: scale(0.97) translateY(4px);
}
</style>