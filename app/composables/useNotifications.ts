import { ref, readonly, onMounted, onUnmounted } from 'vue';
import { useApi } from './useApi';

export interface Notification {
  id: number;
  title: string;
  message: string;
  type: 'order' | 'stock' | 'expired';
  is_read: boolean;
  created_on: string;
  related_id: string;
  customer_name?: string | null;
  customer_contact?: string | null;
}

const notifications = ref<Notification[]>([]);
const unreadCount = ref(0);
const loading = ref(false);
const error = ref<string | null>(null);

let notificationsPollInterval: number | null = null;
let unreadCountPollInterval: number | null = null;
let activeNotificationSubscribers = 0;

export const useNotifications = () => {
  const { apiFetch } = useApi();

  // Fetch notifications
  const fetchNotifications = async () => {
    try {
      loading.value = true;
      error.value = null;
      const data = await apiFetch<Notification[]>('/notifications/');
      notifications.value = data;
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch notifications';
      console.error('Error fetching notifications:', err);
    } finally {
      loading.value = false;
    }
  };

  // Fetch unread count
  const fetchUnreadCount = async () => {
    try {
      const data = await apiFetch<{ count: number }>('/notifications/unread_count/');
      unreadCount.value = data.count;
    } catch (err: any) {
      console.error('Error fetching unread count:', err);
    }
  };

  const startPolling = (pollInterval: number = 5000) => {
    if (!notificationsPollInterval) {
      notificationsPollInterval = window.setInterval(() => {
        fetchNotifications();
      }, pollInterval);
    }

    if (!unreadCountPollInterval) {
      unreadCountPollInterval = window.setInterval(() => {
        fetchUnreadCount();
      }, pollInterval);
    }
  };

  const stopPolling = () => {
    if (notificationsPollInterval !== null) {
      window.clearInterval(notificationsPollInterval);
      notificationsPollInterval = null;
    }
    if (unreadCountPollInterval !== null) {
      window.clearInterval(unreadCountPollInterval);
      unreadCountPollInterval = null;
    }
  };

  // Mark notification as read
  const markAsRead = async (notificationId: number) => {
    try {
      await apiFetch(`/notifications/${notificationId}/mark_as_read/`, {
        method: 'POST',
      });

      const notification = notifications.value.find(n => n.id === notificationId);
      if (notification) {
        notification.is_read = true;
        unreadCount.value = Math.max(0, unreadCount.value - 1);
      }
      return true;
    } catch (err: any) {
      error.value = err.message || 'Failed to mark notification as read';
      console.error('Error marking notification as read:', err);
      return false;
    }
  };

  // Mark all notifications as read
  const markAllAsRead = async () => {
    try {
      await apiFetch('/notifications/mark_all_as_read/', {
        method: 'POST',
      });

      notifications.value.forEach(n => n.is_read = true);
      unreadCount.value = 0;
      return true;
    } catch (err: any) {
      error.value = err.message || 'Failed to mark all notifications as read';
      console.error('Error marking all notifications as read:', err);
      return false;
    }
  };

  // Delete notification
  const deleteNotification = async (notificationId: number) => {
    try {
      await apiFetch(`/notifications/${notificationId}/`, {
        method: 'DELETE',
      });

      const index = notifications.value.findIndex(n => n.id === notificationId);
      if (index > -1) {
        const notification = notifications.value[index];
        if (notification) {
          const wasUnread = !notification.is_read;
          notifications.value.splice(index, 1);
          if (wasUnread) {
            unreadCount.value = Math.max(0, unreadCount.value - 1);
          }
        }
      }
      return true;
    } catch (err: any) {
      error.value = err.message || 'Failed to delete notification';
      console.error('Error deleting notification:', err);
      return false;
    }
  };

  // Get notification variant based on type
  const getNotificationVariant = (type: string) => {
    switch (type) {
      case 'stock':
        return 'warning';
      case 'expired':
        return 'error';
      case 'order':
      default:
        return 'info';
    }
  };

  // Format time ago
  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${diffInDays}d ago`;
  };

  // Initialize - fetch data and start polling once there is an active consumer
  onMounted(() => {
    activeNotificationSubscribers += 1;
    if (activeNotificationSubscribers === 1) {
      fetchNotifications();
      fetchUnreadCount();
      startPolling();
    }
  });

  onUnmounted(() => {
    activeNotificationSubscribers = Math.max(0, activeNotificationSubscribers - 1);
    if (activeNotificationSubscribers === 0) {
      stopPolling();
    }
  });

  return {
    notifications: readonly(notifications),
    unreadCount: readonly(unreadCount),
    loading: readonly(loading),
    error: readonly(error),
    fetchNotifications,
    fetchUnreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    getNotificationVariant,
    formatTimeAgo,
  };
};