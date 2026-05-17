// Category Constants - Design Tokens & Configuration

// Brand Color
export const BRAND_COLOR = '#8B0101';

// Status Options
export const STATUS_OPTIONS = ['All', 'Active', 'Inactive'] as const;
export type StatusOption = typeof STATUS_OPTIONS[number];

// Status Badge Classes
export const STATUS_BADGE_CLASSES: Record<string, string> = {
  Active: 'inline-flex px-2 py-0.5 text-[10px] font-medium rounded border-2 border-green-600 bg-green-500 text-white',
  Inactive: 'inline-flex px-2 py-0.5 text-[10px] font-medium rounded border-2 border-gray-400 bg-gray-100 text-gray-700',
};

// Form Input Classes
export const INPUT_CLASSES =
  'w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent hover:border-gray-400 transition';

export const SELECT_CLASSES =
  'w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent hover:border-gray-400 transition bg-white cursor-pointer';

// Button Classes
export const PRIMARY_BUTTON_CLASSES =
  'px-4 py-2 text-sm font-semibold text-white bg-amber-500 hover:bg-amber-600 rounded-lg transition flex items-center gap-2';

export const SECONDARY_BUTTON_CLASSES =
  'px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition';

// Action Button Classes
export const ACTION_BUTTON_CLASSES = 'p-1.5 text-gray-400 rounded transition';
export const ACTION_BUTTON_HOVERS: Record<string, string> = {
  archive: 'hover:text-blue-600 hover:bg-blue-50',
  edit: 'hover:text-amber-600 hover:bg-amber-50',
  delete: 'hover:text-red-600 hover:bg-red-50',
};

// Rows Per Page Options
export const ROWS_PER_PAGE_OPTIONS = [5, 10, 15, 20] as const;
export type RowsPerPageOption = typeof ROWS_PER_PAGE_OPTIONS[number];

// Modal Configuration
export const MODAL_CONFIG = {
  ADD_TITLE: 'Add Category',
  EDIT_TITLE: 'Edit Category',
  ADD_BUTTON_TEXT: 'Add Category',
  EDIT_BUTTON_TEXT: 'Update Category',
  CANCEL_BUTTON_TEXT: 'Cancel',
} as const;

// Validation Configuration
export const VALIDATION_CONFIG = {
  MAX_NAME_LENGTH: 50,
  MAX_SLUG_LENGTH: 100,
  MIN_NAME_LENGTH: 1,
} as const;

// Image Upload Configuration
export const IMAGE_UPLOAD_CONFIG = {
  ACCEPTED_TYPES: 'image/*',
  MAX_SIZE_MB: 5, // 5MB
  HELP_TEXT: 'Image will be uploaded and stored in category image folder.',
} as const;
