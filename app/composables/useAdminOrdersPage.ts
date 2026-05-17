import { computed, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useApi } from '~/composables/useApi';
import { useAdminGuard } from '~/composables/useAdminGuard';
import { useToast } from '~/composables/useToast';

export type OrderItem = {
  id: number;
  order: number;
  product_id: string;
  product_name: string;
  product_image?: string | null;
  product_price: number;
  quantity: number;
  line_total: number;
  created_on: string;
};

export type Order = {
  id: number;
  user: number | null;
  user_email?: string | null;
  stripe_session_id: string;
  customer_email?: string | null;
  customer_name?: string | null;
  customer_contact?: string | null;
  total_amount: number;
  currency: string;
  status: string;
  is_paid: boolean;
  created_on: string;
  updated_on: string;
  items: OrderItem[];
};

export function useAdminOrdersPage() {
  useAdminGuard();
  const route = useRoute();
  const { apiFetch } = useApi();
  const { success, error } = useToast();

  const orders = ref<Order[]>([]);
  const searchQuery = ref('');
  const highlightSearch = ref('');
  const statusFilter = ref('all');
  const currentPage = ref(1);
  const rowsPerPage = ref(8);
  const isLoading = ref(false);
  const isCompleting = ref(false);

  const loadOrders = async () => {
    isLoading.value = true;
    try {
      const response = await apiFetch('/orders/', { method: 'GET' });
      if (Array.isArray(response)) {
        orders.value = response;
      } else {
        orders.value = [];
      }
    } catch (fetchError) {
      console.error('Failed to load orders', fetchError);
      orders.value = [];
      error('Unable to fetch orders. Please try again.');
    } finally {
      isLoading.value = false;
    }
  };

  const syncSearchFromRoute = () => {
    searchQuery.value = String(route.query.search || '');
  };

  const syncHighlightFromRoute = () => {
    highlightSearch.value = String(route.query.highlight || '');
  };

  const filteredOrders = computed(() => {
    const search = searchQuery.value.trim().toLowerCase();

    return orders.value.filter((order) => {
      const matchesStatus = statusFilter.value === 'all' || order.status === statusFilter.value;
      const matchesSearch =
        !search ||
        (order.customer_name || '').toLowerCase().includes(search) ||
        (order.customer_contact || '').toLowerCase().includes(search) ||
        (order.customer_email || '').toLowerCase().includes(search) ||
        String(order.id).includes(search) ||
        (order.items || []).some((item: any) => (item.product_name || '').toLowerCase().includes(search));
      return matchesStatus && matchesSearch;
    });
  });

  const totalPages = computed(() => Math.max(1, Math.ceil(filteredOrders.value.length / rowsPerPage.value)));
  const visiblePageNumbers = computed(() => {
    const total = totalPages.value;
    if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);

    const pages: number[] = [];
    let start = Math.max(1, currentPage.value - 2);
    let end = Math.min(total, start + 4);
    if (end - start < 4) start = Math.max(1, end - 4);
    for (let page = start; page <= end; page += 1) {
      pages.push(page);
    }
    return pages;
  });

  const paginatedOrders = computed(() => {
    const start = (currentPage.value - 1) * rowsPerPage.value;
    return filteredOrders.value.slice(start, start + rowsPerPage.value);
  });

  watch([searchQuery, statusFilter], () => {
    currentPage.value = 1;
  });

  watch(rowsPerPage, () => {
    currentPage.value = 1;
  });

  const refreshOrders = async () => {
    await loadOrders();
  };

  const completeOrder = async (orderId: number) => {
    isCompleting.value = true;
    try {
      await apiFetch(`/orders/${orderId}/complete/`, { method: 'POST' });
      success('Order marked complete.');
      await loadOrders();
    } catch (completeError) {
      console.error('Failed to complete order', completeError);
      error('Unable to complete order. Please try again.');
    } finally {
      isCompleting.value = false;
    }
  };

  const formatCurrency = (value: number | string | undefined) => {
    const amount = Number(value ?? 0);
    return amount.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const statusLabel = (status: string) => {
    const statusMap: Record<string, string> = {
      pending: 'Pending',
      paid: 'Paid',
      failed: 'Failed',
    };
    return statusMap[status] ?? status;
  };

  const statusBadgeClass = (status: string) => {
    if (status === 'paid') {
      return 'inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700';
    }
    if (status === 'pending') {
      return 'inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700';
    }
    return 'inline-flex rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700';
  };

  onMounted(async () => {
    syncSearchFromRoute();
    syncHighlightFromRoute();
    await loadOrders();
  });

  watch(() => route.query.search, syncSearchFromRoute);
  watch(() => route.query.highlight, syncHighlightFromRoute);

  return {
    searchQuery,
    highlightSearch,
    statusFilter,
    currentPage,
    rowsPerPage,
    isLoading,
    isCompleting,
    filteredOrders,
    totalPages,
    visiblePageNumbers,
    paginatedOrders,
    refreshOrders,
    completeOrder,
    formatCurrency,
    statusLabel,
    statusBadgeClass
  };
}
