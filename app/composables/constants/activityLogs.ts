// Constants for Activity Logs feature
export const BRAND_COLOR = "#8B0101";

export const PAGINATION = {
  DEFAULT_ROWS_PER_PAGE: 10,
  MAX_VISIBLE_PAGES: 5,
  ROWS_PER_PAGE_OPTIONS: [5, 10, 15, 20],
} as const;

export const TYPE_BADGE_CLASSES: Record<string, string> = {
  create: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  update: 'bg-blue-100 text-blue-800 border-blue-300',
  delete: 'bg-red-100 text-red-800 border-red-300',
  archive: 'bg-amber-100 text-amber-800 border-amber-300',
  restore: 'bg-teal-100 text-teal-800 border-teal-300',
  login: 'bg-gray-100 text-gray-700 border-gray-300',
  login_failed: 'bg-red-50 text-red-700 border-red-200',
  alert: 'bg-orange-100 text-orange-800 border-orange-300',
  import: 'bg-indigo-100 text-indigo-800 border-indigo-300',
  export: 'bg-slate-100 text-slate-700 border-slate-300',
} as const;

export const TIME_CONSTANTS = {
  MILLISECONDS_PER_MINUTE: 60000,
  MILLISECONDS_PER_HOUR: 3600000,
  MILLISECONDS_PER_DAY: 86400000,
  DAYS_PER_WEEK: 7,
} as const;