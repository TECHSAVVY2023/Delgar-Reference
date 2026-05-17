import { computed } from 'vue';
import { useActivityLogsPage } from '~/composables/useActivityLogsPage';
import { useClientAuth } from '~/composables/useClientAuth';
import { useAdminGuard } from '~/composables/useAdminGuard';

export function useAdminActivityLogsPage() {
  useAdminGuard();

  const { user } = useClientAuth();
  const isSuperAdmin = computed(() => user.value?.usertype === 'Admin');

  const activityLogsPage = useActivityLogsPage();

  const exportPdf = () => console.info('PDF export functionality to be implemented');
  const exportExcel = () => console.info('Excel export functionality to be implemented');
  const refreshPage = () => console.info('Page refresh functionality to be implemented');

  return {
    ...activityLogsPage,
    isSuperAdmin,
    exportPdf,
    exportExcel,
    refreshPage
  };
}
