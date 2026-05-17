import { onMounted } from 'vue';
import { usePageLoading } from '~/composables/usePageLoading';
import { useLandingData } from '~/composables/useLandingData';
import { useToast } from '~/composables/useToast';
import { useCart } from '~/composables/useCart';
import { useLandingProducts } from '~/composables/useLandingProducts';
import { useLandingCategories } from '~/composables/useLandingCategories';
import { useLandingAuth } from '~/composables/useLandingAuth';

/**
 * Main landing page orchestrator
 * Combines static data, products, categories, and auth into unified interface
 */
export function useLandingPage() {
  const { stopLoading } = usePageLoading();
  const { hero, trust, about, contact } = useLandingData();
  const { info: toastInfo } = useToast();
  const { totalCount } = useCart();

  const {
    catalog,
    productQuantities,
    productPriceType,
    productInfoModalOpen,
    productInfoModalProduct,
    getQuantity,
    setQuantity,
    getPriceType,
    setPriceType,
    handleAddToCart,
    openProductInfo,
    onProductInfoAddToCart,
    fetchAndSetProducts,
    initializeQuantities,
  } = useLandingProducts();

  const { browseCategories } = useLandingCategories();

  const { showLoginModal, updateLoginModal, onLoginSuccess, handleAuthRedirect, isLoading } = useLandingAuth();

  function underConstruction() {
    toastInfo('Under construction');
  }

  onMounted(async () => {
    await handleAuthRedirect();
    await fetchAndSetProducts();
    initializeQuantities();
    setTimeout(stopLoading, 300);
  });

  return {
    // Static data
    hero,
    trust,
    about,
    contact,

    // Categories
    browseCategories,

    // Products
    catalog,
    productQuantities,
    productPriceType,
    productInfoModalOpen,
    productInfoModalProduct,
    getQuantity,
    setQuantity,
    getPriceType,
    setPriceType,
    handleAddToCart,
    openProductInfo,
    onProductInfoAddToCart,

    // Auth
    showLoginModal,
    updateLoginModal,
    onLoginSuccess,
    isLoading,

    // Cart
    totalCount,

    // UI
    underConstruction,
  };
}
