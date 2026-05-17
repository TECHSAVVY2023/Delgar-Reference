<script setup lang="ts">
import { useAdminProductsTable } from '~/composables/useAdminProductsTable';

const props = defineProps<{
  products: Array<Record<string, any>>;
  isProductExpired: (expirationDate: string) => boolean;
}>();
const emit = defineEmits<{
  (event: "archive", productId: string): void;
  (event: "edit", productId: string): void;
  (event: "delete", productId: string): void;
  (event: "archiveAll", productIds: string[]): void;
}>();

const {
  allColumns,
  isMobile,
  visibleColumns,
  showColumnPicker,
  toggleColumn,
  selectedProductIds,
  selectedCount,
  allSelected,
  toggleSelection,
  toggleSelectAll,
  archiveAllSelected,
  isVisible,
  visibleColumnList
} = useAdminProductsTable(props, emit);
</script>

<template>
  <div class="flex flex-col">

    <!-- Toolbar -->
    <div class="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-2.5 bg-white border border-gray-200 border-b-0 rounded-t-2xl">
      <div class="flex items-center gap-2 sm:gap-3">
        <span class="text-[10px] font-bold text-gray-300 uppercase tracking-widest hidden sm:inline">
          {{ visibleColumns.size }} / {{ allColumns.length }} columns
        </span>
        <button
          v-if="selectedCount > 0"
          @click="archiveAllSelected"
          class="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 text-xs font-semibold text-white bg-[#8B0101] rounded-xl hover:bg-[#6B0001] transition"
        >
          <Icon name="mdi:archive" class="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          <span class="hidden sm:inline">Archive all ({{ selectedCount }})</span>
          <span class="sm:hidden">Archive ({{ selectedCount }})</span>
        </button>
      </div>

      <!-- Column picker -->
      <div class="relative">
        <button
          @click="showColumnPicker = !showColumnPicker"
          :class="[
            'relative flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 text-xs font-semibold rounded-xl border transition-all duration-150 overflow-hidden group',
            showColumnPicker
              ? 'bg-[#8B0101]/5 border-[#8B0101]/20 text-[#8B0101]'
              : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300 hover:bg-gray-50'
          ]"
        >
          <div :class="['absolute left-0 top-1/2 -translate-y-1/2 w-0.75 rounded-r-full transition-all duration-300', showColumnPicker ? 'h-5 bg-[#8B0101]' : 'h-0']" />
          <Icon name="mdi:table-column" class="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          Columns
          <span
            :class="[
              'inline-flex items-center justify-center w-3.5 h-3.5 sm:w-4 sm:h-4 text-[10px] font-bold rounded-full transition-colors',
              showColumnPicker ? 'bg-[#8B0101] text-white' : 'bg-gray-200 text-gray-500'
            ]"
          >
            {{ visibleColumns.size }}
          </span>
          <Icon :name="showColumnPicker ? 'mdi:chevron-up' : 'mdi:chevron-down'" class="w-3 h-3 sm:w-3.5 sm:h-3.5" />
        </button>

        <!-- Dropdown -->
        <Transition
          enter-active-class="transition-all duration-200 ease-out"
          enter-from-class="opacity-0 translate-y-1 scale-95"
          enter-to-class="opacity-100 translate-y-0 scale-100"
          leave-active-class="transition-all duration-150 ease-in"
          leave-from-class="opacity-100 translate-y-0 scale-100"
          leave-to-class="opacity-0 translate-y-1 scale-95"
        >
          <div
            v-if="showColumnPicker"
            class="absolute right-0 top-full mt-2 z-50 bg-white rounded-2xl border border-gray-200 shadow-xl shadow-gray-200/60 p-2 min-w-40 sm:min-w-47.5"
          >
            <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2 pb-2 pt-1">Toggle Columns</p>
            <button
              v-for="col in allColumns"
              :key="col.key"
              @click="toggleColumn(col.key)"
              :class="[
                'flex items-center gap-2 sm:gap-2.5 w-full px-2 py-1.5 rounded-xl transition-colors group',
                isVisible(col.key) ? 'hover:bg-red-50/50' : 'hover:bg-gray-50'
              ]"
            >
              <span
                :class="[
                  'flex items-center justify-center w-4 h-4 rounded-md border transition-all duration-150 shrink-0',
                  isVisible(col.key)
                    ? 'bg-[#8B0101] border-[#8B0101]'
                    : 'bg-white border-gray-300 group-hover:border-gray-400'
                ]"
              >
                <Icon v-if="isVisible(col.key)" name="mdi:check" class="w-3 h-3 text-white" />
              </span>
              <span :class="['text-xs sm:text-sm font-medium transition-colors', isVisible(col.key) ? 'text-gray-800' : 'text-gray-500']">
                {{ col.label }}
              </span>
            </button>
          </div>
        </Transition>
      </div>
    </div>

    <!-- Table -->
    <div class="bg-white rounded-b-2xl border border-gray-200 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full border-collapse">
          <thead>
            <tr class="bg-gray-50/80 border-b border-gray-200">
              <th class="px-3 sm:px-5 py-3 sm:py-3.5 text-center w-8 sm:w-10">
                <input
                  type="checkbox"
                  class="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded border-gray-300 cursor-pointer accent-[#8B0101]"
                  :checked="allSelected"
                  @change="toggleSelectAll"
                />
              </th>
              <th v-if="isVisible('sku')" class="px-3 sm:px-5 py-3 sm:py-3.5 text-center text-[10px] font-bold text-gray-900 uppercase tracking-widest whitespace-nowrap">SKU #</th>
              <th v-if="isVisible('image')" class="px-3 sm:px-5 py-3 sm:py-3.5 text-center text-[10px] font-bold text-gray-900 uppercase tracking-widest">Image</th>
              <th v-if="isVisible('name')" class="px-3 sm:px-5 py-3 sm:py-3.5 text-left text-[10px] font-bold text-gray-900 uppercase tracking-widest">Product Name</th>
              <th v-if="isVisible('category')" class="px-3 sm:px-5 py-3 sm:py-3.5 text-center text-[10px] font-bold text-gray-900 uppercase tracking-widest">Category</th>
              <th v-if="isVisible('brand')" class="px-3 sm:px-5 py-3 sm:py-3.5 text-center text-[10px] font-bold text-gray-900 uppercase tracking-widest">Brand</th>
              <th v-if="isVisible('status')" class="px-3 sm:px-5 py-3 sm:py-3.5 text-center text-[10px] font-bold text-gray-900 uppercase tracking-widest">Status</th>
              <th v-if="isVisible('retailPrice')" class="px-3 sm:px-5 py-3 sm:py-3.5 text-center text-[10px] font-bold text-gray-900 uppercase tracking-widest whitespace-nowrap">Retail Price</th>
              <th v-if="isVisible('wholesalePrice')" class="px-3 sm:px-5 py-3 sm:py-3.5 text-center text-[10px] font-bold text-gray-900 uppercase tracking-widest whitespace-nowrap">Wholesale Price</th>
              <th v-if="isVisible('unit')" class="px-3 sm:px-5 py-3 sm:py-3.5 text-center text-[10px] font-bold text-gray-900 uppercase tracking-widest">Unit</th>
              <th v-if="isVisible('expirationDate')" class="px-3 sm:px-5 py-3 sm:py-3.5 text-center text-[10px] font-bold text-gray-900 uppercase tracking-widest whitespace-nowrap">Expiration Date</th>
              <th class="px-3 sm:px-5 py-3 sm:py-3.5 text-center text-[10px] font-bold text-gray-900 uppercase tracking-widest">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr
              v-for="product in products"
              :key="product.id"
              class="group hover:bg-gray-50/60 transition-colors duration-100 relative"
            >
              <td class="px-3 sm:px-5 py-3 sm:py-3.5 text-center relative">
                <div class="absolute left-0 top-1/2 -translate-y-1/2 w-0.75 h-0 group-hover:h-6 bg-[#8B0101]/30 rounded-r-full transition-all duration-200" />
                <input
                  type="checkbox"
                  class="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded border-gray-300 cursor-pointer accent-[#8B0101]"
                  :checked="selectedProductIds.has(product.id)"
                  @change="toggleSelection(product.id)"
                />
              </td>

              <td v-if="isVisible('sku')" class="px-3 sm:px-5 py-3 sm:py-3.5 text-center">
                <span class="text-xs font-mono font-semibold text-gray-900 bg-gray-100 px-1.5 sm:px-2 py-0.5 rounded-lg">{{ product.id }}</span>
              </td>

              <td v-if="isVisible('image')" class="px-3 sm:px-5 py-3 sm:py-3.5 text-center">
                <div class="w-8 h-8 sm:w-10 sm:h-10 mx-auto rounded-xl overflow-hidden border border-gray-200">
                  <img v-if="product.image" :src="product.image" alt="product" class="w-full h-full object-cover" />
                  <div v-else class="w-full h-full bg-gray-100 flex items-center justify-center">
                    <Icon name="mdi:fish" class="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                  </div>
                </div>
              </td>

              <td v-if="isVisible('name')" class="px-3 sm:px-5 py-3 sm:py-3.5">
                <span class="text-xs sm:text-sm text-gray-800">{{ product.name }}</span>
              </td>

              <td v-if="isVisible('category')" class="px-3 sm:px-5 py-3 sm:py-3.5 text-center">
                <span class="text-xs text-gray-500 bg-gray-100 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full">{{ product.category }}</span>
              </td>

              <td v-if="isVisible('brand')" class="px-3 sm:px-5 py-3 sm:py-3.5 text-center">
                <span class="text-xs sm:text-sm text-gray-600 font-medium">{{ product.brand }}</span>
              </td>

              <td v-if="isVisible('status')" class="px-3 sm:px-5 py-3 sm:py-3.5 text-center">
                <span
                  :class="[
                    'inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-xs font-medium',
                    product.is_active
                      ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                      : 'bg-gray-100 text-gray-500 ring-1 ring-gray-200'
                  ]"
                >
                  <span :class="['w-1.5 h-1.5 rounded-full', product.is_active ? 'bg-emerald-500' : 'bg-gray-400']" />
                  {{ product.is_active ? 'Active' : 'Archived' }}
                </span>
              </td>

              <td v-if="isVisible('retailPrice')" class="px-3 sm:px-5 py-3 sm:py-3.5 text-center">
                <span class="text-xs sm:text-sm text-gray-900">{{ product.retailPrice !== null ? `₱${product.retailPrice}` : '—' }}</span>
              </td>

              <td v-if="isVisible('wholesalePrice')" class="px-3 sm:px-5 py-3 sm:py-3.5 text-center">
                <span class="text-xs sm:text-sm text-gray-900">{{ product.wholesalePrice !== null ? `₱${product.wholesalePrice}` : '—' }}</span>
              </td>

              <td v-if="isVisible('unit')" class="px-3 sm:px-5 py-3 sm:py-3.5 text-center">
                <span class="text-xs text-gray-400 uppercase tracking-wide">{{ product.unit }}</span>
              </td>

              <td v-if="isVisible('expirationDate')" class="px-3 sm:px-5 py-3 sm:py-3.5 text-center">
                <span
                  :class="[
                    'inline-flex items-center gap-1 sm:gap-1.5 text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full',
                    props.isProductExpired(product.expirationDate)
                      ? 'text-red-700 bg-red-50 ring-1 ring-red-200'
                      : 'text-gray-500 bg-gray-100'
                  ]"
                >
                  <span v-if="props.isProductExpired(product.expirationDate)" class="w-1.5 h-1.5 rounded-full bg-red-500" />
                  {{ product.expirationDate }}
                </span>
              </td>

              <!-- Actions -->
              <td class="px-3 sm:px-5 py-3 sm:py-3.5">
                <div class="flex items-center justify-center gap-0.5 sm:gap-1 opacity-60 group-hover:opacity-100 transition-opacity duration-150">
                  <button
                    @click="emit('archive', product.id)"
                    :class="[
                      'p-1 sm:p-1.5 rounded-xl transition-all duration-150',
                      product.is_active
                        ? 'text-gray-400 hover:text-blue-600 hover:bg-blue-50'
                        : 'text-gray-400 hover:text-emerald-600 hover:bg-emerald-50'
                    ]"
                    :title="product.is_active ? 'Archive' : 'Unarchive'"
                  >
                    <Icon :name="product.is_active ? 'mdi:archive' : 'mdi:archive-arrow-up'" class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                  <button
                    @click="emit('edit', product.id)"
                    class="p-1 sm:p-1.5 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-all duration-150"
                    title="Edit"
                  >
                    <Icon name="mdi:pencil" class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                  <button
                    @click="emit('delete', product.id)"
                    class="p-1 sm:p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-150"
                    title="Delete"
                  >
                    <Icon name="mdi:trash-can" class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                </div>
              </td>
            </tr>

            <!-- Empty state -->
            <tr v-if="!products.length">
              <td :colspan="visibleColumns.size + 2" class="py-12 sm:py-16 text-center">
                <div class="flex flex-col items-center gap-3 text-gray-400">
                  <Icon name="mdi:package-variant-closed" class="w-8 h-8 sm:w-10 sm:h-10 opacity-30" />
                  <p class="text-xs sm:text-sm font-medium">No products found</p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

  </div>
</template>