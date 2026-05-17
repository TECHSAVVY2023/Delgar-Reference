<script setup lang="ts">
import type { ProductFormData } from "~/composables/useCreateProduct";
import { useAdminProductsEditModal } from '~/composables/useAdminProductsEditModal';

type CategoryOption = { id: number; name: string };

const props = defineProps<{
  show: boolean;
  editForm: ProductFormData;
  categoryOptions: CategoryOption[];
  brandOptions: string[];
  units: string[];
  sellingTypes: string[];
  taxTypes: string[];
  discountTypes: string[];
  barcodeSymbologies: string[];
}>();

const emit = defineEmits<{
  (event: "close"): void;
  (event: "submit"): void;
}>();

const { onUploadFile } = useAdminProductsEditModal(props);
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="props.show"
        class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/40 backdrop-blur-sm"
        style="font-family: 'Nunito Sans', sans-serif"
        @click.self="emit('close')"
      >
        <div
          class="bg-white rounded-xl shadow-2xl w-full max-w-lg sm:max-w-2xl lg:max-w-3xl max-h-[95vh] sm:max-h-[90vh] overflow-hidden flex flex-col"
          @click.stop
        >
          <!-- Header -->
          <div class="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200 flex items-center justify-between bg-white shrink-0">
            <h2 class="text-base sm:text-lg font-semibold text-gray-900">Edit Product</h2>
            <button
              type="button"
              class="p-1 text-gray-400 hover:text-gray-600 rounded transition"
              @click="emit('close')"
            >
              <Icon name="mdi:close" class="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          <form @submit.prevent="emit('submit')" class="flex flex-col flex-1 min-h-0 overflow-hidden">
            <div class="p-4 sm:p-6 space-y-4 sm:space-y-6 overflow-y-auto">
              <AdminCreateProductInformation
                :formData="props.editForm"
                :categories="props.categoryOptions"
                :brands="props.brandOptions"
                :units="props.units"
                :sellingTypes="props.sellingTypes"
                :barcodeSymbologies="props.barcodeSymbologies"
              />
              <AdminCreatePricingStocks :formData="props.editForm" :units="props.units" :show-stock-fields="false" />
              <AdminCreateImages :formData="props.editForm" @upload-file="onUploadFile" />
            </div>
            <AdminProductsEditActions @close="emit('close')" />
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>