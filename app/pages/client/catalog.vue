<template>
  <div class="min-h-screen bg-white pt-16">
    <ClientHeader />

    <ClientProductInfoModal
      :model-value="productInfoModalOpen"
      :product="productInfoModalProduct"
      :quantity="productInfoModalProduct && productInfoModalProduct.id != null ? getQuantity(productInfoModalProduct.id) : 1"
      :max-quantity="modalMaxQuantity"
      :price-type="productInfoModalProduct && productInfoModalProduct.id != null ? getPriceType(productInfoModalProduct.id) : 'retail'"
      :labels="labels"
      @update:model-value="productInfoModalOpen = $event"
      @update:quantity="productInfoModalProduct && productInfoModalProduct.id != null ? setQuantity(productInfoModalProduct.id, $event) : null"
      @update:price-type="productInfoModalProduct && productInfoModalProduct.id != null ? setPriceType(productInfoModalProduct.id, $event) : null"
      @add-to-cart="onProductInfoAddToCart"
    />

    <ClientNewsletterBanner
      :title="data.newsletter.title"
      :placeholder="data.newsletter.placeholder"
      :button-label="data.newsletter.buttonLabel"
      @subscribe="underConstruction"
    />

    <div class="max-w-384 w-full mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 pb-12 sm:pb-20">
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <ClientCatalogFilters
          :mobile-open="mobileFiltersOpen"
          :categories="categories"
          :filters="filters"
          :new-products="newProducts"
          :image-section="imageSection"
          :selected-category="selectedCategory"
          :price-range="priceRange"
          :price-range-low="priceRangeLow"
          :price-range-high="priceRangeHigh"
          @update:selected-category="selectedCategory = $event"
          @update:price-range="onPriceRangeUpdate"
          @close="mobileFiltersOpen = false"
          @apply="underConstruction"
        />

        <div class="lg:col-span-3 space-y-8">
          <ClientCatalogSearchSort
            :all-categories-option="searchSort.allCategoriesOption"
            :search-placeholder="searchSort.searchPlaceholder"
            :filters-label="searchSort.filtersLabel"
            :compare-label="searchSort.compareLabel"
            :search-query="searchQuery"
            :categories="categories"
            :selected-category="selectedCategory"
            @update:search-query="searchQuery = $event"
            @update:selected-category="selectedCategory = $event"
            @open-filters="mobileFiltersOpen = true"
            @compare="underConstruction"
            @search="underConstruction"
          />

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            <ClientProductCard
              v-for="product in paginatedProducts"
              :key="product.id"
              :product="{
                name: product.name,
                category: product.category,
                price: product.price,
                retailPrice: product.retailPrice,
                wholesalePrice: product.wholesalePrice,
                image: product.image,
                badge: product.badge,
                categoryClass: getCategoryClass(product.category),
                inStock: product.inStock,
                stock: product.stock,
              }"
              :quantity="getQuantity(product.id)"
              :max-quantity="Number(product.stock) || 999"
              :price-type="getPriceType(product.id)"
              :labels="{
                ...labels,
                addLabel: data.addLabel,
              }"
              @update:quantity="setQuantity(product.id, $event)"
              @update:price-type="setPriceType(product.id, $event)"
              @open-info="openProductInfo(product)"
              @add-to-cart="handleAddToCart(product, getQuantity(product.id))"
            />
          </div>

          <ClientPagination
            :current-page="currentPage"
            :total-pages="totalPages"
            @update:current-page="currentPage = $event"
          />
        </div>
      </div>
    </div>

    <ClientFooter />
   
  </div>
</template>

<script setup lang="ts">
import { useCatalogPage } from "~/composables/useCatalogPage";

const {
  // Data & Config
  data,
  categories,
  filters,
  searchSort,
  newProducts,
  newlyStocked,
  imageSection,
  labels,

  // UI State
  selectedCategory,
  priceRange,
  priceRangeLow,
  priceRangeHigh,
  searchQuery,
  currentPage,
  mobileFiltersOpen,

  // Products & Filtering
  filteredProducts,
  paginatedProducts,
  totalPages,

  // Cart & Modal
  productQuantities,
  newlyStockedQuantities,
  productPriceType,
  newlyStockedPriceType,
  productInfoModalOpen,
  productInfoModalProduct,
  modalMaxQuantity,
  NEWLY_STOCKED_MAX_QTY,

  // Actions
  getCategoryClass,
  underConstruction,
  openProductInfo,
  onProductInfoAddToCart,
  handleAddToCart,
  getQuantity,
  setQuantity,
  getQuantityNewly,
  setQuantityNewly,
  getPriceType,
  setPriceType,
  getPriceTypeNewly,
  setPriceTypeNewly,
  onPriceRangeUpdate,
  addItem,
} = useCatalogPage();
</script>