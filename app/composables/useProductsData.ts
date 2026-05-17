export interface Product {
  id: string;
  name: string;
  category: string | null;
  categoryId: number | null;
  brand: string | null;
  retailPrice: number | null;
  wholesalePrice: number | null;
  unit: string | null;
  expirationDate: string | null;
  quantity: number;
  threshold: number;
  description: string | null;
  createdBy: string | null;
  image: string | null;
  is_active: boolean;
}

export const useProductsData = () => {
  const products = useState<Product[]>("products", () => []);

  const setProducts = (items: Product[]) => {
    products.value = items;
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    const product = products.value.find((p) => p.id === id);
    if (product) {
      Object.assign(product, updates);
    }
  };

  const addProduct = (product: Product) => {
    products.value.push(product);
  };

  const deleteProduct = (id: string) => {
    const index = products.value.findIndex((p) => p.id === id);
    if (index > -1) {
      products.value.splice(index, 1);
    }
  };

  const fetchProducts = async () => {
    if (products.value.length > 0) return; // Already loaded

    try {
      const { fetchProducts: apiFetchProducts } = useProductApi();
      const data = await apiFetchProducts();
      if (!Array.isArray(data)) {
        console.error("fetchProducts expected array", data);
        return;
      }

      const apiHost = useApi().baseURL.replace(/\/api\/?$/, '');
      const resolveImageUrl = (imagePath?: string | null): string | null => {
        if (!imagePath) return null;
        if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) return imagePath;
        if (imagePath.startsWith('/')) return `${apiHost}${imagePath}`;
        return `${apiHost}/${imagePath}`;
      };

      const mapped = data.map((item: any) => ({
        id: item.sku ?? String(item.id ?? ""),
        name: item.product_name ?? item.name ?? "",
        category: item.category_name ?? String(item.category_name ?? "Uncategorized"),
        categoryId: item.category ?? null,
        brand: item.brand ?? "Unbranded",
        retailPrice: (item.pricing && item.pricing.retail != null) ? item.pricing.retail : null,
        wholesalePrice: (item.pricing && item.pricing.wholesale != null) ? item.pricing.wholesale : null,
        unit: item.unit ?? null,
        expirationDate: item.exp_date ?? null,
        quantity: item.stocks?.quantity ?? 0,
        threshold: item.stocks?.threshold ?? 0,
        description: item.description ?? "",
        createdBy: item.created_by_email ?? item.created_by ?? "Admin",
        image: resolveImageUrl(item.image ?? null),
        is_active: item.is_active !== undefined ? item.is_active : true,
      }));

      setProducts(mapped);
    } catch (error) {
      console.error("Failed to load products", error);
    }
  };

  return {
    products,
    setProducts,
    updateProduct,
    addProduct,
    deleteProduct,
    fetchProducts,
  };
};
