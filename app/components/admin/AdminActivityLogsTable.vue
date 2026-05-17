<script setup lang="ts">

export interface ActivityLog {
  id: number;
  timestamp: string;
  action: string;
  user: string;
  entity: string;
  details: string;
  type: string;
}

const props = defineProps<{
  logs: ActivityLog[];
  formatTimestamp: (iso: string) => string;
  typeBadgeClass: (type: string) => string;
  entityLabel: (entity: string) => string;
}>();
</script>

<template>
  <div class="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
    <div class="overflow-x-auto">
      <table class="w-full border-collapse min-w-[540px]">
        <!-- Head -->
        <thead>
          <tr class="border-b border-gray-100 bg-gray-50/80">
            <th class="px-3 sm:px-5 py-3 sm:py-3.5 text-left text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">
              Time
            </th>
            <th class="px-3 sm:px-5 py-3 sm:py-3.5 text-left text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Action
            </th>
            <th class="px-3 sm:px-5 py-3 sm:py-3.5 text-left text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              User
            </th>
            <th class="hidden md:table-cell px-3 sm:px-5 py-3 sm:py-3.5 text-left text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Entity
            </th>
            <th class="hidden lg:table-cell px-3 sm:px-5 py-3 sm:py-3.5 text-left text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Details
            </th>
            <th class="px-3 sm:px-5 py-3 sm:py-3.5 text-left text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Type
            </th>
          </tr>
        </thead>

        <!-- Body -->
        <tbody>
          <tr
            v-for="log in props.logs"
            :key="log.id"
            class="group border-b border-gray-100 last:border-0 hover:bg-gray-50/60 transition-colors duration-150"
          >
            <!-- Time -->
            <td class="px-3 sm:px-5 py-3 sm:py-4 whitespace-nowrap">
              <span class="inline-flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs text-gray-400 font-medium">
                <Icon name="mdi:clock-outline" class="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gray-300 shrink-0" />
                {{ props.formatTimestamp(log.timestamp) }}
              </span>
            </td>

            <!-- Action -->
            <td class="px-3 sm:px-5 py-3 sm:py-4">
              <span class="text-xs sm:text-sm font-semibold text-gray-900">{{ log.action }}</span>
            </td>

            <!-- User -->
            <td class="px-3 sm:px-5 py-3 sm:py-4">
              <span class="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-gray-100 font-mono text-[10px] sm:text-[11px] text-gray-500 tracking-tight">
                <Icon name="mdi:account-outline" class="w-2.5 h-2.5 sm:w-3 sm:h-3 text-gray-400 shrink-0" />
                {{ log.user }}
              </span>
            </td>

            <!-- Entity (hidden on small screens) -->
            <td class="hidden md:table-cell px-3 sm:px-5 py-3 sm:py-4">
              <span class="inline-flex items-center px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-gray-50 border border-gray-200 text-[10px] sm:text-xs text-gray-600 font-medium">
                {{ props.entityLabel(log.entity) }}
              </span>
            </td>

            <!-- Details (hidden on smaller screens) -->
            <td class="hidden lg:table-cell px-3 sm:px-5 py-3 sm:py-4 max-w-xs">
              <p
                class="text-xs sm:text-sm text-gray-500 truncate group-hover:text-gray-700 transition-colors duration-150"
                :title="log.details"
              >
                {{ log.details }}
              </p>
            </td>

            <!-- Type -->
            <td class="px-3 sm:px-5 py-3 sm:py-4">
              <span
                :class="[
                  'inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-semibold',
                  props.typeBadgeClass(log.type)
                ]"
              >
                {{ log.type }}
              </span>
            </td>
          </tr>

          <!-- Empty state -->
          <tr v-if="props.logs.length === 0">
            <td colspan="6" class="py-12 sm:py-16 text-center">
              <div class="flex flex-col items-center gap-2 sm:gap-3">
                <div class="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gray-100 flex items-center justify-center">
                  <Icon name="mdi:text-box-search-outline" class="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
                </div>
                <p class="text-xs sm:text-sm text-gray-400 font-medium">No activity logs found</p>
                <p class="text-[10px] sm:text-xs text-gray-300">Try adjusting your search or filters</p>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>