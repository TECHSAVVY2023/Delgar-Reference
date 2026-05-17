import { ref } from 'vue';
import { useClientLoginModal } from '~/composables/useClientLoginModal';
import { useClientAuth } from '~/composables/useClientAuth';
import { useToast } from '~/composables/useToast';
import { useAuth } from '~/composables/useAuth';

const decodeBase64Url = (value: string) => {
  let base64 = value.replace(/-/g, '+').replace(/_/g, '/');
  const pad = 4 - (base64.length % 4);
  if (pad > 0 && pad < 4) base64 += '='.repeat(pad);
  return atob(base64);
};

export const parseJwtPayload = (jwt: string) => {
  const parts = jwt.split('.');
  if (parts.length !== 3) return null;

  const payloadPart = parts[1] ?? '';
  try {
    const rawPayload = decodeBase64Url(payloadPart);
    const jsonPayload = decodeURIComponent(
      rawPayload
        .split('')
        .map((c) => `%${('00' + c.charCodeAt(0).toString(16)).slice(-2)}`)
        .join(''),
    );
    const payload = JSON.parse(jsonPayload);
    return payload;
  } catch (err) {
    console.error('Failed to parse JWT payload:', err);
    return null;
  }
};

/**
 * Manages authentication and login modal state for landing page
 */
export function useLandingAuth() {
  const { showLoginModal, closeLogin } = useClientLoginModal();
  const { user, checkAuth } = useClientAuth();
  const { success, error: toastError } = useToast();
  const { init, setAuth } = useAuth();
  const isLoading = ref(true);

  function updateLoginModal(value: boolean) {
    showLoginModal.value = value;
  }

  async function onLoginSuccess() {
    success('Login successful!');
    closeLogin();
    // Redirect to admin dashboard for both Admin and Staff users
    if (user.value?.usertype === 'Admin' || user.value?.usertype === 'Staff') {
      await navigateTo('/admin/admindashboard');
    }
  }

  async function handleAuthRedirect() {
    if (!process.client) return;
    const urlParams = new URLSearchParams(window.location.search);
    const urlToken = urlParams.get('token');
    const urlError = urlParams.get('error');

    if (urlError) {
      toastError(decodeURIComponent(urlError.replace(/\+/g, ' ')));
      window.history.replaceState({}, '', '/client/landing');
      isLoading.value = false;
      return;
    }

    if (urlToken) {
      setAuth(urlToken);
      success('Login successful!');
      // Check if user is admin and redirect accordingly
      const userData = parseJwtPayload(urlToken);
      if (userData?.usertype === 'Admin' || userData?.usertype === 'Staff') {
        window.history.replaceState({}, '', '/admin/admindashboard');
        await navigateTo('/admin/admindashboard');
        return; // Don't set isLoading false since we're navigating away
      } else {
        window.history.replaceState({}, '', '/client/landing');
      }
    } else {
      init();
      await checkAuth();
    }
    isLoading.value = false;
  }

  return {
    showLoginModal,
    updateLoginModal,
    onLoginSuccess,
    handleAuthRedirect,
    isLoading,
  };
}
