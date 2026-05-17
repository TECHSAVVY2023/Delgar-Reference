import { useProductApi } from "~/composables/useProductApi";
import type { ProductFormData } from "~/composables/useCreateProduct";

export function useAdminProductsEditProductInfo(props: { editForm: ProductFormData }) {
  const { uploadProductImage } = useProductApi();

  const onImageChange = async (event: Event) => {
    const target = event.target as HTMLInputElement;
    const file = target.files?.[0] ?? null;
    if (!file) return;

    try {
      const imageUrl = await uploadProductImage(file);
      props.editForm.image = imageUrl;
    } catch (error) {
      console.error("Product image upload failed", error);
    }
  };

  return { onImageChange };
}
