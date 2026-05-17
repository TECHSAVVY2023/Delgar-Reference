import { computed, onMounted, watch, ref } from "vue";
import { useRoute } from "vue-router";
import { useProductsData, type Product } from "~/composables/useProductsData";
import { useOptionsData } from "~/composables/useOptionsData";
import { useCategory } from "~/composables/useCategory";
import { useProductApi } from "~/composables/useProductApi";
import { useApi } from "~/composables/useApi";
import type { ProductFormData } from "~/composables/useCreateProduct";

export type ExpiredFilter = "all" | "expired" | "notExpired";
export type ProductEditForm = ProductFormData;

export const useProductsPage = () => {
  const route = useRoute();
  const { products, updateProduct, addProduct, deleteProduct, setProducts } = useProductsData();
  const { options } = useOptionsData();
  const {
    fetchProducts,
    updateProduct: apiUpdateProduct,
    deleteProduct: apiDeleteProduct,
  } = useProductApi();

  const selectedCategory = ref("All Products");
  const selectedBrand = ref("All");
  const expiredFilter = ref<ExpiredFilter>("all");
  const searchQuery = ref("");
  const currentPage = ref(1);
  const rowsPerPage = ref(10);

  const showEditProductModal = ref(false);
  const editingProductId = ref<string | null>(null);

  const stores = computed(() => options.value.stores.filter((s) => s !== "All"));
  const { categories: categoryList } = useCategory();
  const categoryOptions = computed(() => categoryList.value.map((cat) => ({ id: cat.id, name: cat.name })));
  const brandOptions = computed(() => options.value.brandOptions);
  const units = computed(() => options.value.units);
  const sellingTypes = computed(() => options.value.sellingTypes);
  const taxTypes = computed(() => options.value.taxTypes);
  const discountTypes = computed(() => options.value.discountTypes);
  const barcodeSymbologies = computed(() => options.value.barcodeSymbologies);

  const categories = computed(() => [
    'All Products',
    ...categoryList.value
      .filter((cat) => cat.status === 'Active' && cat.name.toLowerCase() !== 'all products')
      .sort((a, b) => {
        if (a.name.toLowerCase() === 'others') return 1;
        if (b.name.toLowerCase() === 'others') return -1;
        return 0;
      })
      .map((cat) => cat.name)
  ]);
  const brands = computed(() => options.value.brands);

  function syncExpiredFilterFromRoute() {
    const query = route.query.expiredFilter as string;
    if (query === "expired" || query === "notExpired") expiredFilter.value = query;
    else expiredFilter.value = "all";
  }

  function syncSearchFromRoute() {
    searchQuery.value = String(route.query.search || '');
  }

  const apiHost = useApi().baseURL.replace(/\/api\/?$/, '');
  const resolveImageUrl = (imagePath?: string | null): string | null => {
    if (!imagePath) return null;
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) return imagePath;
    if (imagePath.startsWith('/')) return `${apiHost}${imagePath}`;
    return `${apiHost}/${imagePath}`;
  };

  const loadProducts = async () => {
    try {
      const data = await fetchProducts();
      if (!Array.isArray(data)) {
        console.error("fetchProducts expected array", data);
        return;
      }

      const mapped = data.map((item: any) => ({
        id: item.sku ?? String(item.id ?? ""),
        name: item.product_name ?? item.name ?? "",
        category: item.category_name ?? String(item.category_name ?? "Uncategorized"),
        categoryId: item.category ?? null,
        brand: item.brand ?? "Unbranded",
        retailPrice: (item.pricing && item.pricing.retail != null) ? item.pricing.retail : null,
        wholesalePrice: (item.pricing && item.pricing.wholesale != null) ? item.pricing.wholesale : null,
        unit: item.unit ?? null,
        expirationDate: item.exp_date ?? null,
        quantity: item.stocks?.quantity ?? 0,
        threshold: item.stocks?.threshold ?? 0,
        description: item.description ?? "",
        createdBy: item.created_by_email ?? item.created_by ?? "Admin",
        image: resolveImageUrl(item.image ?? null),
        is_active: item.is_active !== undefined ? item.is_active : true,
      }));

      setProducts(mapped);
    } catch (error) {
      console.error("Failed to load products", error);
    }
  };

  onMounted(async () => {
    syncExpiredFilterFromRoute();
    syncSearchFromRoute();
    await loadProducts();
  });

  watch(() => route.query.expiredFilter, syncExpiredFilterFromRoute);
  watch(() => route.query.search, syncSearchFromRoute);

  const isProductExpired = (expirationDate: string | null) => {
    if (!expirationDate) return false;
    const d = new Date(expirationDate);
    if (Number.isNaN(d.getTime())) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    d.setHours(0, 0, 0, 0);
    return d < today;
  };

  const filteredProducts = computed(() => {
    return products.value.filter((product) => {
      const productCategory = product.category ?? "Uncategorized";
      const productBrand = product.brand ?? "Unbranded";
      const matchCategory = selectedCategory.value === "All Products" || productCategory === selectedCategory.value;
      const matchBrand = selectedBrand.value === "All" || productBrand === selectedBrand.value;
      const matchSearch =
        searchQuery.value === "" ||
        product.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        product.id.toLowerCase().includes(searchQuery.value.toLowerCase());
      const expired = isProductExpired(product.expirationDate ?? "");
      const matchExpired =
        expiredFilter.value === "all" ||
        (expiredFilter.value === "expired" && expired) ||
        (expiredFilter.value === "notExpired" && !expired);
      return matchCategory && matchBrand && matchSearch && matchExpired;
    });
  });

  const paginatedProducts = computed(() => {
    const startIndex = (currentPage.value - 1) * rowsPerPage.value;
    const endIndex = startIndex + rowsPerPage.value;
    return filteredProducts.value.slice(startIndex, endIndex);
  });

  const totalPages = computed(() => Math.max(1, Math.ceil(filteredProducts.value.length / rowsPerPage.value)));

  const visiblePageNumbers = computed(() => {
    const total = totalPages.value;
    if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
    const pages: number[] = [];
    let start = Math.max(1, currentPage.value - 2);
    let end = Math.min(total, start + 4);
    if (end - start < 4) start = Math.max(1, end - 4);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  });

  const productActions = {
    openEditProduct: (product: Product) => {
      editingProductId.value = product.id;
      editForm.value = {
        productName: product.name,
        sku: product.id,
        categoryId: product.categoryId ?? null,
        brand: product.brand || "",
        itemCode: product.id,
        description: product.description || "",
        slug: product.name.toLowerCase().replace(/\s+/g, "-"),
        sellingType: "Retail",
        unit: product.unit || "",
        barcodeSymbology: "Code128",
        expDate: product.expirationDate || "",
        retailPrice: product.retailPrice !== null ? String(product.retailPrice) : "",
        wholesalePrice: product.wholesalePrice !== null ? String(product.wholesalePrice) : "",
        quantity: String(product.quantity ?? 0),
        threshold: String(product.threshold ?? 0),
        status: product.is_active ?? true,
        image: product.image || "",
      };
      showEditProductModal.value = true;
    },
    closeEditProductModal: () => {
      showEditProductModal.value = false;
      editingProductId.value = null;
    },
    submitEditProduct: async (toasts: { success: (msg: string) => void; error: (msg: string) => void }) => {
      if (!editingProductId.value || !editForm.value.productName?.trim()) {
        toasts.error("Product name is required.");
        return;
      }

      const payload = {
        product_name: editForm.value.productName.trim(),
        brand: editForm.value.brand || undefined,
        unit: editForm.value.unit || undefined,
        slug: editForm.value.slug || undefined,
        selling_type: editForm.value.sellingType || undefined,
        category: editForm.value.categoryId || null,
        item_code: editForm.value.itemCode || undefined,
        barcode_sym: editForm.value.barcodeSymbology || undefined,
        description: editForm.value.description || undefined,
        image: editForm.value.image || undefined,
        exp_date: editForm.value.expDate || null,
        pricing: {
          retail: editForm.value.retailPrice !== "" ? Math.max(0, Number(editForm.value.retailPrice)) : undefined,
          wholesale: editForm.value.wholesalePrice !== "" ? Math.max(0, Number(editForm.value.wholesalePrice)) : undefined,
        },
        stocks: {
          quantity: editForm.value.quantity ? Number(editForm.value.quantity) : undefined,
          threshold: editForm.value.threshold ? Number(editForm.value.threshold) : undefined,
          status: editForm.value.status,
        },
      };

      try {
        await apiUpdateProduct(editingProductId.value, payload);

        updateProduct(editingProductId.value, {
          name: editForm.value.productName.trim(),
          category: categoryOptions.value.find((c) => c.id === editForm.value.categoryId)?.name ?? "",
          categoryId: editForm.value.categoryId ?? null,
          brand: editForm.value.brand || "",
          retailPrice: editForm.value.retailPrice !== "" ? Number(editForm.value.retailPrice) : null,
          wholesalePrice: editForm.value.wholesalePrice !== "" ? Number(editForm.value.wholesalePrice) : null,
          unit: editForm.value.unit || null,
          expirationDate: editForm.value.expDate || null,
          quantity: editForm.value.quantity ? Number(editForm.value.quantity) : 0,
          threshold: editForm.value.threshold ? Number(editForm.value.threshold) : 0,
          image: editForm.value.image || null,
          is_active: editForm.value.status,
        });

        toasts.success("Product updated successfully!");
        productActions.closeEditProductModal();
      } catch (error) {
        console.error("Failed to update product", error);
        toasts.error("Unable to update product. Please try again.");
      }
    },
    archiveProduct: async (id: string, toasts: { success: (msg: string) => void; error: (msg: string) => void }) => {
      const product = products.value.find((p) => p.id === id);
      if (!product) {
        toasts.error("Product not found.");
        return;
      }

      const newStatus = !product.is_active;
      try {
        await apiUpdateProduct(id, { is_active: newStatus } as any);
        updateProduct(id, { is_active: newStatus });
        toasts.success(`Product ${id} ${newStatus ? 'unarchived' : 'archived'}`);
      } catch (error) {
        console.error("Failed to update product status", error);
        toasts.error("Unable to update product status.");
      }
    },
    archiveProducts: async (ids: string[]) => {
      const archivePromises = ids.map(async (id) => {
        const product = products.value.find((p) => p.id === id);
        if (!product) return;
        const newStatus = false;
        await apiUpdateProduct(id, { is_active: newStatus } as any);
        updateProduct(id, { is_active: newStatus });
      });
      await Promise.all(archivePromises);
    },
    deleteProduct: async (id: string, toasts: { success: (msg: string) => void; error: (msg: string) => void }) => {
      try {
        await apiDeleteProduct(id);
        deleteProduct(id);
        toasts.success(`Product ${id} deleted successfully`);
      } catch (error) {
        console.error("Failed to delete product", error);
        toasts.error("Unable to delete product.");
      }
    },
  };

  const editForm = ref<ProductEditForm>({
    productName: "",
    sku: "",
    categoryId: null,
    brand: "",
    itemCode: "",
    description: "",
    slug: "",
    sellingType: "Retail",
    unit: "",
    barcodeSymbology: "Code128",
    expDate: "",
    retailPrice: "",
    wholesalePrice: "",
    quantity: "",
    threshold: "",
    status: true,
    image: "",
  });

  return {
    products,
    categories,
    brands,
    stores,
    categoryOptions,
    brandOptions,
    units,
    sellingTypes,
    taxTypes,
    discountTypes,
    barcodeSymbologies,
    selectedCategory,
    selectedBrand,
    expiredFilter,
    searchQuery,
    currentPage,
    rowsPerPage,
    showEditProductModal,
    editingProductId,
    editForm,
    filteredProducts,
    paginatedProducts,
    totalPages,
    visiblePageNumbers,
    isProductExpired,
    openEditProduct: productActions.openEditProduct,
    closeEditProductModal: productActions.closeEditProductModal,
    submitEditProduct: productActions.submitEditProduct,
    archiveProduct: productActions.archiveProduct,
    archiveProducts: productActions.archiveProducts,
    deleteProductAction: productActions.deleteProduct,
  };
};