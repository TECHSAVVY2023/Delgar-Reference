<template>
  <div class="flex h-screen bg-gray-50" style="font-family: 'Nunito Sans', sans-serif">
    <AdminSidebar />
    <main class="flex-1 flex flex-col overflow-hidden min-w-0">
      <AdminHeader />
      <div class="flex-1 flex flex-col overflow-hidden bg-gray-50">

        <!-- Access denied -->
        <div v-if="!isSuperAdmin" class="p-4 sm:p-6 md:p-8">
          <div class="p-3 sm:p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p class="text-xs sm:text-sm text-yellow-800 flex items-start gap-2">
              <Icon name="mdi:alert" class="w-4 h-4 sm:w-5 sm:h-5 shrink-0 mt-0.5" />
              You don't have permission to access this page. Only Super Admins can view activity logs.
            </p>
          </div>
        </div>

        <!-- Content -->
        <template v-else>
          <AdminActivityLogsTopBar
            :searchQuery="searchQuery"
            :typeFilter="typeFilter"
            :entityFilter="entityFilter"
            :typeOptions="typeOptions"
            :entityOptions="entityOptions"
            @update:searchQuery="(value) => (searchQuery = value)"
            @update:typeFilter="(value) => (typeFilter = value)"
            @update:entityFilter="(value) => (entityFilter = value)"
            @exportPdf="exportPdf"
            @exportExcel="exportExcel"
            @refresh="refreshPage"
          />

          <div class="flex-1 overflow-auto px-3 sm:px-5 md:px-8 py-3 sm:py-4 md:py-6">
            <AdminActivityLogsTable
              :logs="paginatedLogs"
              :formatTimestamp="formatTimestamp"
              :typeBadgeClass="typeBadgeClass"
              :entityLabel="entityLabel"
            />
          </div>

          <AdminActivityLogsPagination
            :currentPage="currentPage"
            :totalPages="totalPages"
            :rowsPerPage="rowsPerPage"
            :visiblePageNumbers="visiblePageNumbers"
            @update:currentPage="(page) => (currentPage = page)"
            @update:rowsPerPage="(rows) => (rowsPerPage = rows)"
          />
        </template>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useAdminActivityLogsPage } from '~/composables/useAdminActivityLogsPage';

const {
  searchQuery, typeFilter, entityFilter, currentPage, rowsPerPage,
  typeOptions, entityOptions, filteredLogs, paginatedLogs, totalPages,
  visiblePageNumbers, formatTimestamp, typeBadgeClass, entityLabel,
  isSuperAdmin,
  exportPdf,
  exportExcel,
  refreshPage
} = useAdminActivityLogsPage();
</script>