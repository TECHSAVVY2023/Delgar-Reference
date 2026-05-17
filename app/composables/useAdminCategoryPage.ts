import { ref } from 'vue';
import { useCategoryPage } from '~/composables/useCategoryPage';
import type { Category } from '~/composables/useCategory';
import { useAdminGuard } from '~/composables/useAdminGuard';

export function useAdminCategoryPage() {
  useAdminGuard();

  const categoryPage = useCategoryPage();
  const { categories, editCategory } = categoryPage;

  const actionButtons = [
    { icon: 'mdi:file-pdf',     color: 'text-red-500',   title: 'Export to PDF'   },
    { icon: 'mdi:file-excel',   color: 'text-green-600', title: 'Export to Excel' },
    { icon: 'mdi:printer',      color: 'text-gray-500',  title: 'Print'           },
    { icon: 'mdi:refresh',      color: 'text-gray-500',  title: 'Refresh'         },
    { icon: 'mdi:chevron-down', color: 'text-gray-500',  title: 'More'            },
  ];

  const showEditCategoryModal = ref(false);
  const editingCategory = ref<Category | null>(null);

  const onEditCategory = (id: number) => {
    const category = categories.value.find((c: any) => c.id === id);
    if (category) { editingCategory.value = category; showEditCategoryModal.value = true; }
  };

  const onSubmitEditCategory = async (data: { name: string; slug: string; status: 'Active' | 'Inactive'; image?: string; imageFile?: File | null }) => {
    if (!editingCategory.value) return;
    try {
      await editCategory(editingCategory.value.id, {
        name: data.name,
        slug: data.slug,
        status: data.status,
        image: data.image,
        imageFile: data.imageFile ?? undefined,
      });
      closeEditCategoryModal();
    } catch (err) {
      console.error('Error editing category:', err);
    }
  };

  const closeEditCategoryModal = () => { showEditCategoryModal.value = false; editingCategory.value = null; };

  return {
    ...categoryPage,
    actionButtons,
    showEditCategoryModal,
    editingCategory,
    onEditCategory,
    onSubmitEditCategory,
    closeEditCategoryModal
  };
}
