export function useNotificationsSidebar() {
  const notificationsOpen = useState('admin-notifications-open', () => false);

  const openNotifications = () => {
    notificationsOpen.value = true;
  };

  const closeNotifications = () => {
    notificationsOpen.value = false;
  };

  const toggleNotifications = () => {
    notificationsOpen.value = !notificationsOpen.value;
  };

  return {
    notificationsOpen,
    openNotifications,
    closeNotifications,
    toggleNotifications,
  };
}
