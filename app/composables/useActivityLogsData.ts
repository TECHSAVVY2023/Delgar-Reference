import { onMounted } from 'vue';
import { useActivityLogsApi, type ActivityLog } from './useActivityLogsApi';

export const useActivityLogsData = () => {
  const { fetchActivityLogs } = useActivityLogsApi();

  const logs = useState<ActivityLog[]>("activityLogs", () => []);
  const isLoading = useState<boolean>("activityLogsLoading", () => false);
  const error = useState<string | null>("activityLogsError", () => null);

  const loadLogs = async () => {
    try {
      isLoading.value = true;
      error.value = null;

      const fetchedLogs = await fetchActivityLogs();
      logs.value = fetchedLogs;
    } catch (err) {
      error.value = 'Failed to load activity logs';
      console.error('Error loading activity logs:', err);
    } finally {
      isLoading.value = false;
    }
  };

  // Load logs on mount
  onMounted(() => {
    loadLogs();
  });

  const refreshLogs = async () => {
    await loadLogs();
  };

  return {
    logs,
    isLoading,
    error,
    loadLogs,
    refreshLogs
  };
};
