<script setup lang="ts">
import { useAdminHeader } from '~/composables/useAdminHeader';
import AdminNotificationsSidebar from '~/components/admin/AdminNotificationsSidebar.vue';

const {
  toggleSidebar,
  toggleNotifications,
  unreadCount,
  searchQuery,
  searchFocused,
  profileImage,
  filteredSearchResults,
  handleProfileImageError,
  selectSearchResult,
  closeSearchDropdown,
  HEADER_CONSTANTS
} = useAdminHeader();
</script>

<template>
  <header class="bg-white border-b border-gray-200 px-3 sm:px-5 lg:px-8 py-3 sm:py-4 flex items-center justify-between">
    <div class="flex items-center gap-2 sm:gap-4">
      <button
        @click="toggleSidebar"
        class="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition"
        aria-label="Toggle sidebar"
      >
        <Icon name="mdi:menu" class="w-5 h-5 sm:w-6 sm:h-6" />
      </button>
      <div class="relative flex items-center gap-2 bg-gray-100 rounded-lg px-2 sm:px-4 py-1.5 sm:py-2">
        <Icon name="mdi:magnify" class="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 shrink-0" />
        <input
          type="text"
          v-model="searchQuery"
          @focus="searchFocused = true"
          @blur="closeSearchDropdown"
          :placeholder="HEADER_CONSTANTS.SEARCH_PLACEHOLDER"
          class="bg-transparent outline-none text-xs sm:text-sm"
          :class="HEADER_CONSTANTS.SEARCH_WIDTH"
          aria-label="Search"
        />
        <span class="hidden sm:inline text-xs text-gray-400">{{ HEADER_CONSTANTS.SEARCH_SHORTCUT }}</span>

        <div
          v-if="searchFocused && searchQuery.length > 0"
          class="absolute left-0 right-0 top-full mt-2 z-20 bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden"
        >
          <div v-if="filteredSearchResults.length" class="divide-y divide-gray-100">
            <button
              v-for="item in filteredSearchResults"
              :key="item.path"
              @mousedown.prevent="selectSearchResult(item)"
              class="w-full text-left px-3 sm:px-4 py-2 sm:py-3 hover:bg-gray-50 transition"
            >
              <div class="flex items-center gap-3">
                <Icon :name="item.icon" class="w-4 h-4 text-gray-500 shrink-0" />
                <div>
                  <div class="text-xs sm:text-sm font-medium text-gray-900">{{ item.label }}</div>
                  <div class="text-xs text-gray-500">{{ item.path }}</div>
                </div>
              </div>
            </button>
          </div>
          <div v-else class="px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm text-gray-500">No matching admin item found.</div>
        </div>
      </div>
    </div>

    <div class="flex items-center gap-2 sm:gap-4">
      <button
        class="p-1.5 sm:p-2 relative hover:bg-gray-100 rounded-lg transition"
        :title="HEADER_CONSTANTS.BUTTONS.NOTIFICATIONS"
        aria-label="Notifications"
        @click="toggleNotifications"
      >
        <span
          v-if="unreadCount > 0"
          class="absolute -top-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-semibold"
          aria-hidden="true"
        >
          {{ unreadCount > 99 ? '99+' : unreadCount }}
        </span>
        <Icon name="mdi:bell" class="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
      </button>
      <button
        class="w-8 h-8 sm:w-10 sm:h-10 bg-gray-200 rounded-full overflow-hidden flex items-center justify-center hover:bg-gray-300 transition"
        :title="HEADER_CONSTANTS.BUTTONS.PROFILE"
        aria-label="Profile"
      >
        <img
          :src="profileImage"
          @error="handleProfileImageError"
          alt="User profile"
          class="h-full w-full object-cover"
        />
      </button>
    </div>
  </header>
  <AdminNotificationsSidebar />
</template>