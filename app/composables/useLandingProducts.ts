import { ref, computed, onMounted } from 'vue';
import { useProductApi } from '~/composables/useProductApi';
import { useProductsData } from '~/composables/useProductsData';
import { useLandingData } from '~/composables/useLandingData';
import { useCart } from '~/composables/useCart';
import { getCategoryClass } from '~/composables/useCategoryStyle';
import type { ProductInfo } from '~/types/client';

/**
 * Manages landing page product catalog, quantities, prices, and modal state
 */
export function useLandingProducts() {
  const { catalog } = useLandingData();
  const { products: apiProducts, setProducts } = useProductsData();
  const { addItem } = useCart();
  const productApi = useProductApi();

  const productQuantities = ref<Record<string | number, number>>({});
  const productPriceType = ref<Record<string | number, 'retail' | 'wholesale'>>({});
  const productInfoModalOpen = ref(false);
  const productInfoModalProduct = ref<ProductInfo | null>(null);

  const catalogOverride = computed(() => {
    const sourceProducts = apiProducts.value.length
      ? apiProducts.value.filter((p: any) => p.is_active !== false)
      : catalog.value.products || [];

    const normalize = (value: number | string | undefined | null): number => {
      if (value == null) return 0;
      if (typeof value === 'number') return value;
      const normalized = Number(String(value).replace(/[₱,\s]/g, ''));
      return Number.isFinite(normalized) ? normalized : 0;
    };

    const mappedProducts = sourceProducts.map((p: any, index: number) => {
      const retail = normalize(p.retailPrice ?? p.price ?? 0);
      const wholesale = normalize(p.wholesalePrice ?? p.wholesale ?? p.price ?? 0);
      const id = p.sku || p.id || String(index + 1);
      return {
        id,
        uniqueId: id,
        category: p.category || p.category_name || 'Uncategorized',
        categoryClass: getCategoryClass(p.category || p.category_name || 'Uncategorized'),
        subcategory: p.brand || p.category || 'General',
        name: p.product_name || p.name || 'Untitled',
        price: retail || wholesale,
        retailPrice: retail,
        wholesalePrice: wholesale,
        stock: p.quantity != null ? Number(p.quantity) : Number(p.stocks?.quantity ?? 0),
        image: p.image || p.image_url || (p.photo && `${p.photo}`) || '',
        description: p.description || '',
        brand: p.brand || '',
        unit: p.unit || '',
        exp_date: p.expirationDate || null,
      };
    }).slice(0, 10);

    return {
      ...catalog.value,
      products: mappedProducts,
    };
  });

  function getQuantity(productId: number | string) {
    return productQuantities.value[productId] ?? 0;
  }

  function setQuantity(productId: number | string, qty: number) {
    const product = catalogOverride.value.products.find(
      (p: { uniqueId: number; id: number; stock: number }) => p.uniqueId === productId || p.id === productId,
    );
    const max = product ? product.stock : 999;
    const next = Math.max(1, Math.min(max, qty));
    productQuantities.value = { ...productQuantities.value, [productId]: next };
  }

  function getPriceType(productId: number | string): 'retail' | 'wholesale' {
    return productPriceType.value[productId] ?? 'retail';
  }

  function setPriceType(productId: number | string, type: 'retail' | 'wholesale') {
    productPriceType.value = { ...productPriceType.value, [productId]: type };
  }

  function handleAddToCart(
    product: { id: string | number; name: string; image: string; price: number | string; retailPrice?: number; wholesalePrice?: number },
    quantity: number,
  ) {
    const type = productPriceType.value[product.id] ?? 'retail';
    const retail = product.retailPrice != null ? Number(product.retailPrice) : Number(product.price) || 0;
    const wholesale = product.wholesalePrice != null ? Number(product.wholesalePrice) : Number(product.price) || 0;
    const chosenPrice = type === 'wholesale' ? wholesale : retail;

    addItem({ id: product.id, name: product.name, image: product.image, price: chosenPrice, variant: type }, quantity);
  }

  function openProductInfo(product: ProductInfo) {
    productInfoModalProduct.value = product;
    productInfoModalOpen.value = true;
  }

  function onProductInfoAddToCart(quantity: number) {
    const product = productInfoModalProduct.value;
    if (!product || product.id == null) return;

    const productId = product.id;

    addItem(
      {
        id: productId,
        name: product.name,
        image: product.image,
        price: product.price as string,
        variant: getPriceType(productId),
      },
      quantity,
    );

    setQuantity(productId, getQuantity(productId) + quantity);
    productInfoModalOpen.value = false;
  }

  async function fetchAndSetProducts() {
    try {
      const apiResult = await productApi.fetchProducts();
      if (Array.isArray(apiResult) && apiResult.length > 0) {
        setProducts(
          apiResult.map((item: any) => ({
            id: item.sku ?? String(item.id ?? ''),
            name: item.product_name ?? item.name ?? '',
            category: item.category_name ?? 'Uncategorized',
            categoryId: item.category ?? null,
            brand: item.brand ?? '',
            retailPrice: item.pricing?.retail ?? item.wholesale ?? 0,
            wholesalePrice: item.pricing?.wholesale ?? item.wholesale ?? 0,
            unit: item.unit ?? null,
            expirationDate: item.exp_date ?? null,
            quantity: item.stocks?.quantity ?? 0,
            threshold: item.stocks?.threshold ?? 0,
            description: item.description ?? '',
            createdBy: item.created_by_email ?? item.created_by ?? 'Admin',
            image: item.image || '',
            is_active: item.is_active !== undefined ? item.is_active : true,
          })),
        );
      }
    } catch (err) {
      console.error('Could not load landing products from API', err);
    }
  }

  function initializeQuantities() {
    const sourceProducts = catalogOverride.value.products || [];
    const initial: Record<number, number> = {};
    for (const p of sourceProducts as Array<{ uniqueId?: number; id?: number; stock?: number }>) {
      const key = p.uniqueId ?? p.id;
      if (key != null) {
        initial[key] = 1;
      }
    }
    productQuantities.value = initial;
  }

  return {
    catalog: catalogOverride,
    productQuantities,
    productPriceType,
    productInfoModalOpen,
    productInfoModalProduct,
    getQuantity,
    setQuantity,
    getPriceType,
    setPriceType,
    handleAddToCart,
    openProductInfo,
    onProductInfoAddToCart,
    fetchAndSetProducts,
    initializeQuantities,
  };
}
