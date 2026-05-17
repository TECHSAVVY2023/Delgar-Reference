<template>
  <div class="flex h-screen bg-gray-50" style="font-family: 'Nunito Sans', sans-serif">
    <AdminSidebar />
    <main class="flex-1 flex flex-col overflow-hidden min-w-0">
      <AdminHeader />
      <div class="flex-1 flex flex-col overflow-hidden bg-gray-50">
        <AdminBreadcrumbs
          :items="[
            { label: 'Dashboard', to: '/admin/admindashboard' },
            { label: 'Category', active: true },
          ]"
          title="Category"
        >
          <template #actions>
            <div class="flex items-center gap-1 sm:gap-1.5">
              <button
                @click="handleAddCategory"
                class="group relative px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-white bg-amber-500 rounded-lg overflow-hidden
                       shadow-[0_0_0_0_rgba(245,158,11,0)] hover:shadow-[0_0_18px_4px_rgba(245,158,11,0.35)]
                       transition-all duration-300 flex items-center gap-1.5 sm:gap-2 active:scale-95"
              >
                <span class="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
                <Icon name="mdi:plus" class="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:rotate-90" />
                <span class="hidden xs:inline sm:inline">Add Category</span>
                <span class="xs:hidden sm:hidden">Add</span>
              </button>

              <button
                v-for="(btn, i) in actionButtons"
                :key="i"
                class="group relative p-1.5 sm:p-2 rounded-lg transition-all duration-200 hover:bg-white hover:shadow-md active:scale-95"
                :title="btn.title"
              >
                <Icon :name="btn.icon" :class="['w-4 h-4 sm:w-5 sm:h-5 transition-colors duration-200', btn.color]" />
                <span class="absolute inset-0 rounded-lg ring-2 ring-transparent group-hover:ring-gray-200/80 transition-all duration-200 pointer-events-none" />
              </button>
            </div>
          </template>
        </AdminBreadcrumbs>

        <div class="flex-1 flex flex-col overflow-hidden p-3 sm:p-4 md:p-6">
          <!-- Top bar -->
          <div class="mb-3 sm:mb-5">
            <AdminCategoryTopBar
              :searchQuery="searchQuery"
              :statusFilter="statusFilter"
              @update:searchQuery="(value) => (searchQuery = value)"
              @update:statusFilter="(value) => (statusFilter = value)"
            />
          </div>

          <!-- Table -->
          <div class="flex-1 overflow-auto rounded-2xl">
            <AdminCategoryTable
              :items="paginatedItems"
              @edit="onEditCategory"
              @archive="handleArchive"
              @delete="handleDelete"
            />
          </div>

          <!-- Pagination -->
          <div class="mt-3 sm:mt-4">
            <AdminCategoryPagination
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

    <AdminCategoryModal :show="showAddCategoryModal" mode="add" @close="closeAddCategoryModal" @submit="(data) => submitAddCategory(data as { name: string; slug: string; status: 'Active' | 'Inactive'; image?: string; imageFile?: File | null })" />
    <AdminCategoryModal :show="showEditCategoryModal" mode="edit" :category="editingCategory" @close="closeEditCategoryModal" @submit="onSubmitEditCategory" />
  </div>
</template>

<script setup lang="ts">
import { useAdminCategoryPage } from '~/composables/useAdminCategoryPage';

const {
  searchQuery, statusFilter, currentPage, rowsPerPage, paginatedItems, totalPages, visiblePageNumbers, showAddCategoryModal, newCategory, handleAddCategory, handleArchive, handleDelete, closeAddCategoryModal, submitAddCategory, categories, editCategory,
  actionButtons,
  showEditCategoryModal,
  editingCategory,
  onEditCategory,
  onSubmitEditCategory,
  closeEditCategoryModal
} = useAdminCategoryPage();
</script>