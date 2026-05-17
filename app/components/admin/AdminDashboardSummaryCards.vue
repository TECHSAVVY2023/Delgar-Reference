<script setup lang="ts">
import { useAdminDashboardSummaryCards } from '~/composables/useAdminDashboardSummaryCards';
import SummaryCard from "./SummaryCard.vue";

const { cardConfigs } = useAdminDashboardSummaryCards();
</script>

<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
    <SummaryCard
      v-for="config in cardConfigs"
      :key="config.title"
      :title="config.title"
      :icon="config.icon"
      :link="config.link"
      :products="config.products"
      :show-quantity="config.showQuantity"
      :quantity-label="config.quantityLabel"
    />
  </div>
</template>