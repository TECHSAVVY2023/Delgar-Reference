import { useApi } from './useApi';

/**
 * New Products API Composable
 * Fetches recently added products from the backend API
 * Used in catalog and landing pages to display new inventory
 */

// API Endpoint
const API_ENDPOINT = '/products/new-products/';

// Default fetch limit
const DEFAULT_LIMIT = 3;

/**
 * New Product from API response
 * Normalized format from backend product data
 */
export interface NewProduct {
  name: string;
  retailPrice: number;
  wholesalePrice: number;
  image: string;
}

/**
 * Raw product item from API (for type safety during normalization)
 */
interface ApiProductItem {
  product_name?: string;
  name?: string;
  pricing?: {
    retail?: number;
    wholesale?: number;
  };
  price?: number;
  image?: string;
}

export const useNewProductsApi = () => {
  const { apiFetch } = useApi();

  /**
   * Fetch newly stocked products from API
   * @param limit - Number of products to fetch (default: 3)
   * @returns Array of normalized product objects, empty array on error
   */
  const fetchNewProducts = async (limit: number = DEFAULT_LIMIT): Promise<NewProduct[]> => {
    try {
      const raw = await apiFetch(`${API_ENDPOINT}?limit=${limit}`, { method: 'GET' });
      
      if (Array.isArray(raw)) {
        return raw.map((item: ApiProductItem) => ({
          name: item.product_name ?? item.name ?? '',
          retailPrice: Number(item.pricing?.retail ?? item.price ?? 0),
          wholesalePrice: Number(item.pricing?.wholesale ?? item.price ?? 0),
          image: item.image || '',
        }));
      }
      return [];
    } catch (err) {
      console.error(`Failed to fetch new products (limit: ${limit})`, err);
      return [];
    }
  };

  return {
    fetchNewProducts,
  };
};

export type { ApiProductItem };
