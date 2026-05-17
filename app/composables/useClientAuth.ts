import { useToast } from './useToast';
import { useApi } from './useApi';
import { useClientLoginModal } from './useClientLoginModal';

interface RegisterData {
  email: string;
  password: string;
  confirm_password: string;
  username: string;
  age: number | null;
  fname: string;
  mname: string;
  lname: string;
}

interface LoginData {
  email: string;
  password: string;
}

interface AuthCheckResponse {
  authenticated: boolean;
  user?: Record<string, any> | null;
}

interface AuthActionSuccessResponse {
  success: true;
  user: Record<string, any>;
}

interface AuthActionErrorResponse {
  success: false;
  errors?: Record<string, any>;
  error?: string;
}

type AuthActionResponse = AuthActionSuccessResponse | AuthActionErrorResponse;

export const useClientAuth = () => {
  const { apiFetch } = useApi();
  const { success, error } = useToast();
  const { closeLogin } = useClientLoginModal();

  const user = useState<any>('client-user', () => null);
  const isAuthenticated = useState<boolean>('client-auth', () => false);

  const clearAuthState = () => {
    user.value = null;
    isAuthenticated.value = false;
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem('client-user');
        localStorage.removeItem('client-auth');
        localStorage.removeItem('auth_user');
        localStorage.removeItem('auth_token');
      } catch (err) {
        // ignore storage errors
      }
    }
  };

  const hydrateAuthFromLocalStorage = () => {
    if (typeof window === 'undefined') return false;
    try {
      const storedUser = localStorage.getItem('auth_user');
      if (!storedUser) return false;
      const parsed = JSON.parse(storedUser);
      user.value = parsed;
      isAuthenticated.value = true;
      return true;
    } catch (err) {
      return false;
    }
  };

  // Check auth status on init
  const checkAuth = async () => {
    try {
      const response = await apiFetch<AuthCheckResponse>('/auth/check/');
      if (response.authenticated) {
        user.value = response.user ?? null;
        isAuthenticated.value = true;
      } else if (!hydrateAuthFromLocalStorage()) {
        clearAuthState();
      }
    } catch (err) {
      console.error('Auth check failed:', err);
      if (!hydrateAuthFromLocalStorage()) {
        clearAuthState();
      }
    }
  };

  const register = async (data: RegisterData) => {
    try {
      const response = await apiFetch<AuthActionResponse>('/auth/register/', {
        method: 'POST',
        body: data,
      });

      if (response.success) {
        user.value = response.user;
        isAuthenticated.value = true;
        success('Registration successful!');
        closeLogin();
        return { success: true };
      }
      return { success: false, errors: response.errors };
    } catch (err: any) {
      error(err.data?.error || 'Registration failed');
      return { success: false };
    }
  };

  const login = async (data: LoginData) => {
    try {
      const response = await apiFetch<AuthActionResponse>('/auth/login/', {
        method: 'POST',
        body: {
          email: data.email,
          password: data.password,
        },
      });

      if (response.success) {
        user.value = response.user;
        isAuthenticated.value = true;
        success('Login successful!');
        closeLogin();
        return { success: true, user: response.user };
      }
      return { success: false, error: response.error };
    } catch (err: any) {
      error(err.data?.error || 'Login failed');
      return { success: false };
    }
  };

  const logout = async () => {
    try {
      await apiFetch('/auth/logout/', { method: 'POST' });
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      clearAuthState();
      closeLogin();
      success('Logged out successfully');
      navigateTo('/');
    }
  };

  return {
    user,
    isAuthenticated,
    register,
    login,
    logout,
    checkAuth
  };
};