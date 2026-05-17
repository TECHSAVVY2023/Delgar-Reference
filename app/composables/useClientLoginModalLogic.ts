import { watch, onBeforeUnmount } from "vue";
import { useClientRegisterModal } from "~/composables/useClientRegisterModal";
import { useAuth } from "~/composables/useAuth";

export function useClientLoginModalLogic(props: { modelValue: boolean }, emit: any) {
  const { openRegister } = useClientRegisterModal();
  const { loginWithGoogle, loginWithMicrosoft } = useAuth();

  const close = () => emit("update:modelValue", false);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape" && props.modelValue) close();
  };

  watch(
    () => props.modelValue,
    (open) => {
      if (!import.meta.client) return;
      document.documentElement.style.overflow = open ? "hidden" : "";
      window.removeEventListener("keydown", onKeyDown);
      if (open) window.addEventListener("keydown", onKeyDown);
    }
  );

  onBeforeUnmount(() => {
    if (!import.meta.client) return;
    document.documentElement.style.overflow = "";
    window.removeEventListener("keydown", onKeyDown);
  });

  return {
    openRegister,
    loginWithGoogle,
    loginWithMicrosoft,
    close
  };
}

