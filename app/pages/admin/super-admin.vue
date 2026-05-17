<script setup lang="ts">
import { useAdminSuperAdminPage } from '~/composables/useAdminSuperAdminPage';

definePageMeta({
  layout: 'default'
});

const {
  users,
  loading,
  isSuperAdmin,
  user,
  showUserModal,
  isEditingUser,
  editingUser,
  showDeleteModal,
  userToDelete,
  selectedUserType,
  currentPage,
  itemsPerPage,
  filteredUsers,
  totalPages,
  paginatedUsers,
  filterOptions,
  handleEditUser,
  handleSubmitUser,
  handleDeleteUser,
  handleConfirmDelete
} = useAdminSuperAdminPage();
</script>

<template>
  <div class="flex h-screen bg-gray-50 font-['Nunito_Sans',sans-serif]">
    <AdminSidebar />
    <main class="flex-1 flex flex-col overflow-hidden">
      <AdminHeader />
      <div class="flex-1 flex flex-col overflow-hidden">
        <div class="flex-1 overflow-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">

          <!-- Page Header -->
          <div class="mb-4 sm:mb-6 lg:mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 sm:gap-4">
            <div>
              <p class="text-xs font-semibold tracking-[0.2em] text-red-500 uppercase mb-1">Administration</p>
              <h1 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">User Management</h1>
              <p class="text-gray-600 mt-1 sm:mt-1.5 text-xs sm:text-sm">Control access and roles across your organization</p>
            </div>
            
          </div>

          <!-- Access Denied -->
          <div v-if="!isSuperAdmin" class="bg-amber-500/[0.12] border border-amber-500/[0.18] rounded-2xl p-4 sm:p-5 flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
            <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-500/20 flex items-center justify-center shrink-0">
              <Icon name="mdi:shield-alert" class="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
            </div>
            <div>
              <p class="text-amber-300 font-semibold text-xs sm:text-sm">Access Restricted</p>
              <p class="text-amber-400/70 text-xs mt-0.5">Only Super Admins can manage users. You will be redirected.</p>
            </div>
          </div>

          <!-- Main Content -->
          <div v-if="isSuperAdmin" class="space-y-4 sm:space-y-6">

            <!-- Stats + Filter Bar -->
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">

              <!-- Quick stats -->
              <div class="flex items-center gap-2 flex-wrap">
                <div class="bg-white border border-slate-200/90 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl flex items-center gap-1.5 sm:gap-2">
                  <span class="w-2 h-2 rounded-full bg-slate-400"></span>
                  <span class="text-slate-900 text-xs sm:text-sm font-medium">{{ users.length }} Total</span>
                </div>
                <div class="bg-white border border-slate-200/90 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl flex items-center gap-1.5 sm:gap-2">
                  <span class="w-2 h-2 rounded-full bg-red-400"></span>
                  <span class="text-slate-900 text-xs sm:text-sm font-medium">{{ users.filter(u => u.usertype === 'Admin').length }} Admins</span>
                </div>
                <div class="bg-white border border-slate-200/90 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl flex items-center gap-1.5 sm:gap-2">
                  <span class="w-2 h-2 rounded-full bg-blue-400"></span>
                  <span class="text-slate-900 text-xs sm:text-sm font-medium">{{ users.filter(u => u.usertype === 'Staff').length }} Staff</span>
                </div>
                <div class="bg-white border border-slate-200/90 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl flex items-center gap-1.5 sm:gap-2">
                  <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span class="text-slate-900 text-xs sm:text-sm font-medium">{{ users.filter(u => u.usertype === 'Customer').length }} Customers</span>
                </div>
              </div>

              <!-- Filter -->
              <div class="flex items-center gap-2 sm:gap-3">
                <span class="text-slate-700 text-xs font-medium tracking-wider uppercase hidden sm:inline">Filter</span>
                <div class="bg-white border border-slate-200/90 flex gap-1 p-1 rounded-xl">
                  <button
                    v-for="opt in filterOptions"
                    :key="opt.value"
                    @click="selectedUserType = opt.value"
                    :class="[
                      'px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs font-semibold transition-all',
                      selectedUserType === opt.value
                        ? 'bg-red-600 text-white shadow-[0_2px_8px_rgba(220,38,38,0.2)]'
                        : 'text-slate-700 hover:text-slate-900'
                    ]"
                  >
                    {{ opt.label }}
                  </button>
                </div>
              </div>
            </div>

            <!-- Table -->
            <AdminUserTable
              :users="paginatedUsers"
              :loading="loading"
              :current-user-id="user?.id"
              @edit="handleEditUser"
              @delete="handleDeleteUser"
            />
          </div>
        </div>

        <!-- Pagination -->
        <div v-if="isSuperAdmin" class="bg-white border-t border-slate-300/80 px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <AdminUserPagination
            :current-page="currentPage"
            :total-pages="totalPages"
            :total-items="filteredUsers.length"
            :items-per-page="itemsPerPage"
            @update:current-page="currentPage = $event"
          />
        </div>
      </div>
    </main>
  </div>

  <Teleport to="body">
    <AdminUserModal
      :is-open="showUserModal"
      :is-editing="isEditingUser"
      :loading="loading"
      @close="showUserModal = false"
      @submit="handleSubmitUser"
    />
  </Teleport>

  <Teleport to="body">
    <AdminUserDeleteModal
      :is-open="showDeleteModal"
      :loading="loading"
      :email="userToDelete?.email || ''"
      @confirm="handleConfirmDelete"
      @cancel="showDeleteModal = false"
    />
  </Teleport>
</template>
