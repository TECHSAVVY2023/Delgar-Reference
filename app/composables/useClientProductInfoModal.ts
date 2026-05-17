import { ref, computed, watch, onBeforeUnmount } from 'vue';

export function useClientProductInfoModal(props: any, emit: any) {
  // Gallery: single image repeated for thumbnail row
  // TODO: extend ProductInfo to support multiple images
  const galleryImages = computed(() => {
    const img = props.product?.image ?? "/logo/delgar-logo.png";
    return [img, img, img, img];
  });

  const selectedImage = ref(0);

  const formatPrice = (price: number | string | undefined): string => {
    const raw =
      typeof price === "number"
        ? price
        : Number(String(price ?? "").replace(/[₱,\s]/g, ""));
    const value = Number.isFinite(raw) ? raw : 0;
    return new Intl.NumberFormat("en-PH", {
      style: "currency",
      currency: "PHP",
      minimumFractionDigits: 2,
    }).format(value);
  };

  const displayRetailPrice = computed(() =>
    formatPrice(props.product?.retailPrice ?? props.product?.price)
  );
  const displayWholesalePrice = computed(() =>
    formatPrice(props.product?.wholesalePrice ?? props.product?.price)
  );

  const unitPrice = computed(() => {
    const raw =
      props.priceType === "retail"
        ? props.product?.retailPrice
        : props.product?.wholesalePrice;
    return Number(raw ?? props.product?.price ?? 0);
  });

  const totalPrice = computed(() => unitPrice.value * Math.max(1, props.quantity ?? 1));

  const stockText = computed(() => {
    const product = props.product;
    if (!product) return "N/A";
    if (
      product.product_stock &&
      Array.isArray(product.product_stock) &&
      product.product_stock.length > 0
    ) {
      const total = product.product_stock.reduce(
        (sum: number, s: any) => sum + (s.quantity || 0),
        0
      );
      return total > 0 ? `${total} items in stock` : "Out of stock";
    }
    const s = product.stock ?? 0;
    return s > 0 ? `${s} items in stock` : "Out of stock";
  });

  const isOutOfStock = computed(
    () =>
      props.product?.inStock === false ||
      (props.product?.stock != null && props.product.stock <= 0)
  );

  const sku = computed(() => {
    const id = props.product?.id ?? 0;
    return `FWM${id}VKT`;
  });

  const close = () => emit("update:modelValue", false);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape" && props.modelValue) close();
  };

  watch(
    () => props.modelValue,
    (open) => {
      if (!import.meta.client) return;
      document.documentElement.style.overflow = open ? "hidden" : "";
      window.removeEventListener("keydown", onKeyDown);
      if (open) {
        window.addEventListener("keydown", onKeyDown);
        selectedImage.value = 0;
      }
    }
  );

  onBeforeUnmount(() => {
    if (!import.meta.client) return;
    document.documentElement.style.overflow = "";
    window.removeEventListener("keydown", onKeyDown);
  });

  return {
    galleryImages,
    selectedImage,
    formatPrice,
    displayRetailPrice,
    displayWholesalePrice,
    unitPrice,
    totalPrice,
    stockText,
    isOutOfStock,
    sku,
    close
  };
}
