import { useAuth } from './useAuth';

export const useApp = () => {
  const { isLoading, loadingMessage } = usePageLoading();
  const { showLoginModal, closeLogin } = useClientLoginModal();
  const { checkAuth, user } = useClientAuth();
  const { success } = useToast();

  const { init } = useAuth();

  // Initialize auth on app start
  onMounted(() => {
    init();
    checkAuth();
  });

  const updateLoginModal = (value: boolean) => {
    showLoginModal.value = value;
  };

  const onLoginSuccess = async () => {
    success('Login successful!');
    closeLogin();

    // Redirect based on user type (Admin and Staff can access admin dashboard)
    if (user.value?.usertype === 'Admin' || user.value?.usertype === 'Staff') {
      await navigateTo('/admin/admindashboard');
    } else {
      await navigateTo('/client/landing');
    }
  };

  return {
    isLoading,
    loadingMessage,
    showLoginModal,
    updateLoginModal,
    onLoginSuccess,
  };
};
