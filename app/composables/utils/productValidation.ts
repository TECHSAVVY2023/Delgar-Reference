import { VALIDATION_CONFIG, IMAGE_UPLOAD_CONFIG } from '../constants/product';

/**
 * Validation result interface
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Validate product name
 */
export const validateProductName = (name: string): ValidationError | null => {
  if (!name || !name.trim()) {
    return { field: 'productName', message: 'Product name is required' };
  }
  if (name.length > VALIDATION_CONFIG.MAX_PRODUCT_NAME_LENGTH) {
    return {
      field: 'productName',
      message: `Name cannot exceed ${VALIDATION_CONFIG.MAX_PRODUCT_NAME_LENGTH} characters`,
    };
  }
  return null;
};

/**
 * Validate product slug
 */
export const validateProductSlug = (slug: string): ValidationError | null => {
  if (!slug || !slug.trim()) {
    return { field: 'slug', message: 'Slug is required' };
  }
  if (slug.length > VALIDATION_CONFIG.MAX_SLUG_LENGTH) {
    return {
      field: 'slug',
      message: `Slug cannot exceed ${VALIDATION_CONFIG.MAX_SLUG_LENGTH} characters`,
    };
  }
  if (!/^[a-z0-9-]*$/.test(slug)) {
    return {
      field: 'slug',
      message: 'Slug can only contain lowercase letters, numbers, and hyphens',
    };
  }
  return null;
};

/**
 * Validate SKU
 */
export const validateSKU = (sku: string): ValidationError | null => {
  if (!sku || !sku.trim()) {
    return { field: 'sku', message: 'SKU is required' };
  }
  if (sku.length > VALIDATION_CONFIG.MAX_SKU_LENGTH) {
    return {
      field: 'sku',
      message: `SKU cannot exceed ${VALIDATION_CONFIG.MAX_SKU_LENGTH} characters`,
    };
  }
  return null;
};

/**
 * Validate item code
 */
export const validateItemCode = (code: string): ValidationError | null => {
  if (!code || !code.trim()) {
    return { field: 'itemCode', message: 'Item code is required' };
  }
  if (code.length > VALIDATION_CONFIG.MAX_ITEM_CODE_LENGTH) {
    return {
      field: 'itemCode',
      message: `Item code cannot exceed ${VALIDATION_CONFIG.MAX_ITEM_CODE_LENGTH} characters`,
    };
  }
  return null;
};

/**
 * Validate price (accepts string or number)
 */
export const validatePrice = (price: string | number, fieldName: string): ValidationError | null => {
  const priceStr = String(price).trim();
  
  if (!priceStr) {
    return { field: fieldName, message: `${fieldName} is required` };
  }

  const numPrice = Number(priceStr);
  if (!Number.isFinite(numPrice)) {
    return { field: fieldName, message: `${fieldName} must be a valid number` };
  }
  if (numPrice < VALIDATION_CONFIG.MIN_PRICE) {
    return {
      field: fieldName,
      message: `${fieldName} cannot be negative`,
    };
  }
  if (numPrice > VALIDATION_CONFIG.MAX_PRICE) {
    return {
      field: fieldName,
      message: `${fieldName} exceeds maximum allowed value`,
    };
  }

  return null;
};

/**
 * Validate stock quantity and threshold (accepts string or number)
 */
export const validateStock = (
  quantity: string | number,
  threshold: string | number
): ValidationError | null => {
  const quantityStr = String(quantity).trim();
  
  if (!quantityStr) {
    return { field: 'quantity', message: 'Stock quantity is required' };
  }

  const numQuantity = Number(quantityStr);
  if (!Number.isInteger(numQuantity) || numQuantity < 0) {
    return { field: 'quantity', message: 'Quantity must be a positive number' };
  }

  const thresholdStr = String(threshold).trim();
  
  if (!thresholdStr) {
    return { field: 'threshold', message: 'Stock threshold is required' };
  }

  const numThreshold = Number(thresholdStr);
  if (!Number.isInteger(numThreshold) || numThreshold < 0) {
    return { field: 'threshold', message: 'Threshold must be a positive number' };
  }

  return null;
};

/**
 * Validate image file
 */
export const validateImageFile = (file: File): ValidationError | null => {
  if (!file) return null; // Image is optional

  // Check file size
  const maxSizeBytes = IMAGE_UPLOAD_CONFIG.MAX_SIZE_MB * 1024 * 1024;
  if (file.size > maxSizeBytes) {
    return {
      field: 'image',
      message: `Image size cannot exceed ${IMAGE_UPLOAD_CONFIG.MAX_SIZE_MB}MB`,
    };
  }

  // Check file type
  const acceptedTypes = IMAGE_UPLOAD_CONFIG.ACCEPTED_TYPES.split(',');
  if (!acceptedTypes.includes(file.type)) {
    return {
      field: 'image',
      message: 'Only JPG, PNG, and WebP images are allowed',
    };
  }

  return null;
};

/**
 * Get first validation error message
 */
export const getFirstErrorMessage = (errors: ValidationError[]): string | null => {
  return errors?.[0]?.message ?? null;
};

/**
 * Check if there are validation errors
 */
export const hasValidationErrors = (errors: ValidationError[]): boolean => {
  return errors.length > 0;
};
