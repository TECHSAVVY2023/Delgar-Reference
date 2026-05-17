

<template>
  <!-- Navigation Bar -->
  <nav class="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm">
    <div class="max-w-384 w-full mx-auto px-5 sm:px-6 lg:px-8 xl:px-12">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <NuxtLink to="/client/landing" class="flex items-center gap-3">
          <img src="https://fpstorage.sgp1.cdn.digitaloceanspaces.com/www.delgar.store/logo/Delgars%20Logo.png" :alt="site.logoAlt" class="h-16 w-16 rounded-full object-contain" />
          <div>
            <h1 class="text-lg font-bold text-gray-900">{{ site.brandName }}</h1>
            <p class="text-xs text-gray-500">{{ site.tagline }}</p>
          </div>
        </NuxtLink>

        <!-- Menu Items - Hidden on Mobile -->
        <div class="hidden lg:flex items-center gap-10 xl:gap-12">
          <template v-for="link in nav.mainLinks" :key="link.href">
            <!-- Products Dropdown -->
            <div v-if="link.label === 'Products'" class="relative group">
              <NuxtLink
                :to="linkTo(link)"
                class="text-gray-700 hover:text-[#8B0101] font-medium transition flex items-center gap-1 h-10"
                @click="onNavLinkClick(link, $event)"
              >
                {{ link.label }}
                <Icon name="mdi:chevron-down" class="w-4 h-4 group-hover:rotate-180 transition" />
              </NuxtLink>
              <div
                class="absolute left-0 top-full mt-[-8px] w-48 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pt-2"
              >
                <NuxtLink
                  v-for="(cat, idx) in nav.categoryLinks"
                  :key="cat.label"
                  :to="cat.href"
                  :class="[
                    'block px-4 py-2 text-gray-700 hover:bg-gray-50',
                    idx === 0 ? 'first:rounded-t-lg' : '',
                    idx === nav.categoryLinks.length - 1 ? 'last:rounded-b-lg' : '',
                  ]"
                >
                  {{ cat.label }}
                </NuxtLink>
              </div>
            </div>

            <!-- Standard Link -->
            <NuxtLink
              v-else
              :to="linkTo(link)"
              class="text-gray-700 hover:text-[#8B0101] font-medium transition h-10 flex items-center"
              @click="onNavLinkClick(link, $event)"
            >
              {{ link.label }}
            </NuxtLink>
          </template>
        </div>

        <!-- Hamburger Menu -->
        <button
          @click="toggleMobileMenu"
          class="lg:hidden flex flex-col gap-1.5 w-8 h-8 relative focus:outline-none"
          aria-label="Toggle menu"
        >
          <span
            :class="[
              'h-0.5 w-full bg-gray-900 transition-all duration-300',
              mobileMenuOpen ? 'rotate-45 translate-y-2' : '',
            ]"
          />
          <span
            :class="[
              'h-0.5 w-full bg-gray-900 transition-all duration-300',
              mobileMenuOpen ? 'opacity-0' : '',
            ]"
          />
          <span
            :class="[
              'h-0.5 w-full bg-gray-900 transition-all duration-300',
              mobileMenuOpen ? '-rotate-45 -translate-y-2' : '',
            ]"
          />
        </button>

        <!-- Dynamic Cart + Auth Buttons - Desktop -->
        <div class="hidden lg:flex items-center gap-3">
          <NuxtLink
            to="/client/cart"
            class="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 bg-white text-gray-700 hover:border-[#8B0101] hover:text-[#8B0101] transition"
            aria-label="View cart"
          >
            <Icon name="mdi:cart-outline" class="w-5 h-5" />
            <span
              v-if="totalCount > 0"
              class="absolute -top-1 -right-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#8B0101] px-1.5 text-[10px] font-semibold text-white"
            >
              {{ totalCount }}
            </span>
          </NuxtLink>
          <template v-if="isAuthenticated">
            <NuxtLink
              v-if="isAdmin"
              to="/admin/admindashboard"
              class="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 bg-white text-gray-700 hover:border-[#8B0101] hover:text-[#8B0101] transition group"
              aria-label="Go to Dashboard"
              title="Go to Dashboard"
            >
              <Icon name="mdi:view-dashboard-outline" class="w-5 h-5" />
            </NuxtLink>
            <span class="text-sm font-medium text-gray-700">Hi, {{ displayName }}</span>
            <button 
              @click="handleLogout"
              :class="secondaryButtonClass"
            >
              Logout
            </button>
          </template>
          <template v-else>
            <button 
              type="button" 
              :class="primaryButtonClass"
              @click="openLogin"
            >
              {{ nav.loginLabel }}
            </button>
          </template>
        </div>
      </div>

      <!-- Mobile Menu -->
      <transition
        enter-active-class="transition-all duration-300"
        leave-active-class="transition-all duration-300"
        enter-from-class="opacity-0 -translate-y-2"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div v-if="mobileMenuOpen" class="lg:hidden pb-4 space-y-2">
          <!-- Mobile menu links (same as before) -->
          <template v-for="link in nav.mainLinks" :key="link.href">
            <NuxtLink
              :to="linkTo(link)"
              class="block px-4 py-2 text-gray-700 hover:text-[#8B0101] hover:bg-gray-50 rounded transition"
              @click="onNavLinkClick(link, $event); mobileMenuOpen = false"
            >
              {{ link.label }}
            </NuxtLink>
          </template>

          <NuxtLink
            to="/client/cart"
            class="block px-4 py-2 text-gray-700 hover:text-[#8B0101] hover:bg-gray-50 rounded transition"
            @click="mobileMenuOpen = false"
          >
            Cart
            <span v-if="totalCount > 0" class="ml-2 inline-flex items-center justify-center rounded-full bg-[#8B0101] px-2 py-0.5 text-[10px] text-white">
              {{ totalCount }}
            </span>
          </NuxtLink>
          
          <!-- Mobile auth buttons -->
          <div class="border-t border-gray-200 pt-2 mt-2 px-4 space-y-2">
            <template v-if="isAuthenticated">
              <div class="py-2 text-sm font-medium text-gray-700">Hi, {{ displayName }}</div>
              <NuxtLink
                v-if="isAdmin"
                to="/admin/admindashboard"
                class="block w-full px-4 py-2 text-gray-700 hover:text-[#8B0101] hover:bg-gray-50 rounded transition flex items-center gap-2"
                @click="mobileMenuOpen = false"
              >
                <Icon name="mdi:view-dashboard-outline" class="w-5 h-5" />
                Dashboard
              </NuxtLink>
              <button 
                @click="handleLogout"
                :class="mobileButtonClass(false)"
              >
                Logout
              </button>
            </template>
            <template v-else>
              <button 
                type="button" 
                :class="mobileButtonClass(true)"
                @click="openLogin"
              >
                {{ nav.loginLabel }}
              </button>
            </template>
          </div>
        </div>
      </transition>
    </div>
  </nav>
</template>
<script setup lang="ts">
import { useClientHeader } from '~/composables/useClientHeader';

const {
  site,
  nav,
  browseCategories,
  openLogin,
  isAuthenticated,
  totalCount,
  mobileMenuOpen,
  primaryButtonClass,
  secondaryButtonClass,
  mobileButtonClass,
  toggleMobileMenu,
  linkTo,
  onNavLinkClick,
  handleLogout,
  displayName,
  isAdmin
} = useClientHeader();
</script>