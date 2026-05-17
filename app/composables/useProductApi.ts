import { useApi } from './useApi';

export interface ApiProductPayload {
  sku: string;
  product_name: string;
  brand?: string;
  unit?: string;
  slug: string;
  selling_type: 'Retail' | 'Wholesale' | 'Both';
  category: number | null;
  item_code?: string;
  barcode_sym?: string;
  description?: string;
  image?: string;
  exp_date?: string | null;
  pricing: {
    retail?: number;
    wholesale?: number;
  };
  stocks?: {
    quantity?: number;
    threshold?: number;
    status?: boolean;
    date_restocked?: string | null;
  };
}

export const useProductApi = () => {
  const { apiFetch, baseURL } = useApi();
  const apiHost = baseURL.replace(/\/api\/?$/, '');

  const resolveImageUrl = (imagePath?: string): string => {
    if (!imagePath) return '';
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) return imagePath;
    if (imagePath.startsWith('/')) return `${apiHost}${imagePath}`;
    return `${apiHost}/${imagePath}`;
  };

  const fetchProducts = async () => {
    const raw = await apiFetch('/products/', { method: 'GET' });
    return raw;
  };

  const fetchProductById = async (sku: string) => {
    return await apiFetch(`/products/${sku}/`, { method: 'GET' });
  };

  const createProduct = async (payload: ApiProductPayload) => {
    return await apiFetch('/products/', {
      method: 'POST',
      body: payload,
    });
  };

  const updateProduct = async (sku: string, payload: Partial<ApiProductPayload>) => {
    return await apiFetch(`/products/${sku}/`, {
      method: 'PATCH',
      body: payload,
    });
  };

  const deleteProduct = async (sku: string) => {
    return await apiFetch(`/products/${sku}/`, {
      method: 'DELETE',
    });
  };

  const archiveProduct = async (sku: string) => {
    return await updateProduct(sku, { is_active: false } as any);
  };

  const uploadProductImage = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(`${baseURL}/products/upload-image/`, {
      method: 'POST',
      credentials: 'include',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Image upload failed');
    }

    const json = await response.json();
    if (!json.success) {
      throw new Error(json.error || 'Image upload failed');
    }

    return resolveImageUrl(json.path);
  };

  return {
    fetchProducts,
    fetchProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    archiveProduct,
    uploadProductImage,
  };
};