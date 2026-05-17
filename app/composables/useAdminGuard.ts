import { onMounted } from 'vue';
import { useRouter } from '#app';
import { useClientAuth } from '~/composables/useClientAuth';

export const useAdminGuard = () => {
  const router = useRouter();
  const { user, checkAuth } = useClientAuth();

  const verifyAdmin = async () => {
    await checkAuth();

    if (!user.value || (user.value.usertype !== 'Admin' && user.value.usertype !== 'Staff')) {
      await router.replace('/client/landing');
    }
  };

  onMounted(() => {
    verifyAdmin();
  });

  return { verifyAdmin };
};