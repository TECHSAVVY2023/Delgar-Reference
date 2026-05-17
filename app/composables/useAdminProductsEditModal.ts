import { useProductApi } from "~/composables/useProductApi";
import type { ProductFormData } from "~/composables/useCreateProduct";

export function useAdminProductsEditModal(props: { editForm: ProductFormData }) {
  const { uploadProductImage } = useProductApi();

  const onUploadFile = async (file: File) => {
    try {
      const imageUrl = await uploadProductImage(file);
      props.editForm.image = imageUrl;
    } catch (error) {
      console.error("Product image upload failed", error);
    }
  };

  return {
    onUploadFile
  };
}
