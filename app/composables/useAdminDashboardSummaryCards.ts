import { computed, onMounted } from "vue";
import { useProductsData } from "~/composables/useProductsData";

export function useAdminDashboardSummaryCards() {
  const { products, fetchProducts } = useProductsData();

  onMounted(async () => {
    await fetchProducts();
  });

  const DISPLAY_LIMIT = 2;

  const lowStockProducts = computed(() =>
    products.value
      .filter((product) => product.quantity <= product.threshold)
      .slice(0, DISPLAY_LIMIT)
      .map((product) => ({
        name: product.name,
        id: product.id,
        instock: String(product.quantity),
        img: "",
      }))
  );

  const expiringSoonProducts = computed(() => {
    const now = new Date();
    const future = new Date(now);
    future.setDate(now.getDate() + 30);
    return products.value
      .filter((product) => {
        if (!product.expirationDate) return false;
        const date = new Date(product.expirationDate);
        return date >= now && date <= future;
      })
      .slice(0, DISPLAY_LIMIT)
      .map((product) => ({
        name: product.name,
        id: product.id,
        quantity: product.quantity,
        img: "",
      }));
  });

  const outOfStockProducts = computed(() =>
    products.value
      .filter((product) => product.quantity <= 0)
      .slice(0, DISPLAY_LIMIT)
      .map((product) => ({
        name: product.name,
        id: product.id,
        img: "",
      }))
  );

  const productOverview = computed(() =>
    products.value.slice(0, DISPLAY_LIMIT).map((product) => ({
      name: product.name,
      id: product.id,
      img: "",
    }))
  );

  const cardConfigs = computed(() => [
    {
      title: "Low Stock Products",
      icon: "mdi:alert-circle",
      link: "/admin/stock?stockFilter=low",
      products: lowStockProducts.value,
      showQuantity: true,
      quantityLabel: "Instock"
    },
    {
      title: "Expiring Soon",
      icon: "mdi:clock-alert",
      link: "/admin/products?expiredFilter=expired",
      products: expiringSoonProducts.value,
      showQuantity: true,
      quantityLabel: "Quantity"
    },
    {
      title: "Out of Stock",
      icon: "mdi:close-circle",
      link: "/admin/products",
      products: outOfStockProducts.value,
      showQuantity: false
    },
    {
      title: "Product Overview",
      icon: "mdi:format-list-bulleted",
      link: "/admin/products",
      products: productOverview.value,
      showQuantity: false
    }
  ]);

  return {
    cardConfigs
  };
}
