

<template>
  <section id="catalog" class="py-20 bg-white">
    <div class="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header section -->
      <div class="mb-10 md:mb-12">
        <div class="flex items-center gap-3 mb-2">
          <div class="w-2 h-10 bg-[#8B0101] rounded-md" />
          <span class="text-[#8B0101] font-semibold text-xl">{{ productsLabel }}</span>
        </div>
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6">
          {{ sectionTitle }}
        </h2>

        <!-- Search bar with loading state -->
        <div class="flex gap-4 max-w-lg">
          <input
            type="text"
            :placeholder="searchPlaceholder"
            :disabled="isLoading"
            class="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B0101] disabled:bg-gray-100 disabled:cursor-not-allowed transition"
            aria-label="Search products"
          />
          <button
            type="button"
            :disabled="isLoading"
            class="px-6 py-3 bg-[#8B0101] text-white rounded-lg hover:bg-[#6B0001] disabled:bg-gray-400 disabled:cursor-not-allowed transition flex items-center justify-center"
            aria-label="Search"
            @click="emit('search')"
          >
            <Icon name="mdi:magnify" class="w-5 h-5" />
          </button>
        </div>
      </div>

      <!-- Products grid or empty state -->
      <div v-if="hasProducts" class="flex flex-wrap justify-center gap-4">
        <ClientProductCard
          v-for="product in products"
          :key="product.uniqueId"
          class="w-full sm:w-[calc(33.333%-0.75rem)] lg:w-[calc(20%-0.8rem)]"
          :product="getProductCardProps(product)"
          :quantity="quantityMap[product.uniqueId] ?? 0"
          :max-quantity="product.stock"
          :price-type="priceTypeMap[product.uniqueId] ?? 'retail'"
          :labels="labels"
          @update:quantity="emit('update:quantity', product.uniqueId, $event)"
          @update:price-type="emit('update:priceType', product.uniqueId, $event)"
          @open-info="() => emit('open-info', product)"
          @add-to-cart="() => emit('add-to-cart', product, quantityMap[product.uniqueId] ?? 1)"
        />
      </div>

      <!-- Loading skeleton state -->
      <div v-else-if="isLoading" class="flex flex-wrap justify-center gap-4">
        <div v-for="i in 5" :key="i" class="w-full sm:w-[calc(33.333%-0.75rem)] lg:w-[calc(20%-0.8rem)] bg-gray-200 rounded-lg h-64 animate-pulse" />
      </div>

      <!-- Empty state -->
      <div v-else class="text-center py-16">
        <Icon name="mdi:package-variant-closed" class="w-16 h-16 mx-auto text-gray-300 mb-4" />
        <p class="text-gray-500 text-lg">No products available at the moment</p>
        <p class="text-gray-400 text-sm mt-2">Check back soon for new items</p>
      </div>

      <!-- Explore more button -->
      <div class="text-center mt-12">
        <NuxtLink
          to="/client/catalog"
          class="inline-block px-8 py-3 bg-[#8B0101] text-white rounded-lg font-semibold hover:bg-[#6B0001] transition shadow-md hover:shadow-lg"
          :aria-disabled="!hasProducts"
        >
          {{ exploreMoreLabel }}
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Product {
  id: number | string;
  uniqueId: number;
  category: string;
  categoryClass: string;
  subcategory: string;
  name: string;
  price: number | string;
  retailPrice: number;
  wholesalePrice: number;
  stock: number;
  image: string;
}

const props = defineProps<{
  productsLabel: string;
  sectionTitle: string;
  searchPlaceholder: string;
  exploreMoreLabel: string;
  products: Product[];
  quantityMap: Record<number, number>;
  priceTypeMap: Record<number, "retail" | "wholesale">;
  labels: {
    brandLabel: string;
    retailLabel: string;
    wholesaleLabel: string;
    addLabel: string;
    inStockLabel: string;
  };
  isLoading?: boolean;
}>();

const emit = defineEmits<{
  "update:quantity": [uniqueId: number, value: number];
  "update:priceType": [uniqueId: number, value: "retail" | "wholesale"];
  "open-info": [product: Product];
  "add-to-cart": [product: Product, quantity: number];
  search: [];
}>();

/**
 * Map product data to card props format.
 * Extracts transformation logic from template for better maintainability.
 */
const getProductCardProps = (product: Product) => ({
  name: product.name,
  category: product.category,
  subcategory: product.subcategory,
  price: product.price,
  retailPrice: product.retailPrice,
  wholesalePrice: product.wholesalePrice,
  image: product.image,
  badge: product.category,
  categoryClass: product.categoryClass,
  inStock: product.stock > 0,
  stock: product.stock,
});

/**
 * Check if products list is empty.
 */
const hasProducts = computed(() => Array.isArray(props.products) && props.products.length > 0);
</script>