// Product Creation Constants - Design Tokens & Configuration

// Brand Color
export const BRAND_COLOR = '#8B0101';

// Form Input Classes
export const INPUT_CLASSES =
  'w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent hover:border-gray-400 transition';

export const SELECT_CLASSES =
  'w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent hover:border-gray-400 transition bg-white cursor-pointer';

export const TEXTAREA_CLASSES =
  'w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent hover:border-gray-400 transition resize-none';

// Button Classes
export const PRIMARY_BUTTON_CLASSES =
  'px-6 py-2 bg-amber-500 text-white rounded-lg font-semibold hover:bg-amber-600 transition';

export const SECONDARY_BUTTON_CLASSES =
  'px-6 py-2 bg-[#092C4C] text-white rounded-lg font-semibold hover:bg-[#071f38] transition';

export const SECONDARY_ICON_BUTTON_CLASSES =
  'px-4 py-2 bg-[#092C4C] text-white rounded-lg font-semibold hover:bg-[#071f38] transition flex items-center gap-2';

export const TEXT_BUTTON_CLASSES =
  'px-0.5 py-0.75 bg-amber-500 text-white rounded text-sm font-medium hover:bg-amber-600 transition';

// Form Section Classes
export const FORM_SECTION_CLASSES = 'bg-white rounded-xl border border-gray-200 overflow-hidden';
export const FORM_SECTION_HEADER_CLASSES = 'bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center gap-2';
export const FORM_SECTION_TITLE_CLASSES = 'text-lg font-semibold text-gray-900';
export const FORM_SECTION_CONTENT_CLASSES = 'p-6 space-y-6';

// Grid Classes
export const GRID_2_COL_CLASSES = 'grid grid-cols-2 gap-6';
export const GRID_3_COL_CLASSES = 'grid grid-cols-3 gap-6';

// Label Classes
export const LABEL_CLASSES = 'block text-sm font-medium text-gray-700 mb-2';
export const REQUIRED_INDICATOR_CLASSES = 'text-red-500';

// Icon Classes
export const ICON_SIZE = 'w-5 h-5';
export const ICON_AMBER_CLASSES = 'w-5 h-5 text-amber-500';
export const ICON_GRAY_CLASSES = 'w-5 h-5 text-gray-400';

// Form Validation
export const VALIDATION_CONFIG = {
  MAX_PRODUCT_NAME_LENGTH: 100,
  MAX_DESCRIPTION_LENGTH: 500,
  MAX_SLUG_LENGTH: 150,
  MAX_SKU_LENGTH: 50,
  MAX_ITEM_CODE_LENGTH: 50,
  MIN_PRICE: 0,
  MAX_PRICE: 999999.99,
  REQUIRED_FIELDS: ['productName', 'sku', 'slug', 'categoryId', 'unit', 'sellingType', 'barcodeSymbology'],
} as const;

// Image Upload
export const IMAGE_UPLOAD_CONFIG = {
  MAX_SIZE_MB: 5,
  MIN_WIDTH_PX: 500,
  MIN_HEIGHT_PX: 500,
  ACCEPTED_TYPES: 'image/jpeg,image/png,image/webp',
  HELP_TEXT: 'Minimum 500x500px, JPG/PNG/WebP',
} as const;

// Section Headers  
export const SECTION_HEADERS = {
  PRODUCT_INFO: 'Product Information',
  PRICING_STOCKS: 'Pricing & Stocks',
  IMAGES: 'Images',
} as const;

// Button Labels
export const BUTTON_LABELS = {
  ADD_PRODUCT: 'Add Product',
  CANCEL: 'Cancel',
  GENERATE: 'Generate',
  CHOOSE_IMAGE: 'Choose Image',
  BACK_TO_PRODUCTS: 'Back to Products',
} as const;

// Placeholder Text
export const PLACEHOLDERS = {
  PRODUCT_NAME: 'e.g. Frozen Chicken Breast',
  DESCRIPTION: 'Enter product description...',
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  NO_IMAGE: 'No image uploaded yet.',
  IMAGE_UPLOAD_FAILED: 'Image upload failed. Try again.',
  PRODUCT_CREATE_FAILED: 'Failed to create product. Please try again.',
  MISSING_REQUIRED: 'Please fill in all required fields.',
  INVALID_PRICE: 'Please provide a valid price.',
  INVALID_STOCK: 'Please provide valid stock quantity and threshold.',
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  PRODUCT_CREATED: 'Product created successfully!',
  IMAGE_UPLOADED: 'Product image uploaded successfully.',
  SKU_GENERATED: 'SKU generated: ',
  ITEM_CODE_GENERATED: 'Item Code generated: ',
} as const;
