import { useApi } from './useApi';
import { useClientAuth } from './useClientAuth';
import type { ApiCategory } from '~/types/api';

export interface Category {
  id: number;
  name: string;
  slug: string;
  createdOn: string;
  status: 'Active' | 'Inactive';
  image?: string;
}

/**
 * ADMIN CRUD composable for category management.
 * Handles all create, read, update, delete operations.
 * Use useCategoryBrowse.ts for landing page display instead.
 */
export const useCategory = () => {
  const { apiFetch, baseURL } = useApi();
  const apiHost = baseURL.replace(/\/api\/?$/, '');

  // State
  const categories = useState<Category[]>('categories', () => []);
  const isLoading = useState<boolean>('categoriesLoading', () => false);

  // Helper: Resolve image URL
  const resolveImageUrl = (imagePath?: string): string => {
    if (!imagePath) return '';
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) return imagePath;
    if (imagePath.startsWith('/')) return `${apiHost}${imagePath}`;
    return `${apiHost}/${imagePath}`;
  };

  // Transform API response to local format
  const transformCategory = (item: ApiCategory): Category => ({
    id: item.category_id || item.id || 0,
    name: item.name,
    slug: item.slug,
    image: resolveImageUrl(item.image || ''),
    createdOn: new Date(item.created_on).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).replace(/\//g, ' '),
    status: item.is_active ? 'Active' : 'Inactive'
  });

  // Fetch all categories
  const fetchCategories = async (): Promise<Category[]> => {
    try {
      const response = await apiFetch<ApiCategory[]>('/categories/');
      return response.map(transformCategory);
    } catch (err) {
      console.error('Failed to fetch categories:', err);
      throw err;
    }
  };

  // Load and cache categories
  const loadCategories = async () => {
    isLoading.value = true;
    try {
      const data = await fetchCategories();
      categories.value = data;
    } catch (err) {
      console.error(err);
    } finally {
      isLoading.value = false;
    }
  };

  // Upload category image
  const uploadCategoryImage = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(`${baseURL}/categories/upload-image/`, {
      method: 'POST',
      credentials: 'include',
      body: formData
    });

    if (!response.ok) throw new Error('Image upload failed');

    const json = await response.json();
    if (!json.success) throw new Error(json.error || 'Image upload failed');

    return json.path;
  };

  // Create category
  const addCategory = async (categoryData: {
    name: string;
    slug: string;
    status: 'Active' | 'Inactive';
    image?: string;
    imageFile?: File;
  }): Promise<Category> => {
    try {
      let imagePath: string | undefined;
      if (categoryData.imageFile) {
        imagePath = await uploadCategoryImage(categoryData.imageFile);
      } else if (categoryData.image) {
        imagePath = categoryData.image;
      }

      const { user } = useClientAuth();
      const payload: any = {
        name: categoryData.name,
        slug: categoryData.slug,
        is_active: categoryData.status === 'Active',
        ...(imagePath && { image: imagePath }),
        ...(user.value?.id && { user_id: user.value.id })
      };

      const newCategory = await apiFetch<ApiCategory>('/categories/', {
        method: 'POST',
        body: payload
      });

      const transformed = transformCategory(newCategory);
      categories.value = [transformed, ...categories.value];
      return transformed;
    } catch (err) {
      throw err;
    }
  };

  // Update category
  const editCategory = async (id: number, updates: Partial<Omit<Category, 'id'>> & { image?: string; imageFile?: File }) => {
    try {
      const apiUpdates: any = {};
      if (updates.name) apiUpdates.name = updates.name;
      if (updates.slug) apiUpdates.slug = updates.slug;
      if (updates.status) apiUpdates.is_active = updates.status === 'Active';

      let imagePath: string | undefined;
      if (updates.imageFile) {
        imagePath = await uploadCategoryImage(updates.imageFile);
      } else if (updates.image) {
        imagePath = updates.image;
      }

      if (imagePath) {
        apiUpdates.image = imagePath;
      }

      await apiFetch(`/categories/${id}/`, {
        method: 'PATCH',
        body: apiUpdates
      });

      categories.value = categories.value.map(category =>
        category.id === id
          ? {
              ...category,
              name: updates.name ?? category.name,
              slug: updates.slug ?? category.slug,
              status: updates.status ?? category.status,
              image: imagePath ? resolveImageUrl(imagePath) : category.image
            }
          : category
      );
    } catch (err) {
      throw err;
    }
  };

  // Archive/unarchive category
  const archiveCategory = async (id: number) => {
    try {
      const category = categories.value.find((c) => c.id === id);
      const newStatus = category ? category.status !== 'Active' : false;
      await apiFetch(`/categories/${id}/`, {
        method: 'PATCH',
        body: { is_active: newStatus }
      });
      categories.value = categories.value.map((c) =>
        c.id === id
          ? { ...c, status: newStatus ? 'Active' : 'Inactive' }
          : c
      );
      return true;
    } catch (err) {
      throw err;
    }
  };

  const deleteCategory = async (id: number) => {
    try {
      await apiFetch(`/categories/${id}/`, {
        method: 'DELETE'
      });
      categories.value = categories.value.filter((c) => c.id !== id);
      return true;
    } catch (err) {
      throw err;
    }
  };

  // Load categories on initialization (client-side only)
  if (import.meta.client) {
    loadCategories();
  }

  return {
    categories,
    isLoading,
    loadCategories,
    addCategory,
    editCategory,
    archiveCategory,
    deleteCategory
  };
};
