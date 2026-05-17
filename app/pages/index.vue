<script setup lang="ts">
import { onMounted } from 'vue';
import { useClientAuth } from '~/composables/useClientAuth';
import { useAuth } from '~/composables/useAuth';
import { useApp } from '~/composables/useApp';
import { useLandingPage } from '~/composables/useLandingPage';

const { isAuthenticated, checkAuth } = useClientAuth();
const { user } = useAuth();
const { updateLoginModal } = useApp();
const {
  hero,
  trust,
  browseCategories,
  catalog,
  about,
  contact,
  productQuantities,
  productPriceType,
  productInfoModalOpen,
  productInfoModalProduct,
  setQuantity,
  setPriceType,
  openProductInfo,
  handleAddToCart,
  onProductInfoAddToCart,
  underConstruction,
} = useLandingPage();

// Common labels for product modals and cards
const LABEL_CONSTANTS = {
  brandLabel: 'By Delgar',
  retailLabel: 'RETAIL',
  wholesaleLabel: 'WHOLESALE',
  inStockLabel: '1 in stock',
};

// Check auth on mount and redirect if logged in
onMounted(async () => {
  await checkAuth();
  if (isAuthenticated.value) {
    return navigateTo('/client/landing');
  }
});

// Function to open login modal
const openLoginModal = () => {
  updateLoginModal(true);
};
</script>

<template>
  <div class="min-h-screen bg-white pt-16">
    <ClientHeader />

    <ClientProductInfoModal
      :model-value="productInfoModalOpen"
      :product="productInfoModalProduct"
      :quantity="productInfoModalProduct && productInfoModalProduct.id != null ? (productQuantities[productInfoModalProduct.id] || 1) : 1"
      :max-quantity="productInfoModalProduct ? (Number(productInfoModalProduct.stock) || 999) : 999"
      :price-type="productInfoModalProduct && productInfoModalProduct.id != null ? (productPriceType[productInfoModalProduct.id] || 'retail') : 'retail'"
      :labels="{ ...LABEL_CONSTANTS, addLabel: 'Add' }"
      @update:model-value="productInfoModalOpen = $event"
      @update:quantity="productInfoModalProduct && productInfoModalProduct.id != null ? setQuantity(productInfoModalProduct.id, $event) : null"
      @update:price-type="productInfoModalProduct && productInfoModalProduct.id != null ? setPriceType(productInfoModalProduct.id, $event) : null"
      @add-to-cart="onProductInfoAddToCart"
    />

    <ClientLandingHero
      :title-parts="hero.titleParts"
      :intro="hero.intro"
      :cta-label="hero.ctaLabel"
    />

    

    <ClientTrustSection
      :title="trust.title"
      :title-highlight="trust.titleHighlight"
      :subtitle="trust.subtitle"
      :reasons="trust.reasons"
    />

    <ClientBrowseCategories
      v-if="browseCategories.items.length > 0"
      :label="browseCategories.label"
      :section-title="browseCategories.sectionTitle"
      :items="browseCategories.items"
    />

    <ClientLandingProducts
      :products-label="catalog.productsLabel"
      :section-title="catalog.sectionTitle"
      :search-placeholder="catalog.searchPlaceholder"
      :explore-more-label="catalog.exploreMoreLabel"
      :products="catalog.products"
      :quantity-map="productQuantities"
      :price-type-map="productPriceType"
      :labels="{ ...LABEL_CONSTANTS, addLabel: 'Add' }"
      @update:quantity="(id, value) => setQuantity(id, value)"
      @update:price-type="(id, type) => setPriceType(id, type)"
      @add-to-cart="handleAddToCart"
      @search="underConstruction"
      @open-info="openProductInfo"
    />

    <ClientAboutSection
      :title="about.title"
      :paragraphs="about.paragraphs"
      :social-links="about.socialLinks"
      :cta-label="about.ctaLabel"
      cta-href="/client/about-us"
    />

    <ClientContactSection
      :left-title="contact.leftTitle"
      :left-subtitle="contact.leftSubtitle"
      :map-query="contact.mapQuery"
      :right-title="contact.rightTitle"
      :right-subtitle="contact.rightSubtitle"
      :form-placeholders="contact.formPlaceholders"
      :subject-label="contact.subjectLabel"
      :subjects="contact.subjects"
      :send-button-label="contact.sendButtonLabel"
      @send="underConstruction"
    />

    <ClientFooter />
   
  </div>
</template>