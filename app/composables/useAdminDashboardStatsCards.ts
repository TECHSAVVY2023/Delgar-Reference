import { computed, onMounted } from "vue";
import { useDashboardData } from "~/composables/useDashboardData";
import { useProductsData } from "~/composables/useProductsData";

export function useAdminDashboardStatsCards() {
  const { dashboard } = useDashboardData();
  const { products, fetchProducts } = useProductsData();

  onMounted(async () => {
    await fetchProducts();
  });

  const STAT_ROUTES: Record<string, string> = {
    "Total Products": "/admin/products",
    "Total Stock Quantity": "/admin/stock",
    "Low Stock Items": "/admin/stock?stockFilter=low",
    "Expiring Soon": "/admin/products?expiredFilter=expired",
  };

  const totalProducts = computed(() => products.value.length);
  const totalStockQuantity = computed(() =>
    products.value.reduce((sum, product) => sum + (product.quantity ?? 0), 0)
  );
  const lowStockCount = computed(() =>
    products.value.filter((product) =>
      product.quantity !== undefined &&
      product.threshold !== undefined &&
      product.quantity <= product.threshold
    ).length
  );
  const expiringSoonCount = computed(() => {
    const today = new Date();
    const futureLimit = new Date(today);
    futureLimit.setDate(today.getDate() + 30);
    return products.value.filter((product) => {
      if (!product.expirationDate) return false;
      const date = new Date(product.expirationDate);
      return date >= today && date <= futureLimit;
    }).length;
  });

  const stats = computed(() => {
    const base = dashboard.value.stats;
    const valueMap: Record<string, string> = {
      "Total Products": String(totalProducts.value),
      "Total Stock Quantity": String(totalStockQuantity.value),
      "Low Stock Items": String(lowStockCount.value),
      "Expiring Soon": String(expiringSoonCount.value),
    };
    return base.map((s: any) => ({ ...s, value: valueMap[s.label] || s.value }));
  });

  return {
    STAT_ROUTES,
    stats
  };
}
