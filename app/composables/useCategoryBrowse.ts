import { computed } from 'vue';
import { useCategory } from './useCategory';

/**
 * LANDING PAGE display composable for browse categories.
 * Provides read-only category data for display purposes only.
 * For admin CRUD operations, use useCategory.ts instead.
 */
export const useCategoryBrowse = () => {
  const { categories, isLoading, loadCategories } = useCategory();
  const activeCategories = computed(() => categories.value.filter((category) => category.status === 'Active'));

  return {
    categories: activeCategories,
    isLoading,
    loadCategories
  };
};
