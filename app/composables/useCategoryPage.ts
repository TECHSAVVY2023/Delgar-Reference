import { computed, ref, watch } from "vue";
import { useToast } from "~/composables/useToast";
import { useCategory, type Category } from "~/composables/useCategory";

export const useCategoryPage = () => {
  const { categories, isLoading, addCategory, editCategory, archiveCategory, deleteCategory } = useCategory();
  const { success, error, info } = useToast();

  const searchQuery = ref("");
  const statusFilter = ref<"All" | "Active" | "Inactive">("All");
  const currentPage = ref(1);
  const rowsPerPage = ref(10);

  const filteredItems = computed(() => {
    return categories.value.filter((item) => {
      const matchSearch =
        searchQuery.value === "" ||
        item.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        item.slug.toLowerCase().includes(searchQuery.value.toLowerCase());
      const matchStatus = statusFilter.value === "All" || item.status === statusFilter.value;
      return matchSearch && matchStatus;
    });
  });

  const paginatedItems = computed(() => {
    const start = (currentPage.value - 1) * rowsPerPage.value;
    return filteredItems.value.slice(start, start + rowsPerPage.value);
  });

  const totalPages = computed(() => Math.max(1, Math.ceil(filteredItems.value.length / rowsPerPage.value)));

  const visiblePageNumbers = computed(() => {
    const total = totalPages.value;
    if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
    const pages: number[] = [];
    let start = Math.max(1, currentPage.value - 2);
    let end = Math.min(total, start + 4);
    if (end - start < 4) start = Math.max(1, end - 4);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  });

  // Reset to page 1 when filters change
  watch([searchQuery, statusFilter], () => {
    currentPage.value = 1;
  });

  type CategoryInput = {
    name: string;
    slug: string;
    status: "Active" | "Inactive";
    image?: string;
    imageFile?: File | null;
  };

  const showAddCategoryModal = ref(false);
  const newCategory = ref<CategoryInput>({
    name: "",
    slug: "",
    status: "Active",
    image: "",
    imageFile: null
  });
  const selectedImageFile = ref<File | null>(null);

  const openAddCategoryModal = () => {
    newCategory.value = { name: "", slug: "", status: "Active", image: "" };
    selectedImageFile.value = null;
    showAddCategoryModal.value = true;
  };

  const closeAddCategoryModal = () => {
    showAddCategoryModal.value = false;
  };

  const setCategoryImageFile = (file: File | null) => {
    selectedImageFile.value = file;
  };

  const submitAddCategory = async (formData?: CategoryInput) => {
    const categoryInput = formData || newCategory.value;

    if (!categoryInput.name?.trim()) {
      error("Please enter a category name.");
      return;
    }

    const slug = categoryInput.slug?.trim() || categoryInput.name.toLowerCase().replace(/\s+/g, "-");

    try {
      await addCategory({
        name: categoryInput.name.trim(),
        slug,
        status: categoryInput.status,
        image: categoryInput.image,
        imageFile: categoryInput.imageFile ?? undefined
      });
      success("Category added successfully!");
      closeAddCategoryModal();
    } catch (err) {
      error("Failed to add category. Please try again.");
    }
  };

  const handleEdit = (id: number) => {
    const category = categories.value.find(c => c.id === id);
    if (!category) {
      error("Category not found");
      return;
    }
    info(`Edit category: ${category.name}`);
  };

  const handleArchive = async (id: number) => {
    try {
      const category = categories.value.find((c) => c.id === id);
      if (!category) {
        error("Category not found");
        return;
      }
      await archiveCategory(id);
      info(`Category ${category.status === 'Active' ? 'archived' : 'unarchived'} successfully`);
    } catch (err) {
      error("Failed to update category status");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this category?")) return;

    try {
      await deleteCategory(id);
      success(`Category deleted successfully`);
    } catch (err) {
      error("Failed to delete category");
    }
  };

  const handleAddCategory = () => openAddCategoryModal();

  return {
    categories,
    isLoading,
    searchQuery,
    statusFilter,
    currentPage,
    rowsPerPage,
    filteredItems,
    paginatedItems,
    totalPages,
    visiblePageNumbers,
    showAddCategoryModal,
    newCategory,
    selectedImageFile,
    openAddCategoryModal,
    closeAddCategoryModal,
    setCategoryImageFile,
    submitAddCategory,
    handleAddCategory,
    handleEdit,
    handleArchive,
    handleDelete,
    editCategory,
  };
};