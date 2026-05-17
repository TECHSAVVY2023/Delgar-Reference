export function useAdminUserTable(props: { currentUserId?: number }) {
  const getUserTypeConfig = (usertype: string) => {
    switch (usertype) {
      case 'Admin':
        return { dot: 'bg-red-400', badge: 'badge-admin', label: 'Admin' };
      case 'Staff':
        return { dot: 'bg-blue-400', badge: 'badge-staff', label: 'Staff' };
      case 'Customer':
        return { dot: 'bg-emerald-400', badge: 'badge-customer', label: 'Customer' };
      default:
        return { dot: 'bg-slate-400', badge: 'badge-default', label: usertype };
    }
  };

  const canDelete = (userId: number) => userId !== props.currentUserId;

  return {
    getUserTypeConfig,
    canDelete
  };
}
