import { computed, ref, watch } from "vue";
import { useRouter } from "vue-router";
import { useCategory } from "~/composables/useCategory";
import { useOptionsData } from "~/composables/useOptionsData";
import { useProductApi } from "~/composables/useProductApi";
import type { ApiProductPayload } from "~/composables/useProductApi";
import {
  validateProductName,
  validateProductSlug,
  validateSKU,
  validateItemCode,
  validatePrice,
  validateStock,
  validateImageFile,
  getFirstErrorMessage,
  type ValidationError,
} from "~/composables/utils/productValidation";

export type ProductFormData = {
  productName: string;
  sku: string;
  categoryId: number | null;
  brand: string;
  itemCode: string;
  description: string;
  slug: string;
  sellingType: "Retail" | "Wholesale" | "Both";
  unit: string;
  barcodeSymbology: string;
  expDate: string;
  retailPrice: string;
  wholesalePrice: string;
  quantity: string;
  threshold: string;
  status: boolean;
  image?: string;
};

export const useCreateProduct = () => {
  const router = useRouter();
  const { categories } = useCategory();
  const { options } = useOptionsData();
  const { createProduct, uploadProductImage } = useProductApi();

  const formData = ref<ProductFormData>({
    productName: "",
    sku: "",
    categoryId: null,
    brand: "",
    itemCode: "",
    description: "",
    slug: "",
    sellingType: "Retail",
    unit: "",
    barcodeSymbology: "",
    expDate: "",
    retailPrice: "",
    wholesalePrice: "",
    quantity: "",
    threshold: "",
    status: true,
    image: "",
  });

  const productCategories = computed(() =>
    categories.value
      .filter((item) => item.status === 'Active' && !/^all\b/i.test(item.name.trim()))
      .map((item) => ({ id: item.id, name: item.name })),
  );
  const brands = computed(() => options.value.brandOptions);
  const units = computed(() => options.value.units);
  const sellingTypes = computed(() => ["Retail", "Wholesale", "Both"]);
  const barcodeSymbologies = computed(() => options.value.barcodeSymbologies);

  const handleCancel = () => router.push("/admin/products");

  /**
   * Generate optimized SKU: SKU-YYYYMMDD-XXXXX
   * Example: SKU-20260327-A1B2C
   */
  const handleGenerateSKU = (): string => {
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const hash = Math.random()
      .toString(36)
      .substring(2, 7)
      .toUpperCase();
    const sku = `SKU-${date}-${hash}`;
    formData.value.sku = sku;
    return sku;
  };

  /**
   * Generate optimized Item Code: ITEM-YYYYMMDD-XXXXX
   * Example: ITEM-20260327-XYZ12
   */
  const handleGenerateItemCode = (): string => {
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const hash = Math.random()
      .toString(36)
      .substring(2, 7)
      .toUpperCase();
    const itemCode = `ITEM-${date}-${hash}`;
    formData.value.itemCode = itemCode;
    return itemCode;
  };

  watch(
    () => formData.value.productName,
    (newName) => {
      if (newName) {
        const slug = newName
          .toLowerCase()
          .trim()
          .replace(/\s+/g, "-")
          .replace(/[^a-z0-9\-]/g, "");
        formData.value.slug = slug;
      }
    }
  );

  const handleImageFile = async (file: File) => {
    // Validate image file
    const imageError = validateImageFile(file);
    if (imageError) {
      throw new Error(imageError.message);
    }

    try {
      const imagePath = await uploadProductImage(file);
      formData.value.image = imagePath;
      return imagePath;
    } catch (err) {
      console.error("Image upload error:", err);
      throw err;
    }
  };

  /**
   * Validate entire product form before submission
   */
  const validateForm = (): ValidationError[] => {
    const errors: ValidationError[] = [];

    // Required fields validation
    const nameError = validateProductName(formData.value.productName);
    if (nameError) errors.push(nameError);

    const slugError = validateProductSlug(formData.value.slug);
    if (slugError) errors.push(slugError);

    const skuError = validateSKU(formData.value.sku);
    if (skuError) errors.push(skuError);

    const itemCodeError = validateItemCode(formData.value.itemCode);
    if (itemCodeError) errors.push(itemCodeError);

    // Category required
    if (!formData.value.categoryId) {
      errors.push({ field: "categoryId", message: "Please select a category" });
    }

    // Unit required
    if (!formData.value.unit) {
      errors.push({ field: "unit", message: "Please select a unit" });
    }

    // Barcode symbology required
    if (!formData.value.barcodeSymbology) {
      errors.push({ field: "barcodeSymbology", message: "Please select a barcode symbology" });
    }

    // Price validation based on selling type
    if (formData.value.sellingType === "Retail" || formData.value.sellingType === "Both") {
      const retailError = validatePrice(formData.value.retailPrice, "Retail Price");
      if (retailError) errors.push(retailError);
    }

    if (formData.value.sellingType === "Wholesale" || formData.value.sellingType === "Both") {
      const wholesaleError = validatePrice(formData.value.wholesalePrice, "Wholesale Price");
      if (wholesaleError) errors.push(wholesaleError);
    }

    // Stock validation
    const stockError = validateStock(formData.value.quantity, formData.value.threshold);
    if (stockError) errors.push(stockError);

    return errors;
  };

  const handleAddProduct = async ({
    success,
    error,
  }: {
    success: (msg: string) => void;
    error: (msg: string) => void;
  }) => {
    // Validate form
    const validationErrors = validateForm();
    if (validationErrors.length > 0) {
      const errorMessage = getFirstErrorMessage(validationErrors);
      error(errorMessage || "Please fill in all required fields correctly.");
      return;
    }

    try {
      // Build pricing payload
      const pricingPayload: { retail?: number; wholesale?: number } = {};
      if (formData.value.sellingType === "Retail" || formData.value.sellingType === "Both") {
        pricingPayload.retail = Number(formData.value.retailPrice);
      }
      if (formData.value.sellingType === "Wholesale" || formData.value.sellingType === "Both") {
        pricingPayload.wholesale = Number(formData.value.wholesalePrice);
      }

      const payload: ApiProductPayload = {
        sku: formData.value.sku,
        product_name: formData.value.productName,
        brand: formData.value.brand || "",
        unit: formData.value.unit || "",
        slug: formData.value.slug,
        selling_type: formData.value.sellingType,
        category: formData.value.categoryId,
        item_code: formData.value.itemCode,
        barcode_sym: formData.value.barcodeSymbology,
        description: formData.value.description || "",
        image: formData.value.image || "",
        exp_date: formData.value.expDate || null,
        pricing: pricingPayload,
        stocks: {
          quantity: Number(formData.value.quantity),
          threshold: Number(formData.value.threshold),
          status: formData.value.status,
          date_restocked: new Date().toISOString().slice(0, 10),
        },
      };

      console.log("Payload being sent to backend:", payload);
      await createProduct(payload);
      success("Product created successfully!");
      router.push("/admin/products");
    } catch (err: any) {
      console.error("Product creation error:", err);
      console.error("Response body:", err.data);
      const errorMsg = err.data?.error || err.data || "Failed to create product. Please try again.";
      error(errorMsg);
    }
  };

  return {
    formData,
    productCategories,
    brands,
    units,
    sellingTypes,
    barcodeSymbologies,
    handleCancel,
    handleAddProduct,
    handleGenerateSKU,
    handleGenerateItemCode,
    handleImageFile,
    validateForm,
  };
};
