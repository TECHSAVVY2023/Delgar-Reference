import { ref, computed, watch, onMounted } from 'vue';

export type ColumnKey = 'sku' | 'image' | 'name' | 'category' | 'brand' | 'status' | 'retailPrice' | 'wholesalePrice' | 'unit' | 'expirationDate';

export function useAdminProductsTable(props: any, emit: any) {
  const allColumns: { key: ColumnKey; label: string }[] = [
    { key: 'sku', label: 'SKU #' },
    { key: 'image', label: 'Image' },
    { key: 'name', label: 'Product Name' },
    { key: 'category', label: 'Category' },
    { key: 'brand', label: 'Brand' },
    { key: 'status', label: 'Status' },
    { key: 'retailPrice', label: 'Retail Price' },
    { key: 'wholesalePrice', label: 'Wholesale Price' },
    { key: 'unit', label: 'Unit' },
    { key: 'expirationDate', label: 'Expiration Date' },
  ];

  const isMobile = ref(false);
  const visibleColumns = ref<Set<ColumnKey>>(new Set(['sku', 'image', 'name', 'retailPrice', 'wholesalePrice']));
  const showColumnPicker = ref(false);

  onMounted(() => {
    isMobile.value = window.innerWidth < 640;
    visibleColumns.value = isMobile.value
      ? new Set<ColumnKey>(['name'])
      : new Set<ColumnKey>(['sku', 'image', 'name', 'retailPrice', 'wholesalePrice']);
  });

  const toggleColumn = (key: ColumnKey) => {
    const next = new Set(visibleColumns.value);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    visibleColumns.value = next;
  };

  const selectedProductIds = ref<Set<string>>(new Set());
  const selectedCount = computed(() => selectedProductIds.value.size);
  const allSelected = computed(() => props.products.length > 0 && selectedProductIds.value.size === props.products.length);

  const toggleSelection = (productId: string) => {
    const next = new Set(selectedProductIds.value);
    if (next.has(productId)) next.delete(productId);
    else next.add(productId);
    selectedProductIds.value = next;
  };

  const toggleSelectAll = () => {
    if (allSelected.value) { selectedProductIds.value = new Set(); return; }
    selectedProductIds.value = new Set(props.products.map((p: any) => p.id));
  };

  watch(
    () => props.products.map((p: any) => p.id),
    (currentIds) => {
      selectedProductIds.value = new Set(
        [...selectedProductIds.value].filter((id) => currentIds.includes(id))
      );
    }
  );

  const archiveAllSelected = () => {
    if (!selectedCount.value) return;
    emit('archiveAll', Array.from(selectedProductIds.value));
  };

  const isVisible = (key: ColumnKey) => visibleColumns.value.has(key);
  const visibleColumnList = computed(() => allColumns.filter(c => visibleColumns.value.has(c.key)));

  return {
    allColumns,
    isMobile,
    visibleColumns,
    showColumnPicker,
    toggleColumn,
    selectedProductIds,
    selectedCount,
    allSelected,
    toggleSelection,
    toggleSelectAll,
    archiveAllSelected,
    isVisible,
    visibleColumnList
  };
}
