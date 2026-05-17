<script setup lang="ts">
import type { Category } from '~/composables/useCategory';
import { useAdminCategoryTable } from '~/composables/useAdminCategoryTable';

const props = defineProps<{
  items: Category[];
}>();

const emit = defineEmits(['edit', 'archive', 'delete'] as const);

const { getStatusBadgeClass, BRAND_COLOR } = useAdminCategoryTable();
</script>

<template>
  <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
    <div class="overflow-x-auto">
      <table class="w-full border-collapse min-w-[540px]">
        <!-- Head -->
        <thead>
          <tr class="border-b border-gray-100 bg-gray-50/80">
            <th class="px-3 sm:px-5 py-3 sm:py-3.5 text-center w-8 sm:w-10">
              <input
                type="checkbox"
                class="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded border-gray-300 cursor-pointer"
                :style="{ accentColor: BRAND_COLOR }"
                aria-label="Select all categories"
              />
            </th>
            <th class="px-3 sm:px-5 py-3 sm:py-3.5 text-center text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest w-16 sm:w-20">
              Image
            </th>
            <th class="px-3 sm:px-5 py-3 sm:py-3.5 text-center text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Category
            </th>
            <th class="px-3 sm:px-5 py-3 sm:py-3.5 text-center text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Slug
            </th>
            <th class="hidden md:table-cell px-3 sm:px-5 py-3 sm:py-3.5 text-center text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Created On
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
            v-for="item in props.items"
            :key="item.id"
            class="group border-b border-gray-100 last:border-0 hover:bg-amber-50/30 transition-colors duration-150"
          >
            <!-- Checkbox -->
            <td class="px-3 sm:px-5 py-3 sm:py-4 text-center">
              <input
                type="checkbox"
                class="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded border-gray-300 cursor-pointer"
                :style="{ accentColor: BRAND_COLOR }"
                :aria-label="`Select ${item.name}`"
              />
            </td>

            <!-- Image -->
            <td class="px-3 sm:px-5 py-3 sm:py-4 text-center">
              <div class="mx-auto h-8 w-8 sm:h-10 sm:w-10 overflow-hidden rounded-xl border border-gray-100 shadow-sm
                          ring-2 ring-transparent group-hover:ring-amber-200/60 transition-all duration-200">
                <img
                  v-if="item.image"
                  :src="item.image"
                  :alt="`${item.name} image`"
                  class="h-full w-full object-cover"
                />
                <div
                  v-else
                  class="h-full w-full bg-linear-to-br from-gray-100 to-gray-200 flex items-center justify-center"
                >
                  <Icon name="mdi:image-off-outline" class="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
                </div>
              </div>
            </td>

            <!-- Name -->
            <td class="px-3 sm:px-5 py-3 sm:py-4 text-xs sm:text-sm font-semibold text-gray-900 text-center">
              {{ item.name }}
            </td>

            <!-- Slug -->
            <td class="px-3 sm:px-5 py-3 sm:py-4 text-center">
              <span class="inline-flex items-center px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-gray-100 text-[10px] sm:text-xs text-gray-500 font-mono tracking-tight max-w-[80px] sm:max-w-none truncate">
                {{ item.slug }}
              </span>
            </td>

            <!-- Created On (hidden on small screens) -->
            <td class="hidden md:table-cell px-3 sm:px-5 py-3 sm:py-4 text-xs text-gray-400 text-center font-medium">
              {{ item.createdOn }}
            </td>

            <!-- Status -->
            <td class="px-3 sm:px-5 py-3 sm:py-4 text-center">
              <span
                :class="[
                  getStatusBadgeClass(item.status),
                  'inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold tracking-wide'
                ]"
              >
                <span
                  :class="[
                    'w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full flex-shrink-0',
                    item.status === 'Active' ? 'bg-emerald-500' : 'bg-gray-400'
                  ]"
                />
                {{ item.status }}
              </span>
            </td>

            <!-- Actions -->
            <td class="px-3 sm:px-5 py-3 sm:py-4 text-center">
              <div class="flex items-center justify-center gap-1 sm:gap-1.5">
                <button
                  @click="$emit('archive', item.id)"
                  :title="item.status === 'Active' ? 'Archive' : 'Unarchive'"
                  :aria-label="item.status === 'Active' ? `Archive ${item.name}` : `Unarchive ${item.name}`"
                  class="group/btn relative p-1.5 sm:p-2 rounded-lg text-gray-400 transition-all duration-150 active:scale-90
                         hover:text-amber-600 hover:bg-amber-50"
                >
                  <Icon
                    :name="item.status === 'Active' ? 'mdi:archive' : 'mdi:archive-arrow-up'"
                    class="w-4 h-4 transition-transform duration-150 group-hover/btn:scale-110"
                  />
                </button>

                <button
                  @click="$emit('edit', item.id)"
                  title="Edit"
                  :aria-label="`Edit ${item.name}`"
                  class="group/btn p-1.5 sm:p-2 rounded-lg text-gray-400 transition-all duration-150 active:scale-90
                         hover:text-blue-600 hover:bg-blue-50"
                >
                  <Icon name="mdi:pencil" class="w-4 h-4 transition-transform duration-150 group-hover/btn:scale-110" />
                </button>

                <button
                  @click="$emit('delete', item.id)"
                  title="Delete"
                  :aria-label="`Delete ${item.name}`"
                  class="group/btn p-1.5 sm:p-2 rounded-lg text-gray-400 transition-all duration-150 active:scale-90
                         hover:text-red-500 hover:bg-red-50"
                >
                  <Icon name="mdi:trash-can" class="w-4 h-4 transition-transform duration-150 group-hover/btn:scale-110" />
                </button>
              </div>
            </td>
          </tr>

          <!-- Empty state -->
          <tr v-if="!props.items.length">
            <td colspan="7" class="py-12 sm:py-16 text-center">
              <div class="flex flex-col items-center gap-2 sm:gap-3">
                <div class="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gray-100 flex items-center justify-center">
                  <Icon name="mdi:tag-off-outline" class="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
                </div>
                <p class="text-xs sm:text-sm text-gray-400 font-medium">No categories found</p>
                <p class="text-[10px] sm:text-xs text-gray-300">Try adjusting your search or filters</p>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>