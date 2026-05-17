import { ref, computed, watch, onMounted, nextTick } from 'vue';
import { useUserManagement } from '~/composables/useUserManagement';
import { useClientAuth } from '~/composables/useClientAuth';
import { useAdminGuard } from '~/composables/useAdminGuard';
import { navigateTo } from '#app';

export function useAdminSuperAdminPage() {
  useAdminGuard();

  const { users, loading, fetchUsers, createUser, updateUser, deleteUser, isSuperAdmin } = useUserManagement();
  const { user } = useClientAuth();

  const showUserModal = ref(false);
  const isEditingUser = ref(false);
  const editingUser = ref<any>(null);
  const showDeleteModal = ref(false);
  const userToDelete = ref<any>(null);

  const selectedUserType = ref<string>('');
  const currentPage = ref(1);
  const itemsPerPage = ref(8);

  const filteredUsers = computed(() => {
    if (!selectedUserType.value) return users.value;
    return users.value.filter((u: any) => u.usertype === selectedUserType.value);
  });

  const totalPages = computed(() => Math.ceil(filteredUsers.value.length / itemsPerPage.value));

  const paginatedUsers = computed(() => {
    const start = (currentPage.value - 1) * itemsPerPage.value;
    return filteredUsers.value.slice(start, start + itemsPerPage.value);
  });

  watch(selectedUserType, () => { currentPage.value = 1; });

  onMounted(async () => {
    await nextTick();
    if (!isSuperAdmin.value) { await navigateTo('/admin/admindashboard'); return; }
    await fetchUsers();
  });

  const handleEditUser = (userData: any) => {
    if (userData.id === user.value?.id) return;
    isEditingUser.value = true;
    editingUser.value = userData;
    showUserModal.value = true;
  };

  const handleSubmitUser = async (formData: any) => {
    if (isEditingUser.value && editingUser.value) {
      const result = await updateUser(editingUser.value.id, formData);
      if (result.success) showUserModal.value = false;
    } else {
      const result = await createUser(formData);
      if (result.success) showUserModal.value = false;
    }
  };

  const handleDeleteUser = (userData: any) => {
    if (userData.id === user.value?.id) return;
    userToDelete.value = userData;
    showDeleteModal.value = true;
  };

  const handleConfirmDelete = async () => {
    if (userToDelete.value) {
      const result = await deleteUser(userToDelete.value.id, userToDelete.value.email);
      if (result.success) { showDeleteModal.value = false; userToDelete.value = null; }
    }
  };

  watch(isSuperAdmin, (newVal) => { if (!newVal) navigateTo('/admin/admindashboard'); });

  const filterOptions = [
    { value: '', label: 'All Users' },
    { value: 'Admin', label: 'Admin' },
    { value: 'Staff', label: 'Staff' },
    { value: 'Customer', label: 'Customer' },
  ];

  return {
    users,
    loading,
    isSuperAdmin,
    user,
    showUserModal,
    isEditingUser,
    editingUser,
    showDeleteModal,
    userToDelete,
    selectedUserType,
    currentPage,
    itemsPerPage,
    filteredUsers,
    totalPages,
    paginatedUsers,
    filterOptions,
    handleEditUser,
    handleSubmitUser,
    handleDeleteUser,
    handleConfirmDelete
  };
}
