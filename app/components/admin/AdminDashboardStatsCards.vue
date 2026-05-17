<!--
  Stats Cards Component
  Displays 4 key metrics with dynamic calculations from products and dashboard data
  Each card links to relevant admin section
-->
<script setup lang="ts">
import { useAdminDashboardStatsCards } from '~/composables/useAdminDashboardStatsCards';

const { STAT_ROUTES, stats } = useAdminDashboardStatsCards();
</script>

<template>
  <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-4 sm:mb-6 lg:mb-8">
    <NuxtLink
      v-for="stat in stats"
      :key="stat.label"
      :to="STAT_ROUTES[stat.label] || '#'"
      :class="['rounded-xl p-4 sm:p-5 lg:p-6 text-white block transition hover:opacity-95', `bg-linear-to-br ${stat.color}`]"
    >
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0">
          <p class="text-xs sm:text-sm opacity-90 mb-1 sm:mb-2 leading-tight">{{ stat.label }}</p>
          <p class="text-2xl sm:text-3xl lg:text-4xl font-bold truncate">{{ stat.value }}</p>
        </div>
        <Icon :name="stat.icon" class="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 shrink-0 opacity-90" />
      </div>
    </NuxtLink>
  </div>
</template>