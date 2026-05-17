<script setup lang="ts">
import { BRAND_COLOR } from '~/composables/constants/activityLogs';

const SELECT_CLASSES = "px-3 sm:px-4 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-0";

const props = defineProps<{
  searchQuery: string;
  typeFilter: string;
  entityFilter: string;
  typeOptions: string[];
  entityOptions: string[];
}>();

const emit = defineEmits<{
  (event: 'update:searchQuery', value: string): void;
  (event: 'update:typeFilter', value: string): void;
  (event: 'update:entityFilter', value: string): void;
  (event: 'exportPdf'): void;
  (event: 'exportExcel'): void;
  (event: 'refresh'): void;
}>();
</script>

<template>
  <div class="bg-white border-b border-gray-200 px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6">
    <!-- Header row -->
    <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3 sm:mb-4">
      <div>
        <div class="flex items-center flex-wrap gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 mb-1.5 sm:mb-2">
          <NuxtLink to="/admin/admindashboard" class="hover:text-[#8B0101]">Dashboard</NuxtLink>
          <span class="text-gray-400">›</span>
          <span class="text-gray-900 font-medium">Activity Logs</span>
        </div>
        <h1 class="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 leading-tight">Activity Logs</h1>
        <p class="text-xs sm:text-sm text-gray-500 mt-0.5 sm:mt-1">View and filter system activity</p>
      </div>
      <div class="flex items-center gap-1 sm:gap-2 sm:border-l sm:border-gray-200 sm:pl-3 flex-shrink-0">
        <button class="p-1.5 sm:p-2.5 hover:bg-gray-100 rounded-lg transition" title="Export to PDF" @click.prevent="emit('exportPdf')">
          <Icon name="mdi:file-pdf" class="w-5 h-5 sm:w-7 sm:h-7 text-red-500" />
        </button>
        <button class="p-1.5 sm:p-2.5 hover:bg-gray-100 rounded-lg transition" title="Export to Excel" @click.prevent="emit('exportExcel')">
          <Icon name="mdi:file-excel" class="w-5 h-5 sm:w-7 sm:h-7 text-green-600" />
        </button>
        <button class="p-1.5 sm:p-2.5 hover:bg-gray-100 rounded-lg transition" title="Refresh" @click.prevent="emit('refresh')">
          <Icon name="mdi:refresh" class="w-5 h-5 sm:w-7 sm:h-7 text-gray-600" />
        </button>
      </div>
    </div>

    <!-- Filters row -->
    <div class="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2 sm:gap-4">
      <!-- Search -->
      <div class="flex-1 min-w-0 sm:min-w-[200px] flex items-center gap-2 bg-gray-100 rounded-lg px-3 sm:px-4 py-2">
        <Icon name="mdi:magnify" class="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 shrink-0" />
        <input
          :value="props.searchQuery"
          type="text"
          placeholder="Search action, user or details..."
          class="bg-transparent outline-none text-xs sm:text-sm flex-1 min-w-0"
          @input="(e: Event) => emit('update:searchQuery', (e.target as HTMLInputElement).value)"
        />
      </div>

      <!-- Type + Entity filters -->
      <div class="flex items-center gap-2 flex-wrap sm:flex-nowrap">
        <div class="flex items-center gap-1.5 sm:gap-2 flex-1 sm:flex-none">
          <label class="text-xs sm:text-sm font-medium text-gray-700 whitespace-nowrap flex-shrink-0">Type</label>
          <select
            :value="props.typeFilter"
            @change="(e: Event) => emit('update:typeFilter', (e.target as HTMLSelectElement).value)"
            :class="SELECT_CLASSES + ' flex-1 sm:flex-none'"
            :style="{ '--tw-ring-color': BRAND_COLOR }"
          >
            <option v-for="opt in props.typeOptions" :key="opt" :value="opt">{{ opt }}</option>
          </select>
        </div>
        <div class="flex items-center gap-1.5 sm:gap-2 flex-1 sm:flex-none">
          <label class="text-xs sm:text-sm font-medium text-gray-700 whitespace-nowrap flex-shrink-0">Entity</label>
          <select
            :value="props.entityFilter"
            @change="(e: Event) => emit('update:entityFilter', (e.target as HTMLSelectElement).value)"
            :class="SELECT_CLASSES + ' flex-1 sm:flex-none'"
            :style="{ '--tw-ring-color': BRAND_COLOR }"
          >
            <option v-for="opt in props.entityOptions" :key="opt" :value="opt">{{ opt }}</option>
          </select>
        </div>
      </div>
    </div>
  </div>
</template>