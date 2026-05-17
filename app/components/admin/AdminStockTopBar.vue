<script setup lang="ts">
const props = defineProps<{
  searchQuery: string;
  selectedCategory: string;
  stockFilter: 'all' | 'low';
  categories: string[];
}>();

const emit = defineEmits<{
  (event: 'update:searchQuery', value: string): void;
  (event: 'update:selectedCategory', value: string): void;
  (event: 'update:stockFilter', value: 'all' | 'low'): void;
  (event: 'exportPdf'): void;
  (event: 'exportExcel'): void;
  (event: 'print'): void;
  (event: 'refresh'): void;
}>();

const onCategoryChange = (event: Event) => {
  const target = event.target as HTMLSelectElement | null;
  if (target) emit('update:selectedCategory', target.value);
};

const onStockFilterChange = (event: Event) => {
  const target = event.target as HTMLSelectElement | null;
  if (target) emit('update:stockFilter', target.value as 'all' | 'low');
};
</script>

<template>
  <div class="bg-white border-b border-gray-200 px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6">
    <!-- Header row -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 sm:mb-6">
      <div>
        <div class="flex items-center flex-wrap gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 mb-1.5 sm:mb-2">
          <NuxtLink to="/admin/admindashboard" class="hover:text-[#8B0101]">Dashboard</NuxtLink>
          <span class="text-gray-400">›</span>
          <span class="text-gray-900 font-medium">Manage Stock</span>
        </div>
        <h1 class="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 leading-tight">Manage Stock</h1>
      </div>
      <div class="flex items-center gap-0.5 sm:gap-1 flex-shrink-0">
        <button class="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition" title="Export to PDF" @click.prevent="emit('exportPdf')">
          <Icon name="mdi:file-pdf" class="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
        </button>
        <button class="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition" title="Export to Excel" @click.prevent="emit('exportExcel')">
          <Icon name="mdi:file-excel" class="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
        </button>
        <button class="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition" title="Print" @click.prevent="emit('print')">
          <Icon name="mdi:printer" class="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
        </button>
        <button class="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition" title="Refresh" @click.prevent="emit('refresh')">
          <Icon name="mdi:refresh" class="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
        </button>
      </div>
    </div>

    <!-- Filters row -->
    <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-4">
      <!-- Search -->
      <div class="flex-1 flex items-center gap-2 bg-gray-100 rounded-lg px-3 sm:px-4 py-2">
        <Icon name="mdi:magnify" class="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 flex-shrink-0" />
        <input
          :value="props.searchQuery"
          @input="(e: Event) => emit('update:searchQuery', (e.target as HTMLInputElement).value)"
          type="text"
          placeholder="Search"
          class="bg-transparent outline-none text-xs sm:text-sm flex-1 min-w-0"
        />
      </div>

      <!-- Dropdowns -->
      <div class="flex items-center gap-2 flex-wrap sm:flex-nowrap">
        <!-- Category -->
        <div class="relative flex items-center rounded-2xl border border-gray-200 bg-white hover:border-gray-300 transition-all duration-200 group overflow-hidden flex-1 sm:flex-none">
          <div class="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-0 group-hover:h-5 bg-[#8B0101] rounded-r-full transition-all duration-300" />
          <div class="pl-3 sm:pl-4 pr-2 sm:pr-2.5 flex items-center shrink-0">
            <Icon name="mdi:tag-outline" class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 group-hover:text-[#8B0101] transition-colors duration-200" />
          </div>
          <div class="w-px h-4 bg-gray-200 shrink-0" />
          <label class="pl-2 sm:pl-2.5 text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap shrink-0">Category</label>
          <select
            :value="props.selectedCategory"
            @change="onCategoryChange"
            class="text-xs sm:text-sm font-semibold text-gray-700 bg-transparent outline-none cursor-pointer appearance-none pl-1.5 sm:pl-2 pr-6 sm:pr-7 py-2 sm:py-2.5 min-w-0"
          >
            <option value="All">All</option>
            <option v-for="c in props.categories" :key="c" :value="c">{{ c }}</option>
          </select>
          <Icon name="mdi:chevron-down" class="absolute right-2 sm:right-3 w-3 h-3 sm:w-3.5 sm:h-3.5 text-gray-400 pointer-events-none" />
        </div>

        <!-- Stock filter -->
        <div class="relative flex items-center rounded-2xl border border-gray-200 bg-white hover:border-gray-300 transition-all duration-200 group overflow-hidden flex-1 sm:flex-none">
          <div class="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-0 group-hover:h-5 bg-[#8B0101] rounded-r-full transition-all duration-300" />
          <div class="pl-3 sm:pl-4 pr-2 sm:pr-2.5 flex items-center shrink-0">
            <Icon name="mdi:warehouse" class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 group-hover:text-[#8B0101] transition-colors duration-200" />
          </div>
          <div class="w-px h-4 bg-gray-200 shrink-0" />
          <label class="pl-2 sm:pl-2.5 text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap shrink-0">Stock</label>
          <select
            :value="props.stockFilter"
            @change="onStockFilterChange"
            class="text-xs sm:text-sm font-semibold text-gray-700 bg-transparent outline-none cursor-pointer appearance-none pl-1.5 sm:pl-2 pr-6 sm:pr-7 py-2 sm:py-2.5 min-w-0"
          >
            <option value="all">All</option>
            <option value="low">Low stock only</option>
          </select>
          <Icon name="mdi:chevron-down" class="absolute right-2 sm:right-3 w-3 h-3 sm:w-3.5 sm:h-3.5 text-gray-400 pointer-events-none" />
        </div>
      </div>
    </div>
  </div>
</template>