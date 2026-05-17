<script setup lang="ts">
interface Props {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

interface Emits {
  (e: 'update:currentPage', page: number): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

const pages = computed(() => {
  const items: number[] = [];
  const maxVisible = 5;
  let startPage = Math.max(1, props.currentPage - Math.floor(maxVisible / 2));
  let endPage = Math.min(props.totalPages, startPage + maxVisible - 1);
  if (endPage - startPage + 1 < maxVisible) {
    startPage = Math.max(1, endPage - maxVisible + 1);
  }
  for (let i = startPage; i <= endPage; i++) {
    items.push(i);
  }
  return items;
});

const goToPage = (page: number) => {
  if (page >= 1 && page <= props.totalPages) {
    emit('update:currentPage', page);
  }
};

const firstPageNum = computed(() => pages.value[0] ?? 1);
const lastPageNum = computed(() => pages.value[pages.value.length - 1] ?? 1);
</script>

<template>
  <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0 py-2 sm:py-4">

    <!-- Info text -->
    <div class="text-xs sm:text-sm text-gray-600 text-center sm:text-left">
      Showing
      {{ (props.currentPage - 1) * props.itemsPerPage + 1 }}
      to
      {{ Math.min(props.currentPage * props.itemsPerPage, props.totalItems) }}
      of
      {{ props.totalItems }} users
    </div>

    <!-- Page controls -->
    <div class="flex gap-1 sm:gap-2 items-center justify-center sm:justify-end flex-wrap">

      <button
        @click="goToPage(props.currentPage - 1)"
        :disabled="props.currentPage === 1"
        class="px-2 sm:px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
      >
        <Icon name="mdi:chevron-left" class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
      </button>

      <div class="flex gap-1">
        <button
          v-if="firstPageNum > 1"
          @click="goToPage(1)"
          class="px-2 sm:px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-xs sm:text-sm"
        >
          1
        </button>
        <span v-if="firstPageNum > 2" class="px-1 sm:px-2 py-1 text-xs sm:text-sm">...</span>

        <button
          v-for="page in pages"
          :key="page"
          @click="goToPage(page)"
          :class="[
            'px-2 sm:px-3 py-1 rounded-lg text-xs sm:text-sm transition',
            page === props.currentPage
              ? 'bg-red-600 text-white'
              : 'border border-gray-300 hover:bg-gray-50'
          ]"
        >
          {{ page }}
        </button>

        <span v-if="lastPageNum < props.totalPages - 1" class="px-1 sm:px-2 py-1 text-xs sm:text-sm">...</span>
        <button
          v-if="lastPageNum < props.totalPages"
          @click="goToPage(props.totalPages)"
          class="px-2 sm:px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-xs sm:text-sm"
        >
          {{ props.totalPages }}
        </button>
      </div>

      <button
        @click="goToPage(props.currentPage + 1)"
        :disabled="props.currentPage === props.totalPages"
        class="px-2 sm:px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
      >
        <Icon name="mdi:chevron-right" class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
      </button>
    </div>
  </div>
</template>