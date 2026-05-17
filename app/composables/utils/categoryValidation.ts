import { VALIDATION_CONFIG } from '../constants/category';

/**
 * Validation result type
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Validate category name
 */
export const validateCategoryName = (name: string): ValidationError | null => {
  if (!name || !name.trim()) {
    return { field: 'name', message: 'Category name is required' };
  }
  if (name.length < VALIDATION_CONFIG.MIN_NAME_LENGTH) {
    return { field: 'name', message: `Name must be at least ${VALIDATION_CONFIG.MIN_NAME_LENGTH} character` };
  }
  if (name.length > VALIDATION_CONFIG.MAX_NAME_LENGTH) {
    return {
      field: 'name',
      message: `Name cannot exceed ${VALIDATION_CONFIG.MAX_NAME_LENGTH} characters (currently ${name.length})`,
    };
  }
  return null;
};

/**
 * Validate category slug
 */
export const validateCategorySlug = (slug: string): ValidationError | null => {
  if (!slug) return null; // Slug is optional

  if (slug.length > VALIDATION_CONFIG.MAX_SLUG_LENGTH) {
    return {
      field: 'slug',
      message: `Slug cannot exceed ${VALIDATION_CONFIG.MAX_SLUG_LENGTH} characters`,
    };
  }

  // Check for valid slug format (lowercase, hyphens, no spaces)
  if (!/^[a-z0-9-]*$/.test(slug)) {
    return {
      field: 'slug',
      message: 'Slug can only contain lowercase letters, numbers, and hyphens',
    };
  }

  return null;
};

/**
 * Validate category status
 */
export const validateCategoryStatus = (status: string): ValidationError | null => {
  const validStatuses = ['Active', 'Inactive'];
  if (!validStatuses.includes(status)) {
    return { field: 'status', message: 'Invalid status value' };
  }
  return null;
};

/**
 * Validate entire category form
 */
export const validateCategoryForm = (data: {
  name: string;
  slug?: string;
  status: string;
}): ValidationError[] => {
  const errors: ValidationError[] = [];

  const nameError = validateCategoryName(data.name);
  if (nameError) errors.push(nameError);

  const slugError = validateCategorySlug(data.slug || '');
  if (slugError) errors.push(slugError);

  const statusError = validateCategoryStatus(data.status);
  if (statusError) errors.push(statusError);

  return errors;
};

/**
 * Check if there are any validation errors
 */
export const hasValidationErrors = (errors: ValidationError[]): boolean => {
  return errors.length > 0;
};

/**
 * Get first error message
 */
export const getFirstErrorMessage = (errors: ValidationError[]): string | null => {
  return errors?.[0]?.message ?? null;
};
