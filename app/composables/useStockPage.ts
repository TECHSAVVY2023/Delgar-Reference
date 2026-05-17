import { ref, computed, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useToast } from '~/composables/useToast';
import { useStockData, type StockEntry } from '~/composables/useStockData';
import { useOptionsData } from '~/composables/useOptionsData';
import { useProductApi } from '~/composables/useProductApi';

type StockFilter = 'all' | 'low';

type EditStockForm = {
  productName: string;
  date: string;
  person: string;
  qty: number;
  threshold: number;
};

export function useStockPage() {
  const route = useRoute();
  const { success, error, info } = useToast();
  const { stockEntries, setStockEntries, updateStockEntry } = useStockData();
  const { options } = useOptionsData();
  const { fetchProducts, updateProduct } = useProductApi();

  const searchQuery = ref('');
  const highlightSearch = ref('');
  const selectedCategory = ref('All');
  const stockFilter = ref<StockFilter>('all');
  const currentPage = ref(1);
  const rowsPerPage = ref(10);

  const showEditStockModal = ref(false);
  const editingEntryId = ref<number | null>(null);
  const editStockForm = ref<EditStockForm>({
    productName: '',
    date: '',
    person: '',
    qty: 0,
    threshold: 0,
  });

  function isLowStock(entry: StockEntry) {
    return entry.qty < entry.threshold;
  }

  function syncStockFilterFromRoute() {
    const query = route.query.stockFilter as string;
    if (query === 'low') stockFilter.value = 'low';
    else stockFilter.value = 'all';
  }

  function syncSearchFromRoute() {
    searchQuery.value = String(route.query.search || '');
  }

  function syncHighlightFromRoute() {
    highlightSearch.value = String(route.query.highlight || '');
  }

  const loadStockEntries = async () => {
    try {
      const products: any = await fetchProducts();
      if (!Array.isArray(products)) {
        console.error('Expected products array from API', products);
        return;
      }
      const stocks = products.map((item: any, index: number) => ({
        id: index + 1,
        sku: item.sku ?? item.id,
        productName: item.product_name ?? item.name ?? '',
        category: item.category_name ?? (item.category?.name ?? item.category ?? 'Uncategorized'),
        date: item.stocks?.date_restocked ?? item.date_added ?? new Date().toISOString().slice(0, 10),
        person: item.created_by_email ?? item.created_by ?? 'Admin',
        qty: item.stocks?.quantity ?? 0,
        threshold: item.stocks?.threshold ?? 0,
        status: item.stocks?.status ?? true,
        dateRestocked: item.stocks?.date_restocked ?? '',
        image: item.image || '',
      }));
      setStockEntries(stocks);
    } catch (err) {
      console.error('Failed to load stock entries', err);
    }
  };

  onMounted(async () => {
    syncStockFilterFromRoute();
    syncSearchFromRoute();
    syncHighlightFromRoute();
    await loadStockEntries();
  });
  watch(() => route.query.stockFilter, syncStockFilterFromRoute);
  watch(() => route.query.search, syncSearchFromRoute);
  watch(() => route.query.highlight, syncHighlightFromRoute);

  const categories = computed(() => options.value.categories ?? []);

  const filteredEntries = computed(() => {
    return stockEntries.value.filter((entry: StockEntry) => {
      const matchCategory = selectedCategory.value === 'All' || entry.category === selectedCategory.value;
      const matchSearch =
        searchQuery.value === '' ||
        entry.productName.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        String(entry.sku).toLowerCase().includes(searchQuery.value.toLowerCase());
      const matchStock =
        stockFilter.value === 'all' || (stockFilter.value === 'low' && isLowStock(entry));
      return matchCategory && matchSearch && matchStock;
    });
  });

  const paginatedEntries = computed(() => {
    const startIndex = (currentPage.value - 1) * rowsPerPage.value;
    return filteredEntries.value.slice(startIndex, startIndex + rowsPerPage.value);
  });

  const totalPages = computed(() => Math.max(1, Math.ceil(filteredEntries.value.length / rowsPerPage.value)));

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

  const openEditStock = (entry: StockEntry) => {
    editingEntryId.value = entry.id;
    editStockForm.value = {
      productName: entry.productName,
      date: entry.date,
      person: entry.person,
      qty: entry.qty,
      threshold: entry.threshold,
    };
    showEditStockModal.value = true;
  };

  const closeEditStockModal = () => {
    showEditStockModal.value = false;
    editingEntryId.value = null;
  };

  const submitEditStock = async () => {
    if (!editingEntryId.value) return;
    if (!editStockForm.value.productName?.trim()) {
      error('Product name is required.');
      return;
    }

    const entry = stockEntries.value.find((e) => e.id === editingEntryId.value);
    if (!entry) {
      error('Stock entry not found.');
      return;
    }

    const stockUpdates = {
      quantity: editStockForm.value.qty,
      threshold: editStockForm.value.threshold,
      status: entry.status,
      date_restocked: entry.dateRestocked || new Date().toISOString().slice(0, 10),
    };

    try {
      await updateProduct(entry.sku, { stocks: stockUpdates });
      updateStockEntry(editingEntryId.value, {
        productName: editStockForm.value.productName.trim(),
        date: editStockForm.value.date,
        person: editStockForm.value.person,
        qty: editStockForm.value.qty,
        threshold: editStockForm.value.threshold,
        dateRestocked: stockUpdates.date_restocked,
      });

      success('Stock entry updated successfully!');
      closeEditStockModal();
    } catch (err) {
      console.error('Failed to update stock entry', err);
      error('Unable to update stock entry. Please try again.');
    }
  };

  const handleEdit = (entry: StockEntry) => openEditStock(entry);

  return {
    searchQuery,
    highlightSearch,
    selectedCategory,
    stockFilter,
    currentPage,
    rowsPerPage,
    showEditStockModal,
    editStockForm,
    categories,
    isLowStock,
    paginatedEntries,
    totalPages,
    visiblePageNumbers,
    openEditStock,
    closeEditStockModal,
    submitEditStock,
    handleEdit,
    stockEntries,
    filteredEntries,
    stockFilterOptions: computed<StockFilter[]>(() => ['all', 'low']),
    syncStockFilterFromRoute,
  };
}
