<template>
  <div class="flex h-screen bg-gray-50" style="font-family: 'Nunito Sans', sans-serif">
    <AdminSidebar />
    <main class="flex-1 flex flex-col overflow-hidden min-w-0">
      <AdminHeader />
      <div class="flex-1 flex flex-col overflow-hidden bg-gray-50">
        <AdminBreadcrumbs
          :items="[
            { label: 'Dashboard', to: '/admin/admindashboard' },
            { label: 'Orders', active: true },
          ]"
          title="Orders"
        >
          <template #actions>
            <button
              type="button"
              @click="refreshOrders"
              class="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 shadow-sm transition hover:border-gray-300 hover:bg-gray-50 active:scale-[0.98]"
            >
              <Icon name="mdi:refresh" class="w-4 h-4" />
              Refresh
            </button>
          </template>
        </AdminBreadcrumbs>

        <div class="flex-1 flex flex-col gap-4 p-4 sm:p-6 lg:p-8 overflow-hidden">
          <div class="grid gap-3 md:grid-cols-[1.5fr_auto] lg:grid-cols-[1.5fr_auto_auto] items-center">
            <label class="relative block w-full">
              <Icon name="mdi:magnify" class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Search orders by customer, contact or order ID"
                class="w-full rounded-2xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-gray-900 shadow-sm outline-none transition focus:border-[#8B0101] focus:ring-2 focus:ring-[#FCA5A5]/30"
              />
            </label>

            <div class="flex items-center gap-3">
              <select
                v-model="statusFilter"
                class="min-w-40 rounded-2xl border border-gray-200 bg-white py-3 px-4 text-sm text-gray-700 shadow-sm outline-none transition focus:border-[#8B0101] focus:ring-2 focus:ring-[#FCA5A5]/30"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
                <option value="failed">Failed</option>
              </select>
              <button
                type="button"
                @click="refreshOrders"
                class="rounded-2xl bg-[#8B0101] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#6B0001] active:scale-[0.98]"
              >
                Reload
              </button>
            </div>
          </div>

          <div class="flex-1 overflow-auto rounded-[28px] border border-gray-200 bg-white shadow-sm">
            <div class="min-w-full overflow-x-auto">
              <table class="min-w-full text-left text-sm text-gray-700">
              <thead class="bg-gray-50 text-xs uppercase tracking-[0.2em] text-gray-500">
                <tr>
                  <th class="px-4 py-4">Customer</th>
                  <th class="px-4 py-4">Contact</th>
                  <th class="px-4 py-4">Products</th>
                  <th class="px-4 py-4">Total</th>
                  <th class="px-4 py-4">Status</th>
                  <th class="px-4 py-4">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="order in paginatedOrders"
                  :key="order.id"
                  :class="[
                    'border-t border-gray-100 transition-colors duration-150',
                    highlightSearch && String(order.id).includes(highlightSearch.trim()) ? 'bg-yellow-50' : 'hover:bg-gray-50'
                  ]"
                >
                  <td class="px-4 py-4">
                    <div class="font-semibold text-gray-900">{{ order.customer_name || 'Guest' }}</div>
                    <div class="text-xs text-gray-500">{{ order.customer_email || 'No email' }}</div>
                  </td>
                  <td class="px-4 py-4 text-gray-700">{{ order.customer_contact || 'N/A' }}</td>
                  <td class="px-4 py-4 text-gray-700">
                    <div class="max-w-[24rem] space-y-1">
                      <p class="font-medium text-gray-900">{{ order.items.length }} item{{ order.items.length === 1 ? '' : 's' }}</p>
                      <p class="mt-1 text-xs text-gray-500">
                        {{ order.items.map((item) => `${item.product_name} x${item.quantity}`).join(', ') || 'No items' }}
                      </p>
                    </div>
                  </td>
                  <td class="px-4 py-4 font-semibold text-gray-900">₱{{ formatCurrency(order.total_amount) }}</td>
                  <td class="px-4 py-4">
                    <span :class="statusBadgeClass(order.status)">{{ statusLabel(order.status) }}</span>
                  </td>
                  <td class="px-4 py-4">
                    <button
                      v-if="order.status !== 'paid'"
                      @click="completeOrder(order.id)"
                      :disabled="isCompleting"
                      class="inline-flex items-center justify-center rounded-2xl bg-[#8B0101] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#6B0001] disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-600"
                    >
                      Complete
                    </button>
                    <span v-else class="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">Completed</span>
                  </td>
                </tr>
                <tr v-if="!paginatedOrders.length">
                  <td class="px-4 py-10 text-center text-sm text-gray-500" colspan="6">
                    No orders match your current search and filters.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="mt-3 sm:mt-4">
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
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useAdminOrdersPage } from '~/composables/useAdminOrdersPage';
import AdminProductsPagination from '~/components/admin/AdminProductsPagination.vue';

const {
  searchQuery,
  highlightSearch,
  statusFilter,
  currentPage,
  rowsPerPage,
  isLoading,
  isCompleting,
  filteredOrders,
  totalPages,
  visiblePageNumbers,
  paginatedOrders,
  refreshOrders,
  completeOrder,
  formatCurrency,
  statusLabel,
  statusBadgeClass
} = useAdminOrdersPage();
</script>
