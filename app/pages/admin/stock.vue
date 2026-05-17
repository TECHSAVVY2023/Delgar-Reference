<template>
  <div class="flex h-screen bg-gray-50" style="font-family: 'Nunito Sans', sans-serif">
    <AdminSidebar />
    <main class="flex-1 flex flex-col overflow-hidden min-w-0">
      <AdminHeader />
      <div class="flex-1 flex flex-col overflow-hidden bg-gray-50">
        <AdminStockTopBar
          :searchQuery="searchQuery"
          :selectedCategory="selectedCategory"
          :stockFilter="stockFilter"
          :categories="categories"
          @update:searchQuery="(value) => (searchQuery = value)"
          @update:selectedCategory="(value) => (selectedCategory = value)"
          @update:stockFilter="(value) => (stockFilter = value)"
          @exportPdf="exportPdf"
          @exportExcel="exportExcel"
          @print="printPage"
          @refresh="refreshPage"
        />

        <div class="flex-1 overflow-auto px-3 sm:px-4 md:px-6 py-3 sm:py-4 md:py-5">
          <AdminStockTable
            :entries="paginatedEntries"
            :isLowStock="isLowStock"
            :highlightSearch="highlightSearch"
            @edit="handleEdit"
          />
        </div>

        <AdminStockPagination
          :currentPage="currentPage"
          :totalPages="totalPages"
          :rowsPerPage="rowsPerPage"
          :visiblePageNumbers="visiblePageNumbers"
          @update:currentPage="(page) => (currentPage = page)"
          @update:rowsPerPage="(rows) => (rowsPerPage = rows)"
        />
      </div>
    </main>

    <AdminStockEditModal
      :show="showEditStockModal"
      :editStockForm="editStockForm"
      @close="closeEditStockModal"
      @submit="submitEditStock"
      @update:qty="(value) => (editStockForm.qty = value)"
      @update:threshold="(value) => (editStockForm.threshold = value)"
    />
  </div>
</template>

<script setup lang="ts">
import { useAdminStockPage } from '~/composables/useAdminStockPage';
import { useAdminGuard } from '~/composables/useAdminGuard';

useAdminGuard();

const {
  searchQuery, highlightSearch, selectedCategory, stockFilter, currentPage, rowsPerPage,
  categories, isLowStock, paginatedEntries, totalPages, visiblePageNumbers,
  showEditStockModal, editStockForm, handleEdit, closeEditStockModal, submitEditStock,
  exportPdf,
  exportExcel,
  printPage,
  refreshPage
} = useAdminStockPage();
</script>