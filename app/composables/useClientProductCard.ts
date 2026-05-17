import { ref, computed, onMounted } from 'vue';

export function useClientProductCard(props: any, emit: any) {
  const cardRef = ref<HTMLElement | null>(null);
  const overlayRef = ref<HTMLElement | null>(null);

  const effectiveQuantity = computed(() => Math.max(1, props.quantity ?? 1));

  const isOutOfStock = computed(
    () =>
      props.product.inStock === false ||
      (props.product.stock != null && props.product.stock <= 0),
  );

  const unitPrice = computed(() => {
    const value =
      props.priceType === "wholesale"
        ? props.product.wholesalePrice ?? props.product.price
        : props.product.retailPrice ?? props.product.price;
    return Number(value ?? 0);
  });

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-PH", {
      style: "currency",
      currency: "PHP",
      minimumFractionDigits: 2,
    }).format(Number.isFinite(price) ? price : 0);

  const priceLabel = computed(() => formatPrice(unitPrice.value));
  const totalLabel = computed(() => formatPrice(unitPrice.value * effectiveQuantity.value));

  const increment = () => emit("update:quantity", effectiveQuantity.value + 1);
  const decrement = () => emit("update:quantity", Math.max(1, effectiveQuantity.value - 1));

  const openOverlay = () => {
    if (!overlayRef.value) return;
    overlayRef.value.style.opacity = "1";
    overlayRef.value.style.transform = "translateY(0)";
    overlayRef.value.style.pointerEvents = "auto";
  };

  const closeOverlay = () => {
    if (!overlayRef.value) return;
    overlayRef.value.style.opacity = "0";
    overlayRef.value.style.transform = "translateY(10px)";
    overlayRef.value.style.pointerEvents = "none";
  };

  onMounted(() => {
    const card = cardRef.value;
    if (!card) return;
    card.addEventListener("mouseenter", openOverlay);
    card.addEventListener("mouseleave", closeOverlay);
    card.addEventListener("focusin", openOverlay);
    card.addEventListener("focusout", (e: FocusEvent) => {
      if (!card.contains(e.relatedTarget as Node)) closeOverlay();
    });
  });

  return {
    cardRef,
    overlayRef,
    effectiveQuantity,
    isOutOfStock,
    unitPrice,
    priceLabel,
    totalLabel,
    increment,
    decrement,
    openOverlay,
    closeOverlay
  };
}
