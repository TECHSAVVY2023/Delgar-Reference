<script setup lang="ts">
import { useAdminNotificationsSidebarLogic } from '~/composables/useAdminNotificationsSidebarLogic';

const {
  notificationsOpen,
  closeNotifications,
  notifications,
  unreadCount,
  loading,
  getNotificationVariant,
  formatTimeAgo,
  handleMarkAsRead,
  handleDelete,
  handleMarkAllAsRead,
  navigateFromNotification
} = useAdminNotificationsSidebarLogic();
</script>

<template>
  <div class="fixed inset-0 z-50 transition-opacity duration-300 ease-out" :class="notificationsOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'">
    <!-- Backdrop -->
    <div
      class="absolute inset-0 bg-black/10 backdrop-blur-[2px] transition-opacity duration-300"
      :class="notificationsOpen ? 'opacity-100' : 'opacity-0'
      "
      @click="closeNotifications"
    />

    <!-- Sidebar -->
    <aside
      class="absolute right-0 top-0 h-full w-[340px] max-w-full bg-white flex flex-col transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-[-8px_0_32px_rgba(0,0,0,0.06)] border-l border-black/[0.06] will-change-transform,opacity"
      :class="notificationsOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'"
    >
      <!-- Header -->
      <div class="flex items-start justify-between gap-3 px-5 py-5 border-b border-black/[0.06]">
        <div>
          <h2 class="text-[15px] font-medium text-gray-900 tracking-tight">Notifications</h2>
          <p class="text-[12px] text-gray-400 mt-0.5">
            {{ unreadCount > 0 ? `${unreadCount} unread` : 'All caught up' }}
          </p>
        </div>
        <div class="flex items-center gap-2">
          <button
            v-if="unreadCount > 0"
            @click="handleMarkAllAsRead"
            class="text-[11px] font-medium text-blue-500 bg-blue-50 hover:bg-blue-100 rounded-full px-3 py-1.5 transition-colors duration-150 whitespace-nowrap"
          >
            Mark all read
          </button>
          <button
            @click="closeNotifications"
            class="w-8 h-8 flex items-center justify-center rounded-lg border border-black/[0.08] bg-gray-50 hover:bg-gray-100 text-gray-500 transition-colors duration-150"
            aria-label="Close notifications"
          >
            <Icon name="mdi:close" class="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <!-- List -->
      <div class="flex-1 overflow-y-auto p-3.5 space-y-2 scrollbar-thin scrollbar-thumb-black/10 scrollbar-track-transparent">

        <!-- Loading -->
        <div v-if="loading" class="flex justify-center items-center py-16">
          <div class="w-6 h-6 rounded-full border-2 border-gray-200 border-t-blue-500 animate-spin" />
        </div>

        <!-- Empty -->
        <div
          v-else-if="notifications.length === 0"
          class="flex flex-col items-center justify-center py-16 gap-3 text-center"
        >
          <div class="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
            <Icon name="mdi:bell-outline" class="w-5 h-5 text-gray-400" />
          </div>
          <p class="text-[13px] text-gray-400">No notifications yet</p>
        </div>

        <!-- Items -->
        <div
          v-else
          v-for="item in notifications"
          :key="item.id"
          @click="navigateFromNotification(item)"
          class="relative cursor-pointer rounded-[14px] border p-3.5 transition-all duration-300 transform-gpu group hover:-translate-y-0.5"
          :class="item.is_read
            ? 'bg-[#fafaf9] border-black/[0.07] hover:border-black/[0.13]'
            : 'bg-blue-50/60 border-blue-200/50 hover:border-blue-300/60'"
        >
          <!-- Unread left bar -->
          <div
            v-if="!item.is_read"
            class="absolute left-0 top-[10%] bottom-[10%] w-[3px] bg-blue-500 rounded-r-sm"
          />

          <!-- Top row -->
          <div class="flex items-start justify-between gap-2 mb-1.5">
            <div class="flex items-center gap-1.5 flex-1 min-w-0">
              <p class="text-[13px] font-medium text-gray-900 leading-snug truncate">{{ item.title }}</p>
              <span
                v-if="!item.is_read"
                class="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0"
              />
            </div>
            <div class="flex items-center gap-1 flex-shrink-0">
              <button
                v-if="!item.is_read"
                @click.stop="handleMarkAsRead(item.id)"
                class="w-[26px] h-[26px] flex items-center justify-center rounded-[7px] text-blue-500 opacity-50 hover:opacity-100 hover:bg-blue-100 transition-all duration-150"
                title="Mark as read"
              >
                <Icon name="mdi:check" class="w-3.5 h-3.5" />
              </button>
              <button
                @click.stop="handleDelete(item.id)"
                class="w-[26px] h-[26px] flex items-center justify-center rounded-[7px] text-red-400 opacity-50 hover:opacity-100 hover:bg-red-50 transition-all duration-150"
                title="Delete"
              >
                <Icon name="mdi:delete-outline" class="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <!-- Message -->
          <p class="text-[12px] text-gray-500 leading-relaxed mb-2.5">{{ item.message }}</p>

          <div v-if="item.customer_name || item.customer_contact" class="mb-2 text-[12px] text-gray-600">
            <p v-if="item.customer_name"><span class="font-medium">Customer:</span> {{ item.customer_name }}</p>
            <p v-if="item.customer_contact"><span class="font-medium">Contact:</span> {{ item.customer_contact }}</p>
          </div>

          <!-- Footer -->
          <div class="flex items-center justify-between gap-3 flex-wrap">
            <span class="text-[11px] text-gray-400">{{ formatTimeAgo(item.created_on) }}</span>
            <span
              class="text-[10px] font-semibold uppercase tracking-wider rounded-full px-2 py-0.5"
              :class="{
                'bg-amber-50 text-amber-700': getNotificationVariant(item.type) === 'warning',
                'bg-red-50 text-red-700': getNotificationVariant(item.type) === 'error',
                'bg-blue-50 text-blue-700': getNotificationVariant(item.type) !== 'warning' && getNotificationVariant(item.type) !== 'error',
              }"
            >
              {{ item.type }}
            </span>
          </div>
        </div>
      </div>
    </aside>
  </div>
</template>