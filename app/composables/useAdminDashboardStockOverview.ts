import { ref, computed, watch } from "vue";
import { useApi } from "~/composables/useApi";
import { useClientAuth } from "~/composables/useClientAuth";

export type ChartView = { id: 'hbar' | 'pie' | 'table'; label: string; icon: string };

export function useAdminDashboardStockOverview() {
  const chartViews: ChartView[] = [
    { id: 'hbar', label: 'Horizontal Bar', icon: 'mdi:chart-bar-stacked' },
    { id: 'pie', label: 'Donut Chart', icon: 'mdi:chart-donut' },
    { id: 'table', label: 'Table View', icon: 'mdi:table' },
  ];

  const pieColors = [
    '#8B0101', '#2563eb', '#059669', '#d97706',
    '#7c3aed', '#db2777', '#0891b2', '#65a30d',
    '#ea580c', '#6366f1', '#14b8a6', '#f59e0b',
  ] as const;

  const selectedTimeframe = ref("1Y");
  const selectedView = ref<ChartView['id']>('table');
  const timeframes = ref(["1D", "1W", "1M", "3M", "6M", "1Y"]);
  const salesLabels = ref<string[]>([]);
  const salesValues = ref<number[]>([]);
  const isLoading = ref(false);
  const isExporting = ref(false);
  const hoveredIndex = ref<number | null>(null);
  const selectedSlice = ref<number | null>(null);

  const { apiFetch, baseURL } = useApi();
  const { user } = useClientAuth();

  const totalSales = computed(() => salesValues.value.reduce((s, v) => s + v, 0));
  const maxValue = computed(() => Math.max(...salesValues.value, 1));

  const sortedHbar = computed(() =>
    salesValues.value
      .map((value, origIndex) => ({ value, origIndex }))
      .sort((a, b) => b.value - a.value)
  );

  const activeSliceIndex = computed(() => selectedSlice.value ?? hoveredIndex.value);

  const pieSlices = computed(() => {
    const slices: { path: string; color: string }[] = [];
    let start = -Math.PI / 2;
    const total = totalSales.value || 1;
    const r = 90, gap = 0.018;
    salesValues.value.forEach((value, i) => {
      const angle = (value / total) * (2 * Math.PI) - gap;
      const end = start + angle;
      const x1 = Math.cos(start + gap / 2) * r, y1 = Math.sin(start + gap / 2) * r;
      const x2 = Math.cos(end) * r, y2 = Math.sin(end) * r;
      const color = pieColors[i % pieColors.length] ?? '#8B0101';
      slices.push({ path: `M 0 0 L ${x1} ${y1} A ${r} ${r} 0 ${angle > Math.PI ? 1 : 0} 1 ${x2} ${y2} Z`, color });
      start += angle + gap;
    });
    return slices;
  });

  const togglePieSelection = (index: number) => {
    selectedSlice.value = selectedSlice.value === index ? null : index;
    hoveredIndex.value = selectedSlice.value ?? index;
  };

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP", maximumFractionDigits: 0 }).format(value);

  const formatCurrencyShort = (value: number) => {
    if (value >= 1_000_000) return `₱${(value / 1_000_000).toFixed(1)}M`;
    if (value >= 1_000) return `₱${(value / 1_000).toFixed(0)}K`;
    return `₱${value}`;
  };

  const truncateLabel = (label: string, maxLen = 15) =>
    label.length > maxLen ? label.substring(0, maxLen) + "…" : label;

  const fetchSalesOverview = async (period = selectedTimeframe.value) => {
    if (!user.value || (user.value.usertype !== 'Admin' && user.value.usertype !== 'Staff')) {
      salesLabels.value = [];
      salesValues.value = [];
      isLoading.value = false;
      return;
    }
    isLoading.value = true;
    try {
      const res = await apiFetch<{ success: boolean; labels: string[]; values: number[] }>(
        `/sales/overview/?period=${period}`
      );
      salesLabels.value = res?.success ? res.labels : [];
      salesValues.value = res?.success ? res.values : [];
    } catch (err) {
      console.error("Failed to load sales overview", err);
      salesLabels.value = [];
      salesValues.value = [];
    } finally {
      isLoading.value = false;
    }
  };

  const exportSales = async () => {
    isExporting.value = true;
    try {
      const url = `${baseURL}/sales/export/?period=${selectedTimeframe.value}`;
      const response = await fetch(url, { method: 'GET', credentials: 'include' });
      if (!response.ok) throw new Error(await response.text());
      const blob = await response.blob();
      const dl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = dl; a.download = `sales-overview-${selectedTimeframe.value}.xlsx`;
      document.body.appendChild(a); a.click(); a.remove();
      URL.revokeObjectURL(dl);
    } catch (err) {
      console.error('Export failed', err);
    } finally {
      isExporting.value = false;
    }
  };

  watch(user, (newUser) => {
    if (newUser && (newUser.usertype === 'Admin' || newUser.usertype === 'Staff')) {
      fetchSalesOverview();
    }
  }, { immediate: true });

  watch(selectedTimeframe, (v) => fetchSalesOverview(v));

  return {
    chartViews,
    pieColors,
    selectedTimeframe,
    selectedView,
    timeframes,
    salesLabels,
    salesValues,
    isLoading,
    isExporting,
    hoveredIndex,
    selectedSlice,
    totalSales,
    maxValue,
    sortedHbar,
    activeSliceIndex,
    pieSlices,
    togglePieSelection,
    formatCurrency,
    formatCurrencyShort,
    truncateLabel,
    exportSales
  };
}
