import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from '~/composables/useAuth';
import { useAdminSidebar } from '~/composables/useAdminSidebar';
import { useNotificationsSidebar } from '~/composables/useNotificationsSidebar';
import { useNotifications } from '~/composables/useNotifications';

export function useAdminHeader() {
  const { toggleSidebar } = useAdminSidebar();
  const { toggleNotifications } = useNotificationsSidebar();
  const { unreadCount } = useNotifications();
  const { user } = useAuth();
  const router = useRouter();

  const FALLBACK_AVATAR = '/logo/delgar-logo.png';
  const searchQuery = ref('');
  const searchFocused = ref(false);

  const ADMIN_NAV_ITEMS = [
    {
      path: '/admin/admindashboard',
      label: 'Dashboard',
      icon: 'mdi:chart-box',
      adminOnly: false,
      aliases: ['analytics', 'sales', 'reports', 'overview', 'components', 'trends'],
    },
    { path: '/admin/super-admin', label: 'Super Admin', icon: 'mdi:account-circle', adminOnly: true, aliases: ['admin user', 'user management'] },
    { path: '/admin/products', label: 'Products', icon: 'mdi:package-variant', adminOnly: false, aliases: ['inventory', 'items', 'product list'] },
    { path: '/admin/create', label: 'Create Product', icon: 'mdi:plus-circle', adminOnly: false, aliases: ['add product', 'new item'] },
    { path: '/admin/category', label: 'Category', icon: 'mdi:folder', adminOnly: false, aliases: ['categories', 'product category'] },
    { path: '/admin/stock', label: 'Manage Stock', icon: 'mdi:clipboard-list', adminOnly: false, aliases: ['stock', 'inventory control', 'stock level'] },
    { path: '/admin/activity-logs', label: 'Activity Logs', icon: 'mdi:history', adminOnly: true, aliases: ['logs', 'audit', 'history'] },
  ];

  const isSuperAdmin = computed(() => user.value?.usertype === 'Admin');
  const profileImage = computed(() => {
    return (user.value?.image && user.value.image.length > 0) ? user.value.image : FALLBACK_AVATAR;
  });
  const filteredSearchResults = computed(() => {
    const query = searchQuery.value.trim().toLowerCase();
    if (!query) return [];
    return ADMIN_NAV_ITEMS.filter((item) => {
      if (item.adminOnly && !isSuperAdmin.value) return false;
      const labelMatch = item.label.toLowerCase().includes(query);
      const pathMatch = item.path.toLowerCase().includes(query);
      const aliasMatch = item.aliases?.some((alias) => alias.toLowerCase().includes(query));
      return labelMatch || pathMatch || aliasMatch;
    });
  });

  const handleProfileImageError = (event: Event) => {
    const img = event.target as HTMLImageElement;
    img.src = FALLBACK_AVATAR;
  };

  const selectSearchResult = (item: { path: string }) => {
    searchQuery.value = '';
    searchFocused.value = false;
    router.push(item.path);
  };

  const closeSearchDropdown = () => {
    setTimeout(() => {
      searchFocused.value = false;
    }, 120);
  };

  const HEADER_CONSTANTS = {
    SEARCH_PLACEHOLDER: "Search admin...",
    SEARCH_SHORTCUT: "⌘ K",
    SEARCH_WIDTH: "w-20 sm:w-36 lg:w-52",
    BUTTONS: {
      NOTIFICATIONS: "Notifications",
      PROFILE: "Profile",
    },
  } as const;

  return {
    toggleSidebar,
    toggleNotifications,
    unreadCount,
    searchQuery,
    searchFocused,
    profileImage,
    filteredSearchResults,
    handleProfileImageError,
    selectSearchResult,
    closeSearchDropdown,
    HEADER_CONSTANTS
  };
}
