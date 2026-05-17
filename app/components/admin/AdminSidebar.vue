<script setup lang="ts">
import { useAdminSidebarLogic } from '~/composables/useAdminSidebarLogic';

const {
  sidebarOpen,
  toggleSidebar,
  isSuperAdmin,
  NAVIGATION_CONFIG,
  activeLinkClass,
  isActiveRoute,
  handleLogout,
  closeSidebarOnMobile
} = useAdminSidebarLogic();
</script>

<template>

  <aside
    :class="[
      'bg-white border-r border-gray-200 transition-all duration-500 ease-in-out flex-col',
      'fixed md:relative inset-y-0 left-0 z-40 md:z-auto',
      'flex',
      sidebarOpen 
        ? 'translate-x-0 md:w-44 lg:w-52' 
        : '-translate-x-full md:translate-x-0 md:w-16 lg:w-20'
    ]"
  >
    <div class="p-4 lg:p-6 border-b border-gray-200 flex items-center justify-between">
      <NuxtLink to="/admin/admindashboard" class="flex items-center gap-3 flex-1" :class="{ 'justify-center': !sidebarOpen }">
        <div class="w-8 h-8 lg:w-10 lg:h-10 shrink-0 bg-linear-to-br from-red-500 to-red-600 rounded-full overflow-hidden flex items-center justify-center text-white font-bold">
          <img src="/logo/delgar-logo.png" alt="Delgar" class="h-full w-full rounded-full object-cover" />
        </div>
        <div v-if="sidebarOpen" class="flex-1 min-w-0">
          <p class="text-sm font-bold text-[#8B0101]">Delgar</p>
          <p class="text-xs text-gray-500">Frozen Products</p>
        </div>
      </NuxtLink>
      <!-- Close button for mobile -->
      <button
        class="md:hidden p-1 hover:bg-gray-100 rounded-lg transition"
        @click="toggleSidebar"
        aria-label="Close sidebar"
      >
        <Icon name="mdi:close" class="w-5 h-5" />
      </button>
    </div>

    <nav class="flex-1 overflow-y-auto">
      <div v-if="sidebarOpen" class="px-3 lg:px-4 py-4 lg:py-6">
        <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 lg:mb-4">Main</p>
        <div class="space-y-1 lg:space-y-2">
          <template v-for="item in NAVIGATION_CONFIG.main" :key="item.path">
            <NuxtLink
              v-if="!item.adminOnly || isSuperAdmin"
              :to="item.path"
              @click="closeSidebarOnMobile"
              :class="['flex items-center gap-2 lg:gap-3 px-3 lg:px-4 py-2 lg:py-3 text-xs lg:text-sm rounded-lg', activeLinkClass(isActiveRoute(item.path))]"
            >
              <Icon :name="item.icon" class="w-4 h-4 lg:w-5 lg:h-5" />
              <span>{{ item.label }}</span>
              <span v-if="item.path === '/admin/admindashboard'" class="ml-auto">
                <Icon name="mdi:chevron-down" class="w-4 h-4" />
              </span>
              <span v-else-if="!item.adminOnly" class="ml-auto text-gray-400">›</span>
            </NuxtLink>
            <div
              v-else
              class="flex items-center gap-2 lg:gap-3 px-3 lg:px-4 py-2 lg:py-3 text-xs lg:text-sm text-gray-400 cursor-not-allowed opacity-50 rounded-lg"
              :title="'Only Super Admins can access ' + item.label"
            >
              <Icon :name="item.icon.replace('circle', 'circle-outline')" class="w-4 h-4 lg:w-5 lg:h-5" />
              <span>{{ item.label }}</span>
              <span class="ml-auto text-gray-300">›</span>
            </div>
          </template>
        </div>

        <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider mt-4 lg:mt-6 mb-3 lg:mb-4">Inventory</p>
        <div class="space-y-1 lg:space-y-2">
          <NuxtLink
            v-for="item in NAVIGATION_CONFIG.inventory"
            :key="item.path"
            :to="item.path"
            @click="closeSidebarOnMobile"
            :class="['flex items-center gap-2 lg:gap-3 px-3 lg:px-4 py-2 lg:py-3 text-xs lg:text-sm rounded-lg', activeLinkClass(isActiveRoute(item.path))]"
          >
            <Icon :name="item.icon" class="w-4 h-4 lg:w-5 lg:h-5" />
            <span>{{ item.label }}</span>
          </NuxtLink>
        </div>

        <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider mt-4 lg:mt-6 mb-3 lg:mb-4">Stock</p>
        <div class="space-y-1 lg:space-y-2">
          <NuxtLink
            v-for="item in NAVIGATION_CONFIG.stock"
            :key="item.path"
            :to="item.path"
            @click="closeSidebarOnMobile"
            :class="['flex items-center gap-2 lg:gap-3 px-3 lg:px-4 py-2 lg:py-3 text-xs lg:text-sm rounded-lg', activeLinkClass(isActiveRoute(item.path))]"
          >
            <Icon :name="item.icon" class="w-4 h-4 lg:w-5 lg:h-5" />
            <span>{{ item.label }}</span>
          </NuxtLink>
        </div>

        <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider mt-4 lg:mt-6 mb-3 lg:mb-4">System</p>
        <div class="space-y-1 lg:space-y-2">
          <template v-for="item in NAVIGATION_CONFIG.system" :key="item.path">
            <NuxtLink
              v-if="isSuperAdmin"
              :to="item.path"
              @click="closeSidebarOnMobile"
              :class="['flex items-center gap-2 lg:gap-3 px-3 lg:px-4 py-2 lg:py-3 text-xs lg:text-sm rounded-lg', activeLinkClass(isActiveRoute(item.path))]"
            >
              <Icon :name="item.icon" class="w-4 h-4 lg:w-5 lg:h-5" />
              <span>{{ item.label }}</span>
            </NuxtLink>
            <div
              v-else
              class="flex items-center gap-2 lg:gap-3 px-3 lg:px-4 py-2 lg:py-3 text-xs lg:text-sm text-gray-400 cursor-not-allowed opacity-50 rounded-lg"
              :title="'Only Super Admins can access ' + item.label"
            >
              <Icon :name="item.icon" class="w-4 h-4 lg:w-5 lg:h-5" />
              <span>{{ item.label }}</span>
            </div>
          </template>
        </div>
      </div>

      <!-- Collapsed View -->
      <div v-else class="px-2 py-4 lg:py-6 space-y-1 lg:space-y-2">
        <template v-for="item in NAVIGATION_CONFIG.main" :key="item.path">
          <NuxtLink
            v-if="!item.adminOnly || isSuperAdmin"
            :to="item.path"
            class="flex items-center justify-center w-full p-2 lg:p-3 rounded-lg transition"
            :class="isActiveRoute(item.path) ? 'text-[#8B0101] bg-red-50' : 'text-gray-600 hover:bg-gray-100'"
            :title="item.label"
          >
            <Icon :name="item.icon" class="w-4 h-4 lg:w-5 lg:h-5" />
          </NuxtLink>
          <div
            v-else
            class="flex items-center justify-center w-full p-2 lg:p-3 text-gray-300 cursor-not-allowed opacity-40 rounded-lg"
            :title="'Only Super Admins can access ' + item.label"
          >
            <Icon :name="item.icon.replace('circle', 'circle-outline')" class="w-4 h-4 lg:w-5 lg:h-5" />
          </div>
        </template>

        <NuxtLink
          v-for="item in NAVIGATION_CONFIG.inventory"
          :key="item.path"
          :to="item.path"
          class="flex items-center justify-center w-full p-2 lg:p-3 rounded-lg transition"
          :class="isActiveRoute(item.path) ? 'text-[#8B0101] bg-red-50' : 'text-gray-600 hover:bg-gray-100'"
          :title="item.label"
        >
          <Icon :name="item.icon" class="w-4 h-4 lg:w-5 lg:h-5" />
        </NuxtLink>

        <NuxtLink
          v-for="item in NAVIGATION_CONFIG.stock"
          :key="item.path"
          :to="item.path"
          class="flex items-center justify-center w-full p-2 lg:p-3 rounded-lg transition"
          :class="isActiveRoute(item.path) ? 'text-[#8B0101] bg-red-50' : 'text-gray-600 hover:bg-gray-100'"
          :title="item.label"
        >
          <Icon :name="item.icon" class="w-4 h-4 lg:w-5 lg:h-5" />
        </NuxtLink>

        <template v-for="item in NAVIGATION_CONFIG.system" :key="item.path">
          <NuxtLink
            v-if="isSuperAdmin"
            :to="item.path"
            class="flex items-center justify-center w-full p-2 lg:p-3 rounded-lg transition"
            :class="isActiveRoute(item.path) ? 'text-[#8B0101] bg-red-50' : 'text-gray-600 hover:bg-gray-100'"
            :title="item.label"
          >
            <Icon :name="item.icon" class="w-4 h-4 lg:w-5 lg:h-5" />
          </NuxtLink>
          <div
            v-else
            class="flex items-center justify-center w-full p-2 lg:p-3 text-gray-300 cursor-not-allowed opacity-40 rounded-lg"
            :title="'Only Super Admins can access ' + item.label"
          >
            <Icon :name="item.icon" class="w-4 h-4 lg:w-5 lg:h-5" />
          </div>
        </template>
      </div>
    </nav>

    <div class="p-3 lg:p-4 border-t border-gray-200">
      <button
        @click="handleLogout"
        class="w-full px-3 lg:px-4 py-2 bg-[#8B0101] text-white rounded-lg font-semibold hover:bg-[#6B0001] transition flex items-center justify-center gap-2 text-xs lg:text-sm"
      >
        <Icon name="mdi:logout" class="w-4 h-4 lg:w-5 lg:h-5" />
        {{ sidebarOpen ? "Logout" : "" }}
      </button>
    </div>
  </aside>
</template>