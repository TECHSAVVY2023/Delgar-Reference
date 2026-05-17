import { useApi } from './useApi';
import { useToast } from './useToast';
import { useClientAuth } from './useClientAuth';
import type { UserData } from '~/types/api';

export const useUserManagement = () => {
  const { apiFetch } = useApi();
  const { success, error } = useToast();
  const { user } = useClientAuth();

  const users = useState<UserData[]>('user-list', () => []);
  const loading = useState<boolean>('user-loading', () => false);

  // Get all users
  const fetchUsers = async () => {
    loading.value = true;
    try {
      const response = await apiFetch<UserData[]>(API_ENDPOINTS.USERS.LIST, {
        headers: {
          'X-User-ID': user.value?.id?.toString() || ''
        }
      });
      users.value = response;
      return { success: true, data: response };
    } catch (err: any) {
      error(err.data?.detail || 'Failed to fetch users');
      return { success: false };
    } finally {
      loading.value = false;
    }
  };

  // Create new user (admin or staff)
  const createUser = async (data: UserData) => {
    try {
      const response = await apiFetch<UserData>(API_ENDPOINTS.USERS.CREATE, {
        method: 'POST',
        body: data,
        headers: {
          'X-User-ID': user.value?.id?.toString() || ''
        }
      });
      success(`User ${data.email} created successfully`);
      await fetchUsers();
      return { success: true, data: response };
    } catch (err: any) {
      error(err.data?.error || err.data?.detail || 'Failed to create user');
      return { success: false, errors: err.data };
    }
  };

  // Update user
  const updateUser = async (id: number, data: Partial<UserData>) => {
    try {
      const response = await apiFetch<UserData>(API_ENDPOINTS.USERS.EDIT(id), {
        method: 'PATCH',
        body: data,
        headers: {
          'X-User-ID': user.value?.id?.toString() || ''
        }
      });
      success('User updated successfully');
      await fetchUsers();
      return { success: true, data: response };
    } catch (err: any) {
      error(err.data?.error || err.data?.detail || 'Failed to update user');
      return { success: false, errors: err.data };
    }
  };

  // Delete user
  const deleteUser = async (id: number, email: string) => {
    try {
      await apiFetch(API_ENDPOINTS.USERS.DELETE(id), {
        method: 'DELETE',
        headers: {
          'X-User-ID': user.value?.id?.toString() || ''
        }
      });
      success(`User ${email} deleted successfully`);
      await fetchUsers();
      return { success: true };
    } catch (err: any) {
      error(err.data?.detail || 'Failed to delete user');
      return { success: false };
    }
  };

  // Check if current user is superadmin (Admin type)
  const isSuperAdmin = computed(() => user.value?.usertype === 'Admin');

  return {
    users,
    loading,
    fetchUsers,
    createUser,
    updateUser,
    deleteUser,
    isSuperAdmin
  };
};
