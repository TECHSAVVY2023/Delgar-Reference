<template>
  <div class="flex h-screen bg-gray-50" style="font-family: 'Nunito Sans', sans-serif">
    <AdminSidebar />
    <main class="flex-1 flex flex-col overflow-hidden">
      <AdminHeader />
      <div class="flex-1 flex flex-col overflow-hidden bg-gray-50">
        <AdminProductsBreadcrumbs title="Products">
          <template #actions>
            <AdminProductsActions
              @add-product="handleAddProduct"
              @export-pdf="handleExportPDF"
              @export-excel="handleExportExcel"
              @print="handlePrint"
              @refresh="handleRefresh"
            />
          </template>
        </AdminProductsBreadcrumbs>
        <div class="flex-1 flex flex-col overflow-hidden bg-gray-50">
          <div class="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-3 sm:gap-4 mb-3 sm:mb-4 p-4 sm:p-6 lg:p-8">
            <AdminProductsSearchBar v-model="searchQuery" />
            <AdminProductsFilters
              :selectedCategory="selectedCategory"
              :selectedBrand="selectedBrand"
              :expiredFilter="expiredFilter"
              :categories="categories"
              :brands="brands"
              @update:selectedCategory="(value) => (selectedCategory = value)"
              @update:selectedBrand="(value) => (selectedBrand = value)"
              @update:expiredFilter="(value) => (expiredFilter = value)"
            />
          </div>

          <div class="flex-1 overflow-auto px-4 sm:px-6 lg:px-8 pb-4">
            <AdminProductsTable
              :products="paginatedProducts"
              :isProductExpired="isProductExpired"
              @archive="handleArchiveProduct"
              @edit="handleEditProduct"
              @delete="handleDeleteProduct"
              @archive-all="handleArchiveAllProducts"
            />
          </div>

          <div class="px-4 sm:px-6 lg:px-8">
            <AdminProductsPagination
              :currentPage="currentPage"
              :totalPages="totalPages"
              :rowsPerPage="rowsPerPage"
              :visiblePageNumbers="visiblePageNumbers"
              @update:currentPage="(page) => (currentPage = page)"
              @update:rowsPerPage="(rows) => (rowsPerPage = rows)"
            />
          </div>
        </div>
      </div>
    </main>

    <AdminProductsEditModal
      :show="showEditProductModal"
      :edit-form="editForm"
      :stores="stores"
      :category-options="categoryOptions"
      :brand-options="brandOptions"
      :units="units"
      :selling-types="sellingTypes"
      :tax-types="taxTypes"
      :discount-types="discountTypes"
      :barcode-symbologies="barcodeSymbologies"
      @close="closeEditProductModal"
      @submit="handleSubmitEditProduct"
    />
  </div>
</template>

<script setup lang="ts">
import { useAdminProductsPage } from '~/composables/useAdminProductsPage';

const {
  products, categories, brands, stores,
  categoryOptions, brandOptions, units, sellingTypes,
  taxTypes, discountTypes, barcodeSymbologies,
  selectedCategory, selectedBrand, expiredFilter,
  searchQuery, currentPage, rowsPerPage,
  showEditProductModal, editForm,
  filteredProducts, paginatedProducts, totalPages, visiblePageNumbers,
  isProductExpired, openEditProduct, closeEditProductModal,
  submitEditProduct, archiveProduct, deleteProductAction, archiveProducts,
  handleAddProduct, handleExportPDF, handleExportExcel,
  handlePrint, handleRefresh, handleEditProduct,
  handleArchiveProduct, handleArchiveAllProducts,
  handleDeleteProduct, handleSubmitEditProduct
} = useAdminProductsPage();
</script>