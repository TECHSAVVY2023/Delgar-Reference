// Shared types for Activity Logs feature
export interface ActivityLog {
  id: number;
  action: string;
  user: string;
  timestamp: string;
  details: string;
  type: string;
  entity: string;
}

export type ActivityLogType =
  | 'create' | 'update' | 'delete' | 'archive'
  | 'restore' | 'login' | 'login_failed' | 'alert'
  | 'import' | 'export';

export type ActivityLogEntity =
  | 'product' | 'stock' | 'category' | 'subcategory'
  | 'auth' | 'report' | 'unknown';

// API response type
export interface ActivityLogApiResponse {
  id: number;
  action: string;
  user?: { email: string };
  date_time: string;
  details?: string;
  type?: string;
  entity?: string;
}