import { STATUS_BADGE_CLASSES, BRAND_COLOR } from '~/composables/constants/category';

export function useAdminCategoryTable() {
  const getStatusBadgeClass = (status: string): string => {
    return STATUS_BADGE_CLASSES[status] ?? STATUS_BADGE_CLASSES['Inactive']!;
  };

  return {
    getStatusBadgeClass,
    BRAND_COLOR
  };
}
