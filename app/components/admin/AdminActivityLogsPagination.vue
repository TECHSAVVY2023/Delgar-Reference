<script setup lang="ts">
import { BRAND_COLOR } from '~/composables/constants/activityLogs';

const SELECT_CLASSES = "px-2 sm:px-3 py-1 border border-gray-300 rounded-lg text-xs sm:text-sm bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-0";

const props = defineProps<{
  currentPage: number;
  totalPages: number;
  rowsPerPage: number;
  visiblePageNumbers: number[];
}>();

const emit = defineEmits<{
  (event: 'update:currentPage', value: number): void;
  (event: 'update:rowsPerPage', value: number): void;
}>();
</script>

<template>
  <div class="bg-white border-t border-gray-200 px-3 sm:px-6 md:px-8 py-3 sm:py-4 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-0">
    <!-- Left: rows + entry count -->
    <div class="flex items-center gap-2 sm:gap-4 w-full sm:w-auto justify-between sm:justify-start">
      <div class="flex items-center gap-1.5 sm:gap-2">
        <label class="text-xs sm:text-sm font-medium text-gray-700 whitespace-nowrap">Rows per page</label>
        <select
          :value="props.rowsPerPage"
          @change="(e: Event) => emit('update:rowsPerPage', Number((e.target as HTMLSelectElement).value))"
          :class="SELECT_CLASSES"
          :style="{ '--tw-ring-color': BRAND_COLOR }"
        >
          <option :value="5">5</option>
          <option :value="10">10</option>
          <option :value="15">15</option>
          <option :value="20">20</option>
        </select>
      </div>
      <span class="text-[10px] sm:text-sm text-gray-600 whitespace-nowrap">
        Showing {{ (props.currentPage - 1) * props.rowsPerPage + 1 }}–{{ Math.min(props.currentPage * props.rowsPerPage, props.totalPages * props.rowsPerPage) }} entries
      </span>
    </div>

    <!-- Right: page navigation -->
    <div class="flex items-center gap-1 sm:gap-2">
      <button
        @click="() => emit('update:currentPage', Math.max(1, props.currentPage - 1))"
        :disabled="props.currentPage === 1"
        class="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full border border-gray-300 hover:border-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition hover:bg-gray-50"
      >
        <Icon name="mdi:chevron-left" class="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
      </button>

      <div class="flex items-center gap-0.5 sm:gap-1">
        <button
          v-for="page in props.visiblePageNumbers"
          :key="page"
          @click="() => emit('update:currentPage', page)"
          :class="[
            'w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full text-xs sm:text-sm font-semibold transition',
            props.currentPage === page
              ? 'text-white'
              : 'border border-gray-300 text-gray-600 hover:border-gray-400 hover:bg-gray-50',
          ]"
          :style="props.currentPage === page ? { backgroundColor: BRAND_COLOR } : {}"
        >
          {{ page }}
        </button>
        <span v-if="props.totalPages > 5 && !props.visiblePageNumbers.includes(props.totalPages)" class="px-1 sm:px-2 text-gray-600 text-xs sm:text-sm">...</span>
        <button
          v-if="props.totalPages > 5 && !props.visiblePageNumbers.includes(props.totalPages)"
          @click="() => emit('update:currentPage', props.totalPages)"
          class="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full text-xs sm:text-sm font-semibold border border-gray-300 text-gray-600 hover:border-gray-400 hover:bg-gray-50 transition"
        >
          {{ props.totalPages }}
        </button>
      </div>

      <button
        @click="() => emit('update:currentPage', Math.min(props.totalPages, props.currentPage + 1))"
        :disabled="props.currentPage === props.totalPages"
        class="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full border border-gray-300 hover:border-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition hover:bg-gray-50"
      >
        <Icon name="mdi:chevron-right" class="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
      </button>
    </div>
  </div>
</template>