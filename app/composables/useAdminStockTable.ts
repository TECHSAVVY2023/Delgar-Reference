import type { StockEntry } from '~/composables/useStockData';

export function useAdminStockTable(props: { highlightSearch?: string }) {
  const isHighlighted = (entry: StockEntry) => {
    const highlight = String(props.highlightSearch || '').trim().toLowerCase();
    if (!highlight) return false;
    return String(entry.sku).toLowerCase().includes(highlight) || entry.productName.toLowerCase().includes(highlight);
  };

  return { isHighlighted };
}
