import { ref } from 'vue';

const showLoginModal = ref(false);

export function useClientLoginModal() {
  const openLogin = () => { showLoginModal.value = true; };
  const closeLogin = () => { showLoginModal.value = false; };
  
  return { showLoginModal, openLogin, closeLogin };
}
