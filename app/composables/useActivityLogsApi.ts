import { useApi } from './useApi';
import type { ActivityLog, ActivityLogApiResponse } from './types/activityLogs';

export type { ActivityLog };

export const useActivityLogsApi = () => {
  const { apiFetch } = useApi();

  const fetchActivityLogs = async (): Promise<ActivityLog[]> => {
    try {
      const response = await apiFetch<ActivityLogApiResponse[]>('/logs/', { method: 'GET' });

      if (Array.isArray(response)) {
        return response.map((log: ActivityLogApiResponse): ActivityLog => ({
          id: log.id,
          action: log.action,
          user: log.user?.email || 'system',
          timestamp: log.date_time,
          details: log.details || '',
          type: log.type || 'INFO',
          entity: log.entity || 'unknown',
        }));
      }
      return [];
    } catch (err) {
      console.error('Failed to fetch activity logs:', err);
      // Return empty array instead of throwing to prevent UI crashes
      return [];
    }
  };

  return {
    fetchActivityLogs,
  };
};
