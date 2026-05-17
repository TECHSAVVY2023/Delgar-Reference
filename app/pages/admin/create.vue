<template>
  <div class="flex h-screen bg-gray-50" style="font-family: 'Nunito Sans', sans-serif">
    <AdminSidebar />
    <main class="flex-1 flex flex-col overflow-hidden min-w-0">
      <AdminHeader />
      <div class="flex-1 overflow-y-auto bg-gray-50">
        <AdminBreadcrumbs
          :items="[
            { label: 'Dashboard', to: '/admin/admindashboard' },
            { label: 'Products', to: '/admin/products' },
            { label: 'Create Product', active: true },
          ]"
          title="Create Product"
        >
          <template #actions>
            <button
              @click="handleCancel"
              type="button"
              class="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-gray-600 bg-white border border-gray-200 rounded-xl transition-all duration-200 hover:border-gray-300 hover:text-gray-800 hover:shadow-sm active:scale-95"
            >
              <Icon name="mdi:arrow-left" class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span class="hidden sm:inline">{{ BUTTON_LABELS.BACK_TO_PRODUCTS }}</span>
              <span class="sm:hidden">Back</span>
            </button>
          </template>
        </AdminBreadcrumbs>

        <div class="px-4 sm:px-6 md:px-8 py-4 sm:py-6 md:py-8">
          <form @submit.prevent="submitCreateProduct" class="space-y-4 sm:space-y-5">
            <AdminCreateProductInformation
              :formData="formData"
              :categories="productCategories"
              :brands="brands"
              :units="units"
              :sellingTypes="sellingTypes"
              :barcodeSymbologies="barcodeSymbologies"
              @generate-sku="onGenerateSKU"
              @generate-item-code="onGenerateItemCode"
            />

            <AdminCreatePricingStocks
              :formData="formData"
              :units="units"
              :show-stock-fields="true"
            />

            <AdminCreateImages
              :formData="formData"
              @upload-file="handleImageUpload"
            />

            <!-- Action bar -->
            <div class="flex items-center justify-end gap-2 sm:gap-3 pt-1 sm:pt-2 pb-6 sm:pb-8">
              <button
                @click="handleCancel"
                type="button"
                class="px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-gray-600 bg-white border border-gray-200 rounded-xl transition-all duration-200 hover:border-gray-300 hover:text-gray-800 hover:shadow-sm active:scale-95"
              >
                {{ BUTTON_LABELS.CANCEL }}
              </button>
              <button
                type="submit"
                class="px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white bg-amber-400 rounded-xl transition-all duration-200 hover:bg-amber-500 hover:shadow-md hover:shadow-amber-100 active:scale-95"
              >
                {{ BUTTON_LABELS.ADD_PRODUCT }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
</style>

<script setup lang="ts">
import { useAdminCreatePage } from '~/composables/useAdminCreatePage';

const {
  formData,
  productCategories,
  brands,
  units,
  sellingTypes,
  barcodeSymbologies,
  handleCancel,
  BUTTON_LABELS,
  handleImageUpload,
  submitCreateProduct,
  onGenerateSKU,
  onGenerateItemCode
} = useAdminCreatePage();
</script>