<template>
  <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden" style="font-family: 'Nunito Sans', sans-serif">

    <div class="px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-100">
      <div class="flex flex-col gap-3 sm:gap-4 md:flex-row md:items-start md:justify-between">

        <div>
          <p class="text-xs font-semibold tracking-widest text-red-700 uppercase mb-1">Revenue Analytics</p>
          <h2 class="text-base sm:text-lg font-bold text-gray-900">Product Sales</h2>
          <p class="text-xs text-gray-400 mt-0.5">Breakdown of total revenue by product</p>
          <div class="flex items-end gap-2 mt-2 sm:mt-3">
            <span class="text-xl sm:text-2xl font-bold text-gray-900 tabular-nums">{{ formatCurrency(totalSales) }}</span>
            <span class="text-sm text-gray-400 mb-0.5">total</span>
          </div>
        </div>

        <div class="flex flex-col items-start md:items-end gap-2 sm:gap-2.5">
          <div class="flex items-center gap-1 bg-gray-100 p-1 rounded-lg flex-wrap">
            <button
              v-for="tf in timeframes"
              :key="tf"
              @click="selectedTimeframe = tf"
              :class="[
                'px-2 sm:px-3 py-1 rounded-md text-xs font-semibold transition-all',
                selectedTimeframe === tf
                  ? 'bg-[#8B0101] text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-white'
              ]"
            >{{ tf }}</button>
          </div>

          <div class="flex items-center gap-2">
            <div class="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
              <button
                v-for="view in chartViews"
                :key="view.id"
                @click="selectedView = view.id"
                :title="view.label"
                :class="[
                  'w-6 h-6 sm:w-7 sm:h-7 rounded-md flex items-center justify-center transition-all',
                  selectedView === view.id
                    ? 'bg-[#8B0101] text-white shadow-sm'
                    : 'text-gray-400 hover:text-gray-600 hover:bg-white'
                ]"
              >
                <Icon :name="view.icon" class="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </button>
            </div>

            <button
              @click="exportSales"
              :disabled="isExporting"
              class="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 text-xs font-semibold hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <Icon :name="isExporting ? 'mdi:loading' : 'mdi:download'" :class="['w-3 h-3 sm:w-3.5 sm:h-3.5', isExporting && 'animate-spin']" />
              <span class="hidden sm:inline">{{ isExporting ? 'Exporting...' : 'Export' }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="p-4 sm:p-6">

      <div v-if="isLoading" class="h-60 sm:h-72 flex flex-col items-center justify-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center">
          <Icon name="mdi:loading" class="w-5 h-5 text-red-700 animate-spin" />
        </div>
        <p class="text-sm text-gray-400">Loading sales data...</p>
      </div>

      <div v-else-if="salesValues.length === 0" class="h-60 sm:h-72 flex flex-col items-center justify-center gap-2">
        <div class="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center">
          <Icon name="mdi:chart-line-variant" class="w-6 h-6 text-gray-300" />
        </div>
        <p class="text-sm font-semibold text-gray-400">No data for this period</p>
        <p class="text-xs text-gray-300">Try selecting a different timeframe</p>
      </div>

      <template v-else>

        <!-- HORIZONTAL BAR -->
        <div v-if="selectedView === 'hbar'" class="h-60 sm:h-72 overflow-y-auto flex flex-col gap-2 sm:gap-2.5 pr-1">
          <div
            v-for="(item, index) in sortedHbar"
            :key="index"
            class="flex items-center gap-2 sm:gap-3 group"
          >
            <span class="text-gray-300 text-xs w-4 text-right shrink-0">{{ index + 1 }}</span>
            <span class="text-gray-600 text-xs truncate shrink-0 w-24 sm:w-36">
              {{ truncateLabel(salesLabels[item.origIndex] || '', 24) }}
            </span>
            <div class="flex-1 bg-gray-100 rounded-full h-1.5 sm:h-2 overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-300 group-hover:opacity-80"
                :style="{ width: `${(item.value / maxValue) * 100}%`, background: 'linear-gradient(to right, #8B0101, #ef4444)' }"
              ></div>
            </div>
            <span class="text-gray-500 text-xs shrink-0 tabular-nums w-16 sm:w-20 text-right">{{ formatCurrency(item.value) }}</span>
          </div>
        </div>

        <!-- DONUT -->
        <div v-else-if="selectedView === 'pie'" class="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-4 sm:gap-6 items-start">
          <div class="relative mx-auto">
            <svg width="180" height="180" viewBox="0 0 200 200" class="w-40 h-40 sm:w-48 sm:h-48 lg:w-[200px] lg:h-[200px]">
              <g transform="translate(100,100)">
                <path
                  v-for="(slice, i) in pieSlices"
                  :key="i"
                  :d="slice.path"
                  :fill="slice.color"
                  class="cursor-pointer transition-opacity duration-200"
                  :opacity="activeSliceIndex === null || activeSliceIndex === i ? 1 : 0.25"
                  @mouseenter="hoveredIndex = i"
                  @mouseleave="hoveredIndex = selectedSlice"
                />
                <circle cx="0" cy="0" r="56" fill="white" />
                <text x="0" y="-6" text-anchor="middle" font-size="9" fill="#9ca3af" font-family="'Nunito Sans', sans-serif">Total</text>
                <text x="0" y="11" text-anchor="middle" font-size="13" font-weight="700" fill="#111827" font-family="'Nunito Sans', sans-serif">
                  {{ formatCurrencyShort(totalSales) }}
                </text>
              </g>
            </svg>
          </div>

          <div class="grid grid-cols-1 gap-1.5 sm:gap-2">
            <button
              v-for="(value, index) in salesValues"
              :key="index"
              type="button"
              @click="togglePieSelection(index)"
              @mouseenter="hoveredIndex = index"
              @mouseleave="hoveredIndex = selectedSlice"
              class="w-full text-left rounded-xl sm:rounded-2xl border px-2 sm:px-3 py-2 sm:py-3 transition-all"
              :class="activeSliceIndex === index
                ? 'border-red-600 bg-red-50'
                : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'"
            >
              <div class="flex items-center justify-between gap-2 sm:gap-3">
                <span class="inline-flex items-center gap-1.5 sm:gap-2 min-w-0">
                  <span class="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full shrink-0" :style="{ background: pieColors[index % pieColors.length] }"></span>
                  <span class="text-xs sm:text-sm font-semibold text-gray-800 truncate">{{ truncateLabel(salesLabels[index] || '', 24) }}</span>
                </span>
                <span class="text-xs text-gray-500 tabular-nums shrink-0">{{ formatCurrency(value) }}</span>
              </div>
              <p class="mt-0.5 sm:mt-1 text-xs text-gray-400">{{ ((value / totalSales) * 100).toFixed(1) }}%</p>
            </button>
          </div>
        </div>

        <!-- TABLE -->
        <div v-else-if="selectedView === 'table'" class="overflow-x-auto overflow-y-auto max-h-135">
          <table class="w-full text-xs sm:text-sm">
            <thead class="bg-gray-50 border-b border-gray-200">
              <tr>
                <th class="px-2 sm:px-4 py-2 sm:py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider w-8 sm:w-10">#</th>
                <th class="px-2 sm:px-4 py-2 sm:py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Product</th>
                <th class="px-2 sm:px-4 py-2 sm:py-3 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Sales</th>
                <th class="px-2 sm:px-4 py-2 sm:py-3 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Share</th>
                <th class="hidden sm:table-cell px-4 py-3 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider w-32">Bar</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(value, index) in salesValues"
                :key="index"
                class="border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors"
              >
                <td class="px-2 sm:px-4 py-2 sm:py-3 text-gray-300 text-xs">{{ index + 1 }}</td>
                <td class="px-2 sm:px-4 py-2 sm:py-3 text-gray-800 font-medium">{{ truncateLabel(salesLabels[index] || '', 40) }}</td>
                <td class="px-2 sm:px-4 py-2 sm:py-3 text-right text-gray-600 tabular-nums">{{ formatCurrency(value) }}</td>
                <td class="px-2 sm:px-4 py-2 sm:py-3 text-right">
                  <span class="inline-block bg-red-50 text-red-700 border border-red-100 text-xs font-semibold px-1.5 sm:px-2 py-0.5 rounded-md">
                    {{ ((value / totalSales) * 100).toFixed(1) }}%
                  </span>
                </td>
                <td class="hidden sm:table-cell px-4 py-3">
                  <div class="flex justify-end">
                    <div class="w-24 bg-gray-100 rounded-full h-1.5 overflow-hidden">
                      <div
                        class="h-full rounded-full"
                        :style="{ width: `${(value / maxValue) * 100}%`, background: 'linear-gradient(to right, #8B0101, #ef4444)' }"
                      ></div>
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAdminDashboardStockOverview } from '~/composables/useAdminDashboardStockOverview';

defineOptions({ ssr: false });

const {
  chartViews,
  pieColors,
  selectedTimeframe,
  selectedView,
  timeframes,
  salesLabels,
  salesValues,
  isLoading,
  isExporting,
  hoveredIndex,
  selectedSlice,
  totalSales,
  maxValue,
  sortedHbar,
  activeSliceIndex,
  pieSlices,
  togglePieSelection,
  formatCurrency,
  formatCurrencyShort,
  truncateLabel,
  exportSales
} = useAdminDashboardStockOverview();
</script>