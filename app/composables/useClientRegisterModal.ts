export const useClientRegisterModal = () => {
  const showRegisterModal = useState<boolean>("clientShowRegisterModal", () => false);

  const openRegister = () => {
    showRegisterModal.value = true;
  };

  const closeRegister = () => {
    showRegisterModal.value = false;
  };

  return {
    showRegisterModal,
    openRegister,
    closeRegister,
  };
};
