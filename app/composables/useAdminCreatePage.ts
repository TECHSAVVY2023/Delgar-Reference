import { useToast } from "~/composables/useToast";
import { useCreateProduct } from "~/composables/useCreateProduct";
import {
  BUTTON_LABELS,
  SUCCESS_MESSAGES,
  ERROR_MESSAGES,
} from "~/composables/constants/product";
import { useAdminGuard } from '~/composables/useAdminGuard';

export function useAdminCreatePage() {
  useAdminGuard();
  const { success, error } = useToast();

  const createProduct = useCreateProduct();
  const {
    handleAddProduct,
    handleGenerateSKU,
    handleGenerateItemCode,
    handleImageFile,
  } = createProduct;

  const handleImageUpload = async (file: File) => {
    try {
      await handleImageFile(file);
      success(SUCCESS_MESSAGES.IMAGE_UPLOADED);
    } catch (err) {
      error(ERROR_MESSAGES.IMAGE_UPLOAD_FAILED);
    }
  };

  const submitCreateProduct = () => {
    handleAddProduct({ success, error });
  };

  const onGenerateSKU = () => {
    const sku = handleGenerateSKU();
    success(`${SUCCESS_MESSAGES.SKU_GENERATED}${sku}`);
  };

  const onGenerateItemCode = () => {
    const itemCode = handleGenerateItemCode();
    success(`${SUCCESS_MESSAGES.ITEM_CODE_GENERATED}${itemCode}`);
  };

  return {
    ...createProduct,
    BUTTON_LABELS,
    handleImageUpload,
    submitCreateProduct,
    onGenerateSKU,
    onGenerateItemCode
  };
}
