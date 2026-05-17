import { useToast } from '~/composables/useToast';
import { useStockPage } from '~/composables/useStockPage';
import { useApi } from '~/composables/useApi';
import { useAdminGuard } from '~/composables/useAdminGuard';

export function useAdminStockPage() {
  useAdminGuard();

  const { info, success, error } = useToast();
  const { baseURL: apiBase } = useApi();
  const stockPage = useStockPage();
  const { selectedCategory, stockFilter, searchQuery } = stockPage;

  const exportPdf = () => info('Export to PDF triggered');
  
  const exportExcel = async () => {
    try {
      const params = new URLSearchParams();
      if (selectedCategory.value && selectedCategory.value !== 'All') params.append('category', selectedCategory.value);
      if (stockFilter.value) params.append('stock_filter', stockFilter.value);
      if (searchQuery.value) params.append('search', searchQuery.value);
      const exportUrl = `${apiBase}/stocks/export/${params.toString() ? `?${params.toString()}` : ''}`;
      const response = await fetch(exportUrl, { method: 'GET', credentials: 'include' });
      if (!response.ok) throw new Error('Failed to download Excel file');
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'stocks.xlsx';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      success('Stock exported to Excel successfully.');
    } catch (err) {
      console.error(err);
      error('Unable to export stock data to Excel.');
    }
  };
  
  const printPage = () => info('Print triggered');
  const refreshPage = () => info('Refresh triggered');

  return {
    ...stockPage,
    exportPdf,
    exportExcel,
    printPage,
    refreshPage
  };
}
