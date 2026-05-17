<script setup lang="ts">
import { ref } from "vue";

interface BrowseCategory {
  id: number;
  name: string;
  image: string;
  backTitle: string;
  backSubtitle: string;
}

defineProps<{
  label: string;
  sectionTitle: string;
  items: BrowseCategory[];
}>();

function catalogCategoryUrl(cat: { name: string }) {
  if (cat.name === "All Products") return "/client/catalog";
  return `/client/catalog?category=${encodeURIComponent(cat.name)}`;
}

function goToCategory(cat: BrowseCategory) {
  return catalogCategoryUrl(cat);
}

const hoveredId = ref<number | null>(null);
</script>

<template>
  <section class="relative overflow-hidden bg-slate-100 py-20">

    <!-- Subtle background texture that matches premium gray theme -->
    <div class="pointer-events-none absolute inset-0">
      <!-- Very soft red glow top center -->
      <div
        class="absolute -top-24 left-1/2 h-96 w-[600px] -translate-x-1/2 rounded-full"
        style="background: radial-gradient(ellipse, rgba(139,1,1,0.04) 0%, transparent 70%);"
      />
      <!-- Bottom right soft glow -->
      <div
        class="absolute -right-24 bottom-0 h-72 w-96 rounded-full"
        style="background: radial-gradient(ellipse, rgba(139,1,1,0.03) 0%, transparent 70%);"
      />
    </div>

    <div class="relative z-10 mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">

      <!-- Section header — unchanged layout, just white-theme colors -->
      <div class="mb-10">
        <div class="mb-2 flex items-center gap-3">
          <div class="h-10 w-2 rounded-md bg-[#8B0101]" />
          <span class="text-xl font-semibold text-[#8B0101]">{{ label }}</span>
        </div>
        <h2 class="text-3xl font-bold text-gray-900 md:text-4xl">
          {{ sectionTitle }}
        </h2>
      </div>

      <!-- Decorative divider -->
      <div class="mb-10 flex items-center gap-4">
        <div
          class="h-px flex-1"
          style="background: linear-gradient(90deg, transparent, rgba(139,1,1,0.15), transparent);"
        />
        <div class="h-1 w-1 rounded-full bg-[#8B0101]" />
        <div
          class="h-px flex-1"
          style="background: linear-gradient(90deg, transparent, rgba(139,1,1,0.15), transparent);"
        />
      </div>

      <!-- Category grid -->
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <NuxtLink
          v-for="cat in items"
          :key="cat.id"
          :to="goToCategory(cat)"
          class="group relative block h-64 cursor-pointer overflow-hidden rounded-2xl border border-gray-200/80 transition-all duration-500 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B0101] focus-visible:ring-offset-2"
          :class="hoveredId === cat.id
            ? '-translate-y-1.5 scale-[1.02] shadow-2xl border-[#8B0101]/30 z-10'
            : 'shadow-sm hover:shadow-lg'"
          @mouseenter="hoveredId = cat.id"
          @mouseleave="hoveredId = null"
        >

          <!-- Special "All Products" card (now styled like category cards with image for premium look) -->
          <template v-if="cat.name === 'All Products'">
            <img
              :src="cat.image"
              :alt="cat.name"
              class="h-full w-full object-cover transition-all duration-700 ease-out"
              :class="hoveredId === cat.id ? 'scale-110 brightness-50' : 'scale-100 brightness-[0.72]'"
            />

            <div
              class="absolute inset-0 transition-all duration-500"
              :style="hoveredId === cat.id
                ? 'background: linear-gradient(to top, rgba(25,20,20,0.78) 0%, rgba(139,1,1,0.25) 55%, transparent 100%)'
                : 'background: linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.18) 50%, transparent 100%)'"
            />

            <div class="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center px-4">
              <h3 class="text-lg font-semibold leading-tight text-white md:text-xl">
                All Products
              </h3>
              <p class="text-xs font-medium uppercase tracking-wider text-white/75">
                Explore every category, from Pork to Seafood
              </p>
              <span class="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80">
                Browse all →
              </span>
            </div>

            <div
              class="absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-500 ease-out group-hover:w-full"
              style="background: linear-gradient(90deg, #8B0101, #ef4444);"
            />
          </template>

          <!-- Regular image card -->
          <template v-else>
            <!-- Background image -->
            <img
              :src="cat.image"
              :alt="cat.name"
              class="h-full w-full object-cover transition-all duration-700 ease-out"
              :class="hoveredId === cat.id
                ? 'scale-110 brightness-50'
                : 'scale-100 brightness-[0.72]'"
            />

            <!-- Gradient overlay -->
            <div
              class="absolute inset-0 transition-all duration-500"
              :style="hoveredId === cat.id
                ? 'background: linear-gradient(to top, rgba(80,0,0,0.92) 0%, rgba(139,1,1,0.2) 55%, transparent 100%)'
                : 'background: linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.25) 50%, transparent 100%)'"
            />

            <!-- Top-right arrow badge -->
            <div
              class="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300"
              :class="hoveredId === cat.id
                ? 'scale-100 rotate-0 opacity-100 border-white/40 bg-[#8B0101]'
                : 'scale-75 -rotate-45 opacity-0 border-white/20'"
            >
              <svg class="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                <path d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </div>

            <!-- Card text content -->
            <div class="absolute inset-x-0 bottom-0 p-4">
              <!-- Micro-label -->
              <div
                class="mb-1.5 text-[9px] font-medium uppercase tracking-[0.15em] text-red-300 transition-all duration-300"
                :class="hoveredId === cat.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1.5'"
              >
                {{ cat.backTitle }}
              </div>
              <!-- Category name -->
              <h3
                class="text-lg font-semibold leading-tight text-white transition-transform duration-300 line-clamp-2"
                :class="hoveredId === cat.id ? '-translate-y-0.5' : 'translate-y-0'"
              >
                {{ cat.name }}
              </h3>
              <!-- Subtitle -->
              <p
                class="mt-1.5 text-[11px] font-light leading-snug text-white/60 transition-all duration-300 delay-75"
                :class="hoveredId === cat.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'"
              >
                {{ cat.backSubtitle }}
              </p>
            </div>

            <!-- Bottom red sweep line -->
            <div
              class="absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-500 ease-out group-hover:w-full"
              style="background: linear-gradient(90deg, #8B0101, #ef4444);"
            />
          </template>

        </NuxtLink>
      </div>
    </div>
  </section>
</template>