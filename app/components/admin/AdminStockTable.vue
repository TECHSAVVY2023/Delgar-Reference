<script setup lang="ts">
import type { StockEntry } from '~/composables/useStockData';
import { useAdminStockTable } from '~/composables/useAdminStockTable';

const props = defineProps<{
  entries: StockEntry[];
  isLowStock: (entry: StockEntry) => boolean;
  highlightSearch?: string;
}>();

const { isHighlighted } = useAdminStockTable(props);

const emit = defineEmits<{
  (event: 'edit', entry: StockEntry): void;
}>();
</script>

<template>
  <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
    <div class="overflow-x-auto">
      <table class="w-full border-collapse min-w-[520px]">
        <!-- Head -->
        <thead>
          <tr class="border-b border-gray-100 bg-gray-50/80">
            <th class="px-3 sm:px-5 py-3 sm:py-3.5 text-center w-8 sm:w-10">
              <input type="checkbox" class="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded border-gray-300 text-[#8B0101] focus:ring-[#8B0101] cursor-pointer" />
            </th>
            <th class="px-3 sm:px-5 py-3 sm:py-3.5 text-left text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Product Name
            </th>
            <th class="hidden sm:table-cell px-3 sm:px-5 py-3 sm:py-3.5 text-center text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Date ⬆
            </th>
            <th class="px-3 sm:px-5 py-3 sm:py-3.5 text-center text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Qty
            </th>
            <th class="hidden md:table-cell px-3 sm:px-5 py-3 sm:py-3.5 text-center text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Threshold
            </th>
            <th class="px-3 sm:px-5 py-3 sm:py-3.5 text-center text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Status
            </th>
            <th class="px-3 sm:px-5 py-3 sm:py-3.5 text-center text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Actions
            </th>
          </tr>
        </thead>

        <!-- Body -->
        <tbody>
          <tr
            v-for="entry in props.entries"
            :key="entry.id"
            :class="[
              'group border-b border-gray-100 last:border-0 transition-colors duration-150',
              isHighlighted(entry) ? 'bg-yellow-50 ring-1 ring-yellow-300' : 'hover:bg-red-50/20'
            ]"
          >
            <!-- Checkbox -->
            <td class="px-3 sm:px-5 py-3 sm:py-4 text-center">
              <input type="checkbox" class="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded border-gray-300 text-[#8B0101] focus:ring-[#8B0101] cursor-pointer" />
            </td>

            <!-- Product Name -->
            <td class="px-3 sm:px-5 py-3 sm:py-4 text-left">
              <div class="flex items-center gap-2 sm:gap-3">
                <div class="w-7 h-7 sm:w-9 sm:h-9 rounded-xl bg-gray-100 flex items-center justify-center shrink-0 overflow-hidden
                            ring-2 ring-transparent group-hover:ring-red-200/60 transition-all duration-200 shadow-sm">
                  <img v-if="entry.image" :src="entry.image" :alt="entry.productName" class="w-full h-full object-cover" />
                  <Icon v-else name="mdi:fish" class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />
                </div>
                <span class="text-xs sm:text-sm font-semibold text-gray-900 leading-tight">{{ entry.productName }}</span>
              </div>
            </td>

            <!-- Date (hidden on mobile) -->
            <td class="hidden sm:table-cell px-3 sm:px-5 py-3 sm:py-4 text-[10px] sm:text-xs text-gray-400 font-medium text-center">
              {{ entry.date }}
            </td>

            <!-- Qty -->
            <td class="px-3 sm:px-5 py-3 sm:py-4 text-center">
              <span
                :class="[
                  'inline-flex items-center justify-center w-8 h-6 sm:w-10 sm:h-7 rounded-lg text-xs sm:text-sm font-bold',
                  props.isLowStock(entry) ? 'bg-red-50 text-red-600' : 'bg-gray-100 text-gray-700'
                ]"
              >
                {{ entry.qty }}
              </span>
            </td>

            <!-- Threshold (hidden on mobile) -->
            <td class="hidden md:table-cell px-3 sm:px-5 py-3 sm:py-4 text-center">
              <span class="inline-flex items-center justify-center px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-gray-100 text-[10px] sm:text-xs text-gray-500 font-mono">
                {{ entry.threshold }}
              </span>
            </td>

            <!-- Status -->
            <td class="px-3 sm:px-5 py-3 sm:py-4 text-center">
              <span
                :class="[
                  'inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold',
                  props.isLowStock(entry)
                    ? 'bg-red-50 text-red-600 ring-1 ring-red-200'
                    : 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200',
                ]"
              >
                <span :class="['w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full flex-shrink-0', props.isLowStock(entry) ? 'bg-red-500' : 'bg-emerald-500']" />
                {{ props.isLowStock(entry) ? 'Low Stock' : 'OK' }}
              </span>
            </td>

            <!-- Actions -->
            <td class="px-3 sm:px-5 py-3 sm:py-4 text-center">
              <button
                @click="() => emit('edit', entry)"
                title="Edit"
                class="group/btn p-1.5 sm:p-2 rounded-lg text-gray-400 transition-all duration-150 active:scale-90 hover:text-amber-600 hover:bg-amber-50"
              >
                <Icon name="mdi:pencil" class="w-4 h-4 transition-transform duration-150 group-hover/btn:scale-110" />
              </button>
            </td>
          </tr>

          <!-- Empty state -->
          <tr v-if="!props.entries.length">
            <td colspan="7" class="py-12 sm:py-16 text-center">
              <div class="flex flex-col items-center gap-2 sm:gap-3">
                <div class="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gray-100 flex items-center justify-center">
                  <Icon name="mdi:package-variant-closed" class="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
                </div>
                <p class="text-xs sm:text-sm text-gray-400 font-medium">No stock entries found</p>
                <p class="text-[10px] sm:text-xs text-gray-300">Try adjusting your search or filters</p>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>