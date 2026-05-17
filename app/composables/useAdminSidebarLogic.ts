import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useAdminSidebar } from '~/composables/useAdminSidebar';
import { useClientAuth } from '~/composables/useClientAuth';

export function useAdminSidebarLogic() {
  const route = useRoute();
  const { sidebarOpen, toggleSidebar } = useAdminSidebar();
  const { logout, user } = useClientAuth();

  const isSuperAdmin = computed(() => user.value?.usertype === 'Admin');

  const NAVIGATION_CONFIG = {
    main: [
      { path: "/admin/admindashboard", icon: "mdi:chart-box", label: "Dashboard", adminOnly: false },
      { path: "/admin/super-admin", icon: "mdi:account-circle", label: "Super Admin", adminOnly: true },
    ],
    inventory: [
      { path: "/admin/products", icon: "mdi:package-variant", label: "Products" },
      { path: "/admin/orders", icon: "mdi:cart-outline", label: "Orders" },
      { path: "/admin/create", icon: "mdi:plus-circle", label: "Create Product" },
      { path: "/admin/category", icon: "mdi:folder", label: "Category" },
    ],
    stock: [
      { path: "/admin/stock", icon: "mdi:clipboard-list", label: "Manage Stock" },
    ],
    system: [
      { path: "/admin/activity-logs", icon: "mdi:history", label: "Activity Logs", adminOnly: true },
    ]
  };

  const activeLinkClass = (isActive: boolean) =>
    isActive ? "font-medium text-[#8B0101] bg-red-50" : "text-gray-600 hover:bg-gray-50";

  const isActiveRoute = (path: string) => route.path === path;

  const handleLogout = async () => {
    await logout();
  };

  const closeSidebarOnMobile = () => {
    if (window.innerWidth < 768) {
      toggleSidebar();
    }
  };

  return {
    sidebarOpen,
    toggleSidebar,
    isSuperAdmin,
    NAVIGATION_CONFIG,
    activeLinkClass,
    isActiveRoute,
    handleLogout,
    closeSidebarOnMobile
  };
}
