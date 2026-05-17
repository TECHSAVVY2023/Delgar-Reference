import { ref, computed } from "vue";
import { useRoute } from "#app";
import { useLandingData } from "~/composables/useLandingData";
import { useClientLoginModal } from "~/composables/useClientLoginModal";
import { useClientAuth } from "~/composables/useClientAuth";
import { useCart } from "~/composables/useCart";

export function useClientHeader() {
  const BRAND_COLOR = "#8B0101";
  const BRAND_DARK = "#6B0001";

  const route = useRoute();
  const { site, nav, browseCategories } = useLandingData();
  const { openLogin } = useClientLoginModal();
  const { isAuthenticated, user, logout } = useClientAuth();
  const { totalCount } = useCart();

  const mobileMenuOpen = ref(false);
  const isLandingPage = computed(() => route.path === "/client/landing" || route.path === "/");

  const isAdmin = computed(() => {
    if (typeof window === 'undefined') return false;
    try {
      const token = localStorage.getItem('auth_token');
      if (!token) return false;
      const parts = token.split('.');
      if (parts.length !== 3) return false;
      let base64 = (parts[1] ?? '').replace(/-/g, '+').replace(/_/g, '/');
      const pad = 4 - (base64.length % 4);
      if (pad > 0 && pad < 4) base64 += '='.repeat(pad);
      const payload = JSON.parse(atob(base64));
      return payload?.usertype === 'Admin' || payload?.usertype === 'Staff';
    } catch {
      return false;
    }
  });

  const primaryButtonClass = computed(() => 
    `px-5 py-2 bg-[${BRAND_COLOR}] text-white rounded-lg font-semibold hover:bg-[${BRAND_DARK}] transition`
  );

  const secondaryButtonClass = computed(() =>
    `px-5 py-2 bg-white text-[${BRAND_COLOR}] border border-[${BRAND_COLOR}] rounded-lg font-semibold hover:bg-[${BRAND_COLOR}] hover:text-white transition`
  );

  const mobileButtonClass = (isPrimary: boolean) =>
    isPrimary
      ? `w-full px-6 py-2 bg-[${BRAND_COLOR}] text-white rounded-lg font-semibold hover:bg-[${BRAND_DARK}] transition`
      : `w-full px-6 py-2 bg-white text-[${BRAND_COLOR}] border border-[${BRAND_COLOR}] rounded-lg font-semibold hover:bg-[${BRAND_COLOR}] hover:text-white transition`;

  const toggleMobileMenu = () => {
    mobileMenuOpen.value = !mobileMenuOpen.value;
  };

  function scrollToSection(href: string) {
    if (typeof href !== "string" || !href.startsWith("#")) return;
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    mobileMenuOpen.value = false;
  }

  function linkTo(link: { href: string }) {
    if (!link.href.startsWith("#")) return link.href;
    return isLandingPage.value ? link.href : `/client/landing${link.href}`;
  }

  function onNavLinkClick(link: { href: string }, e: MouseEvent) {
    if (link.href.startsWith("#") && isLandingPage.value) {
      e.preventDefault();
      scrollToSection(link.href);
    }
  }

  const handleLogout = async () => {
    await logout();
    mobileMenuOpen.value = false;
  };

  const displayName = computed(() => {
    if (user.value?.name) return user.value.name;
    if (user.value?.email) return user.value.email.split('@')[0];
    return 'User';
  });


  return {
    site,
    nav,
    browseCategories,
    openLogin,
    isAuthenticated,
    totalCount,
    mobileMenuOpen,
    primaryButtonClass,
    secondaryButtonClass,
    mobileButtonClass,
    toggleMobileMenu,
    linkTo,
    onNavLinkClick,
    handleLogout,
    displayName,
    isAdmin
  };
}
