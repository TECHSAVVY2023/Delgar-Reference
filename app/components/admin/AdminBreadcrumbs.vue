<script setup lang="ts">
const props = defineProps<{
  items: Array<{ label: string; to?: string; active?: boolean }>;
  title: string;
}>();
</script>

<template>
  <div class="bg-white border-b border-gray-200 px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 sm:mb-0 mb-0">
      <div>
        <div class="flex items-center flex-wrap gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 mb-1.5 sm:mb-2">
          <template v-for="(item, index) in props.items" :key="item.label + index">
            <NuxtLink v-if="item.to" :to="item.to" class="hover:text-[#8B0101] truncate max-w-20 sm:max-w-none">{{ item.label }}</NuxtLink>
            <span v-else :class="item.active ? 'text-gray-900 font-medium' : ''" class="truncate max-w-20 sm:max-w-none">{{ item.label }}</span>
            <span v-if="index < props.items.length - 1" class="text-gray-400 shrink-0">›</span>
          </template>
        </div>
        <h1 class="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 leading-tight">{{ props.title }}</h1>
      </div>
      <div class="shrink-0">
        <slot name="actions" />
      </div>
    </div>
  </div>
</template>