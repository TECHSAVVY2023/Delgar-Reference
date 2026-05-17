import { ref, computed, watch, onMounted } from "vue";
import { useRoute } from "vue-router";
import catalogData from "~/data/catalog.json";
import { useToast } from "~/composables/useToast";
import { useCart } from "~/composables/useCart";
import { getCategoryClass } from "~/composables/useCategoryStyle";
import { useProductApi } from "~/composables/useProductApi";
import { useProductsData } from "~/composables/useProductsData";
import { useNewProductsApi } from "~/composables/useNewProductsApi";
import { useCategoryBrowse } from "~/composables/useCategoryBrowse";
import type { ProductInfoWithContext } from "~/types/client";

/**
 * Catalog Page Composable
 * Manages product listing, filtering (category/price/search), pagination, quantities, and modals
 */
export const useCatalogPage = () => {
  // ==================== Constants ====================
  const ITEMS_PER_PAGE = 12;
  const DEFAULT_MAX_QUANTITY = 999;
  const NEWLY_STOCKED_MAX_QTY = 99;
  const MAX_STOCK_QTY = 999;
  const DEFAULT_PRICE_RANGE_MAX = 10000;

  // ==================== Composables & Data ====================
  const data = catalogData as typeof catalogData;
  const route = useRoute();
  const { info: toastInfo } = useToast();
  const { addItem, totalCount } = useCart();
  const { products: apiProducts, setProducts } = useProductsData();
  const productApi = useProductApi();
  const newProductsApi = useNewProductsApi();
  const { categories: apiCategories, loadCategories } = useCategoryBrowse();

  // ==================== UI State ====================
  const selectedCategory = ref<string>("All Products");
  const priceRange = ref<[number, number]>([0, DEFAULT_PRICE_RANGE_MAX]);
  const searchQuery = ref("");
  const currentPage = ref(1);
  const mobileFiltersOpen = ref(false);

  // ==================== Cart & Quantity State ====================
  const productQuantities = ref<Record<string | number, number>>({});
  const newlyStockedQuantities = ref<Record<number, number>>({});
  const productPriceType = ref<Record<string | number, "retail" | "wholesale">>({});
  const newlyStockedPriceType = ref<Record<number, "retail" | "wholesale">>({});

  // ==================== Modal State ====================
  const productInfoModalOpen = ref(false);
  const productInfoModalProduct = ref<ProductInfoWithContext | null>(null);

  // ==================== Product Data ====================
  const dynamicNewProducts = ref<any[]>([]);
  const filters = data.filters;
  const searchSort = data.searchSort;
  const newProducts = dynamicNewProducts;
  const newlyStocked = data.newlyStocked;
  const imageSection = data.imageSection;

  const categories = computed(() => {
    const normalizedActiveCategories = apiCategories.value
      .filter((category) => category.status === 'Active')
      .map((category) => ({
        ...category,
        normalizedName: category.name?.trim() ?? '',
      }));

    const allProductsCategoryFromApi = normalizedActiveCategories.find((category) => {
      const name = category.normalizedName.toLowerCase();
      return name === 'all products' || name === 'all';
    });

    const dynamicCategories = normalizedActiveCategories
      .filter((category) => {
        const name = category.normalizedName.toLowerCase();
        return name !== 'all products' && name !== 'all';
      })
      .map((category) => ({
        name: category.normalizedName,
        count: allProducts.value.filter((product) => product.category === category.normalizedName).length,
        icon: category.image ? 'mdi:tag-outline' : category.image || 'mdi:tag-outline',
        image: category.image,
      }))
      .sort((a, b) => {
        if (a.name.toLowerCase() === 'others') return 1;
        if (b.name.toLowerCase() === 'others') return -1;
        return 0;
      });

    const allProductsCategory = {
      name: allProductsCategoryFromApi?.normalizedName ?? 'All Products',
      count: allProducts.value.length,
      icon: allProductsCategoryFromApi?.image ? 'mdi:view-grid-outline' : 'mdi:view-grid-outline',
      image: allProductsCategoryFromApi?.image ?? '',
    };

    return [allProductsCategory, ...dynamicCategories];
  });

  // ==================== Helper Methods ====================
  /**
   * Show toast notification for under construction features
   */
  const underConstruction = () => toastInfo("Under construction");

  /**
   * Clamp price range so min doesn't exceed max
   */
  const clampPriceRange = () => {
    const [a, b] = priceRange.value;
    if (a != null && b != null && a > b) {
      priceRange.value = [b, a];
    }
  };

  /**
   * Handle price range update from filters
   */
  const onPriceRangeUpdate = (v: [number, number]) => {
    priceRange.value = [v[0], v[1]];
    clampPriceRange();
  };

  /**
   * Modal Methods
   */
  const openProductInfo = (product: ProductInfoWithContext) => {
    productInfoModalProduct.value = product;
    productInfoModalOpen.value = true;
  };

  const onProductInfoAddToCart = (quantity: number) => {
    const p = productInfoModalProduct.value;
    if (!p || p.id == null) return;

    addItem(
      {
        id: p.id,
        name: p.name,
        image: p.image,
        price: p.price,
        variant: p._newlyIndex !== undefined ? 'newly' : getPriceType(p.id),
      },
      quantity,
    );

    if (p._newlyIndex !== undefined) {
      setQuantityNewly(p._newlyIndex, getQuantityNewly(p._newlyIndex) + quantity);
    } else {
      setQuantity(p.id, getQuantity(p.id) + quantity);
    }

    productInfoModalOpen.value = false;
  };

  const handleAddToCart = (
    product: { id: string | number; name: string; image: string; price?: number | string; retailPrice?: number; wholesalePrice?: number },
    quantity: number,
  ) => {
    const type = getPriceType(product.id);
    const retail = product.retailPrice != null ? Number(product.retailPrice) : Number(product.price) || 0;
    const wholesale = product.wholesalePrice != null ? Number(product.wholesalePrice) : Number(product.price) || 0;
    const chosenPrice = type === 'wholesale' ? wholesale : retail;
    addItem(
      {
        id: product.id,
        name: product.name,
        image: product.image,
        price: chosenPrice,
        variant: type,
      },
      Math.max(1, quantity),
    );
  };

  // ==================== Regular Product Quantity Methods ====================
  /**
   * Get quantity for a regular product by ID
   */
  const getQuantity = (productId: string | number) => Math.max(1, productQuantities.value[productId] ?? 1);

  /**
   * Set quantity for a regular product, respecting stock limits
   */
  const setQuantity = (productId: string | number, qty: number) => {
    const source = allProducts.value;
    const product = source.find((p: { id: string | number; stock?: number }) => p.id === productId);
    const max = product && typeof product.stock === "number" ? Number(product.stock) : MAX_STOCK_QTY;
    const next = Math.max(1, Math.min(max, qty));
    productQuantities.value = { ...productQuantities.value, [productId]: next };
  };

  /**
   * Get price type (retail/wholesale) for a regular product
   */
  const getPriceType = (productId: string | number): "retail" | "wholesale" =>
    productPriceType.value[productId] ?? "retail";

  /**
   * Set price type (retail/wholesale) for a regular product
   */
  const setPriceType = (productId: string | number, type: "retail" | "wholesale") => {
    productPriceType.value = { ...productPriceType.value, [productId]: type };
  };

  // ==================== Newly Stocked Product Quantity Methods ====================
  /**
   * Get quantity for a newly stocked product by index
   */
  const getQuantityNewly = (index: number) => Math.max(1, newlyStockedQuantities.value[index] ?? 1);

  /**
   * Set quantity for a newly stocked product, respecting max limit
   */
  const setQuantityNewly = (index: number, qty: number) => {
    const next = Math.max(0, Math.min(NEWLY_STOCKED_MAX_QTY, qty));
    newlyStockedQuantities.value = { ...newlyStockedQuantities.value, [index]: next };
  };

  /**
   * Get price type (retail/wholesale) for a newly stocked product
   */
  const getPriceTypeNewly = (index: number): "retail" | "wholesale" =>
    newlyStockedPriceType.value[index] ?? "retail";

  /**
   * Set price type (retail/wholesale) for a newly stocked product
   */
  const setPriceTypeNewly = (index: number, type: "retail" | "wholesale") => {
    newlyStockedPriceType.value = { ...newlyStockedPriceType.value, [index]: type };
  };

  // ==================== Computed Properties ====================
  /**
   * Transform API products into display format with normalized prices and metadata
   */
  const allProducts = computed(() => {
    if (apiProducts.value.length > 0) {
      return apiProducts.value
        .filter((product) => product.is_active !== false)
        .map((product) => {
          const retail = Number(product.retailPrice ?? 0);
          const wholesale = Number(product.wholesalePrice ?? 0);
          return {
            id: product.id,
            name: product.name,
            category: product.category || "Uncategorized",
            price: retail !== 0 ? retail : wholesale,
            retailPrice: retail,
            wholesalePrice: wholesale,
            image: product.image || "",
            badge: product.category || "",
            categoryClass: getCategoryClass(product.category || "Uncategorized"),
            inStock: product.quantity > 0,
            stock: product.quantity,
            description: product.description || "",
            brand: product.brand || "",
            unit: product.unit || "",
            exp_date: product.expirationDate || null,
          };
        });
    }
    return [];
  });

  /**
   * Price range bounds (min is always < max)
   */
  const priceRangeLow = computed(() => Math.min(priceRange.value[0] ?? 0, priceRange.value[1] ?? 0));
  const priceRangeHigh = computed(() => Math.max(priceRange.value[0] ?? 0, priceRange.value[1] ?? 0));

  /**
   * Filter products by category, search query, and price range
   */
  const filteredProducts = computed(() => {
    const low = priceRangeLow.value;
    const high = priceRangeHigh.value;
    return allProducts.value.filter((product: { category: string; name: string; price: number }) => {
      const categoryMatch =
        selectedCategory.value === "All Products" || product.category === selectedCategory.value;
      const searchMatch = product.name
        .toLowerCase()
        .includes(searchQuery.value.toLowerCase());
      const priceMatch = product.price >= low && product.price <= high;
      return categoryMatch && searchMatch && priceMatch;
    });
  });

  /**
   * Paginate filtered results
   */
  const paginatedProducts = computed(() => {
    const start = (currentPage.value - 1) * ITEMS_PER_PAGE;
    return filteredProducts.value.slice(start, start + ITEMS_PER_PAGE);
  });

  /**
   * Total number of pages based on filtered products
   */
  const totalPages = computed(() => Math.ceil(filteredProducts.value.length / ITEMS_PER_PAGE) || 1);

  /**
   * Product modal helper labels
   */
  const labels = computed(() => ({
    brandLabel: data.brandLabel,
    retailLabel: data.retailLabel,
    wholesaleLabel: data.wholesaleLabel,
    inStockLabel: data.inStockLabel,
  }));

  /**
   * Maximum quantity allowed in modal (respects product stock and newly stocked limits)
   */
  const modalMaxQuantity = computed(() => {
    if (!productInfoModalProduct.value) return DEFAULT_MAX_QUANTITY;
    if (productInfoModalProduct.value._newlyIndex !== undefined) {
      return NEWLY_STOCKED_MAX_QTY;
    }
    return Number(productInfoModalProduct.value.stock) || DEFAULT_MAX_QUANTITY;
  });

  // ==================== Watchers ====================
  /**
   * Reset to page 1 if current page exceeds total pages after filtering
   */
  watch(totalPages, (pages) => {
    if (currentPage.value > pages) {
      currentPage.value = Math.max(1, pages);
    }
  });

  /**
   * Sync category from route query parameter
   * Accepts any category name from the database, defaults to "All Products"
   */
  watch(
    () => route.query.category as string | undefined,
    (category) => {
      if (category) {
        selectedCategory.value = category;
      } else {
        selectedCategory.value = "All Products";
      }
    },
    { immediate: true }
  );

  // ==================== Lifecycle Initialization ====================
  /**
   * Fetch and initialize all product data on component mount
   */
  onMounted(async () => {
    // Load categories from API
    await loadCategories();

    // Fetch products from API
    try {
      const raw = await productApi.fetchProducts();
      if (Array.isArray(raw)) {
        const normalized = raw.map((item: any) => ({
          id: item.sku ?? String(item.id ?? ""),
          name: item.product_name ?? item.name ?? "",
          category: item.category_name ?? "Uncategorized",
          categoryId: item.category ?? null,
          brand: item.brand ?? "",
          retailPrice: item.pricing?.retail ?? item.price ?? 0,
          wholesalePrice: item.pricing?.wholesale ?? item.price ?? 0,
          unit: item.unit ?? "",
          expirationDate: item.exp_date ?? null,
          quantity: item.stocks?.quantity ?? 0,
          threshold: item.stocks?.threshold ?? 0,
          description: item.description ?? "",
          createdBy: item.created_by_email ?? item.created_by ?? "",
          image: item.image || "",
          is_active: item.is_active !== undefined ? item.is_active : true,
        }));
        setProducts(normalized);
      }
    } catch (err) {
      console.error("Failed to fetch catalog products", err);
    }

    // Fetch newly stocked products
    try {
      const newProds = await newProductsApi.fetchNewProducts(3);
      dynamicNewProducts.value = newProds;
    } catch (err) {
      console.error("Failed to fetch new products", err);
      dynamicNewProducts.value = [];
    }

    // Initialize product quantities (default to 1 for each product)
    const sourceProducts = allProducts.value;
    const initial: Record<string | number, number> = {};
    for (const p of sourceProducts as Array<{ id: string | number }>) {
      if (p.id != null) {
        initial[p.id] = 1;
      }
    }
    productQuantities.value = initial;
  });

  // ==================== Public Return API ====================
  return {
    // Configuration & Static Data
    data,
    categories,
    filters,
    searchSort,
    imageSection,
    newlyStocked,

    // UI State (filters, pagination, modals)
    selectedCategory,
    priceRange,
    searchQuery,
    currentPage,
    mobileFiltersOpen,
    productInfoModalOpen,

    // Product Data
    allProducts,
    newProducts,
    filteredProducts,
    paginatedProducts,
    productInfoModalProduct,

    // Pagination
    totalPages,

    // Quantity & Price Type States
    productQuantities,
    newlyStockedQuantities,
    productPriceType,
    newlyStockedPriceType,

    // Cart Integration
    addItem,
    totalCount,

    // Computed Helpers
    priceRangeLow,
    priceRangeHigh,
    labels,
    modalMaxQuantity,

    // Regular Product Methods
    getQuantity,
    setQuantity,
    getPriceType,
    setPriceType,

    // Newly Stocked Product Methods
    getQuantityNewly,
    setQuantityNewly,
    getPriceTypeNewly,
    setPriceTypeNewly,

    // Modal Methods
    openProductInfo,
    onProductInfoAddToCart,
    handleAddToCart,

    // Filter Methods
    onPriceRangeUpdate,

    // Utilities
    getCategoryClass,
    underConstruction,

    // Constants (for UI)
    NEWLY_STOCKED_MAX_QTY,
  };
};
