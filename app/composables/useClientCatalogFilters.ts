import { computed } from 'vue';

export function useClientCatalogFilters(props: any, emit: any) {
  const BRAND_COLOR = '#8B0101';
  const MAX_PRICE = 10000;

  const normalizedNewProducts = computed(() =>
    props.newProducts.map((p: any) => ({
      ...p,
      retailPrice: Number(p.retailPrice ?? 0),
      wholesalePrice: Number(p.wholesalePrice ?? 0),
    }))
  );

  const pricePercentLow = computed(() => (props.priceRangeLow / MAX_PRICE) * 100);
  const pricePercentHigh = computed(() => (props.priceRangeHigh / MAX_PRICE) * 100);

  const priceSliderGradient = computed(() => ({
    background: `linear-gradient(to right, #e5e7eb 0%, #e5e7eb ${pricePercentLow.value}%, ${BRAND_COLOR} ${pricePercentLow.value}%, ${BRAND_COLOR} ${pricePercentHigh.value}%, #e5e7eb ${pricePercentHigh.value}%, #e5e7eb 100%)`,
  }));

  function handleMinPrice(event: Event) {
    const input = event.target as HTMLInputElement;
    const newMin = Number(input?.value ?? 0);
    if (newMin <= props.priceRange[1]) emit('update:priceRange', [newMin, props.priceRange[1]]);
  }
  
  function handleMaxPrice(event: Event) {
    const input = event.target as HTMLInputElement;
    const newMax = Number(input?.value ?? 0);
    if (newMax >= props.priceRange[0]) emit('update:priceRange', [props.priceRange[0], newMax]);
  }
  
  function clampPriceRange(min: number, max: number) {
    if (min > max) emit('update:priceRange', [max, min]);
  }

  return {
    MAX_PRICE,
    normalizedNewProducts,
    priceSliderGradient,
    handleMinPrice,
    handleMaxPrice,
    clampPriceRange
  };
}
