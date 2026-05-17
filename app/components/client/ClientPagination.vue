
<template>
  <div class="flex justify-center items-center gap-2 py-8">
    <!-- Previous Page Button -->
    <button
      type="button"
      :disabled="currentPage === 1"
      class="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-full hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
      :aria-label="`Go to previous page (Page ${Math.max(1, currentPage - 1)} of ${totalPages})`"
      @click="handlePrevPage"
    >
      <Icon name="mdi:chevron-left" class="w-5 h-5" />
    </button>

    <!-- Page Numbers -->
    <div class="flex gap-1">
      <button
        v-for="(page, index) in visiblePages"
        :key="`page-${index}`"
        type="button"
        :disabled="isEllipsis(page)"
        :class="[
          'w-10 h-10 flex items-center justify-center rounded-full font-medium transition',
          currentPage === page
            ? 'text-white'
            : 'border border-gray-300 hover:bg-gray-50',
        ]"
        :style="{
          backgroundColor: currentPage === page ? BRAND_COLOR : 'transparent',
        }"
        :aria-label="`${isEllipsis(page) ? 'More pages' : `Page ${page}`}${currentPage === page ? ' (current page)' : ''}`"
        :aria-current="currentPage === page ? 'page' : undefined"
        @click="handlePageClick(page)"
      >
        {{ page }}
      </button>
    </div>

    <!-- Next Page Button -->
    <button
      type="button"
      :disabled="currentPage === totalPages"
      class="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-full hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
      :aria-label="`Go to next page (Page ${Math.min(totalPages, currentPage + 1)} of ${totalPages})`"
      @click="handleNextPage"
    >
      <Icon name="mdi:chevron-right" class="w-5 h-5" />
    </button>
  </div>
</template>


<script setup lang="ts">
import { computed } from 'vue';

/**
 * Pagination Component
 * Displays page navigation with previous/next buttons and page number buttons
 * Supports large page counts with smart button limiting (shows max 7 pages)
 */

// Design constants
const BRAND_COLOR = '#8B0101';
const MAX_VISIBLE_PAGES = 7;

const props = defineProps<{
  currentPage: number;
  totalPages: number;
}>();

const emit = defineEmits<{
  "update:currentPage": [value: number];
}>();

/**
 * Calculate which page numbers to display
 * Shows current page + surrounding pages, with ellipsis for large counts
 */
const visiblePages = computed(() => {
  if (props.totalPages <= MAX_VISIBLE_PAGES) {
    return Array.from({ length: props.totalPages }, (_, i) => i + 1);
  }

  const pages: (number | string)[] = [];
  const halfWindow = Math.floor(MAX_VISIBLE_PAGES / 2);
  let start = Math.max(1, props.currentPage - halfWindow);
  let end = Math.min(props.totalPages, start + MAX_VISIBLE_PAGES - 1);

  if (end - start < MAX_VISIBLE_PAGES - 1) {
    start = Math.max(1, end - MAX_VISIBLE_PAGES + 1);
  }

  // Add first page
  if (start > 1) {
    pages.push(1);
    if (start > 2) pages.push('...');
  }

  // Add visible range
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  // Add last page
  if (end < props.totalPages) {
    if (end < props.totalPages - 1) pages.push('...');
    pages.push(props.totalPages);
  }

  return pages;
});

/**
 * Check if page number is ellipsis placeholder
 */
function isEllipsis(page: number | string): boolean {
  return page === '...';
}

/**
 * Handle previous page click
 */
function handlePrevPage() {
  emit('update:currentPage', Math.max(1, props.currentPage - 1));
}

/**
 * Handle next page click
 */
function handleNextPage() {
  emit('update:currentPage', Math.min(props.totalPages, props.currentPage + 1));
}

/**
 * Handle page number click
 */
function handlePageClick(page: number | string) {
  if (!isEllipsis(page)) {
    emit('update:currentPage', page as number);
  }
}
</script>
