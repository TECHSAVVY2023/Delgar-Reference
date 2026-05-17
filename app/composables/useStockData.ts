import stockData from "~/data/stock.json";

export interface StockEntry {
  id: number;
  sku: string;
  productName: string;
  category: string;
  date: string;
  person: string;
  qty: number;
  threshold: number;
  status: boolean;
  dateRestocked: string;
  image?: string;
}

export const useStockData = () => {
  const normalizedStockData: StockEntry[] = (stockData as any[]).map((item) => ({
    id: item.id,
    sku: item.sku ?? `SKU${item.id}`,
    productName: item.productName,
    category: item.category ?? 'Uncategorized',
    date: item.date,
    person: item.person ?? 'Admin',
    qty: item.qty,
    threshold: item.threshold,
    status: item.qty > (item.threshold ?? 0),
    dateRestocked: item.date ?? '',
  }));

  const stockEntries = useState<StockEntry[]>("stockEntries", () => normalizedStockData);

  const setStockEntries = (entries: StockEntry[]) => {
    stockEntries.value = entries;
  };

  const updateStockEntry = (id: number, updates: Partial<StockEntry>) => {
    const entry = stockEntries.value.find((e) => e.id === id);
    if (entry) {
      Object.assign(entry, updates);
    }
  };

  const addStockEntry = (entry: Omit<StockEntry, "id">) => {
    const maxId = Math.max(...stockEntries.value.map((e) => e.id), 0);
    stockEntries.value.push({ ...entry, id: maxId + 1 });
  };

  const deleteStockEntry = (id: number) => {
    const index = stockEntries.value.findIndex((e) => e.id === id);
    if (index > -1) {
      stockEntries.value.splice(index, 1);
    }
  };

  return {
    stockEntries,
    setStockEntries,
    updateStockEntry,
    addStockEntry,
    deleteStockEntry,
  };
};
