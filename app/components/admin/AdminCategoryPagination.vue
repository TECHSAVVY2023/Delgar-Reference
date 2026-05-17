<script setup lang="ts">
import { BRAND_COLOR, ROWS_PER_PAGE_OPTIONS } from '~/composables/constants/category';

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

const onRowsPerPageChange = (e: Event) => {
  const value = Number((e.target as HTMLSelectElement).value);
  emit('update:rowsPerPage', value);
};

const goPrevious = () => emit('update:currentPage', Math.max(1, props.currentPage - 1));
const goNext = () => emit('update:currentPage', Math.min(props.totalPages, props.currentPage + 1));
const goToPage = (page: number) => emit('update:currentPage', page);
const goToLastPage = () => emit('update:currentPage', props.totalPages);
</script>

<template>
  <div class="bg-white border-t border-gray-200 px-3 sm:px-6 md:px-8 py-3 sm:py-4 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-0">
    <!-- Left: Rows per page -->
    <div class="flex items-center gap-2 sm:gap-4 w-full sm:w-auto justify-between sm:justify-start">
      <div class="flex items-center gap-1.5 sm:gap-2">
        <label for="rows-select" class="text-xs sm:text-sm font-medium text-gray-700 whitespace-nowrap">Rows per page</label>
        <select
          id="rows-select"
          :value="props.rowsPerPage"
          @change="onRowsPerPageChange"
          class="px-2 sm:px-3 py-1 border border-gray-300 rounded-lg text-xs sm:text-sm bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-0"
          :style="{ '--tw-ring-color': BRAND_COLOR }"
          aria-label="Rows per page"
        >
          <option v-for="option in ROWS_PER_PAGE_OPTIONS" :key="option" :value="option">{{ option }}</option>
        </select>
      </div>
      <span class="text-xs sm:text-sm text-gray-600">Entries</span>
    </div>

    <!-- Right: Page navigation -->
    <div class="flex items-center gap-1 sm:gap-2">
      <!-- Previous -->
      <button
        @click="goPrevious"
        :disabled="props.currentPage === 1"
        class="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full border border-gray-300 hover:border-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition hover:bg-gray-50"
        :aria-label="`Go to previous page`"
      >
        <Icon name="mdi:chevron-left" class="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
      </button>

      <!-- Page numbers -->
      <div class="flex items-center gap-0.5 sm:gap-1">
        <button
          v-for="page in props.visiblePageNumbers"
          :key="page"
          @click="goToPage(page)"
          :class="[
            'w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full text-xs sm:text-sm font-semibold transition',
            props.currentPage === page
              ? 'text-white'
              : 'border border-gray-300 text-gray-600 hover:border-gray-400 hover:bg-gray-50',
          ]"
          :style="props.currentPage === page ? { backgroundColor: BRAND_COLOR } : {}"
          :aria-label="`Go to page ${page}`"
          :aria-current="props.currentPage === page ? 'page' : undefined"
        >
          {{ page }}
        </button>

        <span v-if="props.totalPages > 5 && !props.visiblePageNumbers.includes(props.totalPages)" class="px-1 sm:px-2 text-gray-600 text-xs sm:text-sm">
          …
        </span>

        <button
          v-if="props.totalPages > 5 && !props.visiblePageNumbers.includes(props.totalPages)"
          @click="goToLastPage"
          class="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full text-xs sm:text-sm font-semibold border border-gray-300 text-gray-600 hover:border-gray-400 hover:bg-gray-50 transition"
          :aria-label="`Go to last page`"
        >
          {{ props.totalPages }}
        </button>
      </div>

      <!-- Next -->
      <button
        @click="goNext"
        :disabled="props.currentPage === props.totalPages"
        class="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full border border-gray-300 hover:border-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition hover:bg-gray-50"
        :aria-label="`Go to next page`"
      >
        <Icon name="mdi:chevron-right" class="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
      </button>
    </div>
  </div>
</template>