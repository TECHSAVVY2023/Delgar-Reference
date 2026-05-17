import { useToast } from "~/composables/useToast";
import { useProductsPage } from "~/composables/useProductsPage";
import { useApi } from '~/composables/useApi';
import { useAdminGuard } from '~/composables/useAdminGuard';
import { navigateTo } from '#app';

export function useAdminProductsPage() {
  useAdminGuard();

  const { success, error, info } = useToast();
  const { baseURL: apiBase } = useApi();

  const productsPage = useProductsPage();
  const {
    products,
    openEditProduct,
    archiveProduct,
    archiveProducts,
    deleteProductAction,
    submitEditProduct,
  } = productsPage;

  const handleAddProduct = () => navigateTo('/admin/create');
  const handleExportPDF = () => info('Export to PDF triggered');

  const handleExportExcel = async () => {
    try {
      const response = await fetch(`${apiBase}/products/export/`, { method: 'GET', credentials: 'include' });
      if (!response.ok) throw new Error('Failed to download Excel file');
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url; link.download = 'products.xlsx';
      document.body.appendChild(link); link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      success('Products exported to Excel successfully.');
    } catch (err) {
      console.error(err);
      error('Unable to export products to Excel.');
    }
  };

  const handlePrint = () => info('Print triggered');
  const handleRefresh = () => info('Refresh triggered');

  const handleEditProduct = (productId: string) => {
    const product = products.value.find((p: any) => p.id === productId);
    if (product) openEditProduct(product);
  };

  const handleArchiveProduct = (productId: string) => {
    archiveProduct(productId, { success: info, error });
  };

  const handleArchiveAllProducts = async (productIds: string[]) => {
    if (!productIds.length) return;
    try {
      await archiveProducts(productIds);
      success(`Archived ${productIds.length} product${productIds.length > 1 ? 's' : ''}`);
    } catch (err) {
      console.error(err);
      error('Unable to archive selected products.');
    }
  };

  const handleDeleteProduct = (productId: string) => deleteProductAction(productId, { success, error });
  const handleSubmitEditProduct = () => submitEditProduct({ success, error });

  return {
    ...productsPage,
    handleAddProduct,
    handleExportPDF,
    handleExportExcel,
    handlePrint,
    handleRefresh,
    handleEditProduct,
    handleArchiveProduct,
    handleArchiveAllProducts,
    handleDeleteProduct,
    handleSubmitEditProduct
  };
}
