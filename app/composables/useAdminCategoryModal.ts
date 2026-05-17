import { ref, watch, computed } from 'vue';
import type { Category } from '~/composables/useCategory';
import {
  MODAL_CONFIG,
  STATUS_OPTIONS,
  IMAGE_UPLOAD_CONFIG,
} from '~/composables/constants/category';
import { validateCategoryForm, getFirstErrorMessage } from '~/composables/utils/categoryValidation';

export interface CategoryFormData {
  name: string;
  slug: string;
  status: 'Active' | 'Inactive';
  image?: string;
}

export function useAdminCategoryModal(props: any, emit: any) {
  const formData = ref<CategoryFormData>({ name: '', slug: '', status: 'Active', image: undefined });
  const selectedImage = ref<File | null>(null);
  const imagePreview = ref<string | null>(null);
  const validationErrorMessage = ref<string | null>(null);

  const modalTitle = computed(() => (props.mode === 'add' ? MODAL_CONFIG.ADD_TITLE : MODAL_CONFIG.EDIT_TITLE));
  const submitButtonText = computed(() => (props.mode === 'add' ? MODAL_CONFIG.ADD_BUTTON_TEXT : MODAL_CONFIG.EDIT_BUTTON_TEXT));
  const submitButtonIcon = computed(() => (props.mode === 'add' ? 'mdi:plus' : 'mdi:pencil'));
  const headerIcon = computed(() => (props.mode === 'add' ? 'mdi:tag-plus' : 'mdi:pencil'));

  watch(() => props.category, (newCategory) => {
    if (newCategory && props.mode === 'edit') {
      formData.value = { name: newCategory.name, slug: newCategory.slug, status: newCategory.status, image: newCategory.image };
      validationErrorMessage.value = null;
      selectedImage.value = null;
      imagePreview.value = newCategory.image || null;
    }
  }, { immediate: true });

  watch(() => props.show, (isShow) => {
    if (!isShow) {
      validationErrorMessage.value = null;
      selectedImage.value = null;
      imagePreview.value = null;
      if (props.mode === 'add') {
        formData.value = { name: '', slug: '', status: 'Active', image: undefined };
      }
    }
  });

  const onImageChange = (event: Event) => {
    const target = event.target as HTMLInputElement;
    const file = target.files?.[0] ?? null;
    selectedImage.value = file;
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => { imagePreview.value = e.target?.result as string; };
      reader.readAsDataURL(file);
    } else {
      imagePreview.value = null;
    }
  };

  const handleSubmit = () => {
    const errors = validateCategoryForm({ name: formData.value.name, slug: formData.value.slug, status: formData.value.status });
    if (errors.length > 0) { validationErrorMessage.value = getFirstErrorMessage(errors); return; }
    validationErrorMessage.value = null;
    emit('submit', { name: formData.value.name, slug: formData.value.slug, status: formData.value.status, image: formData.value.image, imageFile: selectedImage.value });
  };

  return {
    formData,
    selectedImage,
    imagePreview,
    validationErrorMessage,
    modalTitle,
    submitButtonText,
    submitButtonIcon,
    headerIcon,
    onImageChange,
    handleSubmit,
    MODAL_CONFIG,
    STATUS_OPTIONS,
    IMAGE_UPLOAD_CONFIG
  };
}
