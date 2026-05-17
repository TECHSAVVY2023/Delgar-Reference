import { computed } from "vue";

export function useAdminCreatePricingStocks(props: { showStockFields?: boolean }) {
  const showStock = computed(() => props.showStockFields !== false);
  return { showStock };
}
