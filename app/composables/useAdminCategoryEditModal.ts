import { ref, watch } from 'vue';
import type { Category } from '~/composables/useCategory';

export function useAdminCategoryEditModal(props: any) {
  const formData = ref({
    name: '',
    slug: '',
    status: 'Active' as 'Active' | 'Inactive',
  });

  watch(
    () => props.category,
    (newCategory) => {
      if (newCategory) {
        formData.value = {
          name: newCategory.name,
          slug: newCategory.slug,
          status: newCategory.status,
        };
      }
    },
    { immediate: true }
  );

  return {
    formData
  };
}
