<script setup lang="ts">
import { STATUS_OPTIONS } from '~/composables/constants/category';

const props = defineProps<{
  searchQuery: string;
  statusFilter: string;
}>();

const emit = defineEmits(['update:searchQuery', 'update:statusFilter', 'add-category'] as const);

const onSearchChange = (e: Event) => {
  const value = (e.target as HTMLInputElement).value;
  emit('update:searchQuery', value || '');
};

const onStatusChange = (e: Event) => {
  const value = (e.target as HTMLSelectElement).value;
  emit('update:statusFilter', value);
};
</script>

<template>
  <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-4 w-full">
    <!-- Search -->
    <div class="flex-1 flex items-center gap-2 bg-gray-100 rounded-lg px-3 sm:px-4 py-2">
      <Icon name="mdi:magnify" class="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 flex-shrink-0" />
      <input
        :value="props.searchQuery"
        @input="onSearchChange"
        type="text"
        placeholder="Search categories"
        class="bg-transparent outline-none text-xs sm:text-sm flex-1 min-w-0"
        aria-label="Search categories"
      />
    </div>
    <!-- Status filter -->
    <div class="flex items-center gap-2">
      <label for="status-filter" class="text-xs sm:text-sm font-medium text-gray-700 whitespace-nowrap flex-shrink-0">Status</label>
      <select
        id="status-filter"
        :value="props.statusFilter"
        @change="onStatusChange"
        class="flex-1 sm:flex-none px-3 sm:px-4 py-2 border border-gray-300 rounded-lg text-xs sm:text-sm bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-[#8B0101] focus:ring-offset-0"
        aria-label="Filter by status"
      >
        <option v-for="option in STATUS_OPTIONS" :key="option" :value="option">{{ option }}</option>
      </select>
    </div>
  </div>
</template>