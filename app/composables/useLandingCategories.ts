import { computed, ref, onMounted } from 'vue';
import { useLandingData } from '~/composables/useLandingData';
import { useCategoryBrowse } from '~/composables/useCategoryBrowse';
import { useCategory } from '~/composables/useCategory';

/**
 * Manages category override logic for landing page
 * Merges static data with API-fetched categories
 * Respects archived categories - shows nothing if all are archived
 */
export function useLandingCategories() {
  const { browseCategories } = useLandingData();
  const { categories, loadCategories } = useCategoryBrowse();
  const { categories: allCategoriesFromApi } = useCategory();
  const hasAttemptedFetch = ref(false);

  // Load categories from API on mount
  onMounted(async () => {
    await loadCategories();
    hasAttemptedFetch.value = true;
  });

  const browseCategoriesOverride = computed(() => {
    // If we've fetched from API but there are no active categories, show nothing
    // (respect archived status instead of falling back to static data)
    if (hasAttemptedFetch.value || allCategoriesFromApi.value.length > 0) {
      return {
        ...browseCategories.value,
        items: categories.value.map((cat) => ({
          id: cat.id,
          name: cat.name,
          image: cat.image || browseCategories.value.items?.[0]?.image || '',
          backTitle: cat.name,
          backSubtitle: cat.status === 'Active' ? 'Shop Now' : 'Coming Soon',
        })),
      };
    }
    // Only fall back to static data if we haven't fetched from API yet
    return browseCategories.value;
  });

  return {
    browseCategories: browseCategoriesOverride,
  };
}
