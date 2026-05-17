<script setup lang="ts">
const props = defineProps({
  title: { type: String, default: "Products" },
});
</script>

<template>
  <div class="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4 sm:py-5 lg:py-6">
    <div class="mb-1 sm:mb-2">
      <div class="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-600">
        <NuxtLink to="/admin/admindashboard" class="hover:text-[#8B0101] transition-colors">Dashboard</NuxtLink>
        <span class="text-gray-400">›</span>
        <span class="text-gray-900 font-medium">{{ title }}</span>
      </div>
    </div>

    <div class="flex items-center justify-between gap-3">
      <h1 class="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">{{ title }}</h1>
      <div class="flex items-center gap-2 shrink-0">
        <slot name="actions" />
      </div>
    </div>
  </div>
</template>