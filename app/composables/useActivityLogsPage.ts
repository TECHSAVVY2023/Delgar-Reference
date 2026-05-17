import { ref, computed, watch } from 'vue';
import { useActivityLogsData } from '~/composables/useActivityLogsData';
import type { ActivityLog } from './types/activityLogs';
import { PAGINATION, TYPE_BADGE_CLASSES, TIME_CONSTANTS } from './constants/activityLogs';

// Utility functions
const formatTimestamp = (iso: string): string => {
  const d = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / TIME_CONSTANTS.MILLISECONDS_PER_MINUTE);
  const diffHours = Math.floor(diffMs / TIME_CONSTANTS.MILLISECONDS_PER_HOUR);
  const diffDays = Math.floor(diffMs / TIME_CONSTANTS.MILLISECONDS_PER_DAY);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < TIME_CONSTANTS.DAYS_PER_WEEK) return `${diffDays}d ago`;

  return d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const typeBadgeClass = (type: string): string => {
  return TYPE_BADGE_CLASSES[type] ?? 'bg-gray-100 text-gray-700 border-gray-300';
};

const entityLabel = (entity: string): string => {
  return entity.charAt(0).toUpperCase() + entity.slice(1);
};

const calculateVisiblePageNumbers = (currentPage: number, totalPages: number): number[] => {
  if (totalPages <= PAGINATION.MAX_VISIBLE_PAGES) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: number[] = [];
  let start = Math.max(1, currentPage - 2);
  let end = Math.min(totalPages, start + 4);

  if (end - start < 4) {
    start = Math.max(1, end - 4);
  }

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  return pages;
};

export function useActivityLogsPage() {
  const { logs, isLoading, error, refreshLogs } = useActivityLogsData();

  // Reactive state
  const searchQuery = ref('');
  const typeFilter = ref('All');
  const entityFilter = ref('All');
  const currentPage = ref(1);
  const rowsPerPage = ref(PAGINATION.DEFAULT_ROWS_PER_PAGE as number);

  // Computed filter options
  const typeOptions = computed(() => {
    const types = [...new Set(logs.value.map((l) => l.type))].sort();
    return ['All', ...types];
  });

  const entityOptions = computed(() => {
    const entities = [...new Set(logs.value.map((l) => l.entity))].sort();
    return ['All', ...entities];
  });

  // Filtered logs
  const filteredLogs = computed(() => {
    return logs.value.filter((log) => {
      const matchSearch =
        searchQuery.value === '' ||
        log.action.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        log.user.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        log.details.toLowerCase().includes(searchQuery.value.toLowerCase());

      const matchType = typeFilter.value === 'All' || log.type === typeFilter.value;
      const matchEntity = entityFilter.value === 'All' || log.entity === entityFilter.value;

      return matchSearch && matchType && matchEntity;
    });
  });

  // Pagination
  const paginatedLogs = computed(() => {
    const start = (currentPage.value - 1) * rowsPerPage.value;
    return filteredLogs.value.slice(start, start + rowsPerPage.value);
  });

  const totalPages = computed(() =>
    Math.max(1, Math.ceil(filteredLogs.value.length / rowsPerPage.value))
  );

  const visiblePageNumbers = computed(() =>
    calculateVisiblePageNumbers(currentPage.value, totalPages.value)
  );

  // Reset to first page when filters change
  const resetPagination = () => {
    currentPage.value = 1;
  };

  // Watch for filter changes and reset pagination
  watch([searchQuery, typeFilter, entityFilter], resetPagination);

  return {
    // State
    searchQuery,
    typeFilter,
    entityFilter,
    currentPage,
    rowsPerPage,

    // Data
    logs,
    isLoading,
    error,

    // Computed
    typeOptions,
    entityOptions,
    filteredLogs,
    paginatedLogs,
    totalPages,
    visiblePageNumbers,

    // Utilities
    formatTimestamp,
    typeBadgeClass,
    entityLabel,

    // Actions
    refreshLogs,
  };
}
