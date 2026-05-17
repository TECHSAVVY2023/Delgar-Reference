import { useRouter } from 'vue-router';
import { useNotificationsSidebar } from '~/composables/useNotificationsSidebar';
import { useNotifications } from '~/composables/useNotifications';
import { useToast } from '~/composables/useToast';

export function useAdminNotificationsSidebarLogic() {
  const router = useRouter();
  const { notificationsOpen, closeNotifications } = useNotificationsSidebar();
  const {
    notifications,
    unreadCount,
    loading,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    getNotificationVariant,
    formatTimeAgo,
  } = useNotifications();
  const { success, error } = useToast();

  const handleMarkAsRead = async (notificationId: number) => {
    const result = await markAsRead(notificationId);
    if (result) {
      success('Notification marked as read');
    } else {
      error('Unable to mark as read');
    }
  };

  const handleDelete = async (notificationId: number) => {
    const result = await deleteNotification(notificationId);
    if (result) {
      success('Notification deleted');
    } else {
      error('Unable to delete notification');
    }
  };

  const handleMarkAllAsRead = async () => {
    if (unreadCount.value === 0) {
      return;
    }

    const result = await markAllAsRead();
    if (result) {
      success('All notifications marked as read');
    } else {
      error('Unable to mark all as read');
    }
  };
  
  const navigateFromNotification = async (item: any) => {
    const query: Record<string, string> = {};
    if (item.type === 'order') {
      if (item.related_id) {
        query.search = item.related_id;
        query.highlight = item.related_id;
      }
      await markAsRead(item.id);
      closeNotifications();
      router.push({ path: '/admin/orders', query });
      return;
    }

    if (item.type === 'stock') {
      if (item.related_id) {
        query.search = item.related_id;
        query.highlight = item.related_id;
      }
      await markAsRead(item.id);
      closeNotifications();
      router.push({ path: '/admin/stock', query });
      return;
    }

    if (item.type === 'expired') {
      query.expiredFilter = 'expired';
      if (item.related_id) {
        query.search = item.related_id;
        query.highlight = item.related_id;
      }
      await markAsRead(item.id);
      closeNotifications();
      router.push({ path: '/admin/products', query });
      return;
    }

    closeNotifications();
    router.push('/admin/admindashboard');
  };

  return {
    notificationsOpen,
    closeNotifications,
    notifications,
    unreadCount,
    loading,
    getNotificationVariant,
    formatTimeAgo,
    handleMarkAsRead,
    handleDelete,
    handleMarkAllAsRead,
    navigateFromNotification
  };
}
