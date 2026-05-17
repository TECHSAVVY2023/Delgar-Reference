<script setup lang="ts">
interface Product {
  id: string;
  name: string;
  img?: string;
  instock?: string;
  quantity?: number;
}

interface Props {
  title: string;
  icon: string;
  link: string;
  products: Product[];
  showQuantity?: boolean;
  quantityLabel?: string;
}

const props = withDefaults(defineProps<Props>(), {
  showQuantity: false,
  quantityLabel: 'Quantity'
});
</script>

<template>
  <div class="bg-white rounded-xl p-4 sm:p-5 lg:p-6 shadow-sm border border-gray-200">
    <div class="flex items-center justify-between mb-4 sm:mb-5 lg:mb-6">
      <h3 class="text-sm sm:text-base font-semibold text-gray-900 flex items-center gap-1.5 sm:gap-2">
        <Icon :name="icon" class="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
        <span class="truncate">{{ title }}</span>
      </h3>
      <NuxtLink
        :to="link"
        class="text-xs sm:text-sm text-[#8B0101] hover:underline font-medium shrink-0 ml-2"
      >
        View All
      </NuxtLink>
    </div>
    <div class="space-y-3 sm:space-y-4">
      <NuxtLink
        v-for="product in products"
        :key="product.id"
        :to="link"
        class="flex items-center gap-2 sm:gap-3 rounded-lg p-1.5 sm:p-2 -m-1.5 sm:-m-2 hover:bg-gray-50 transition"
      >
        <span v-if="product.img" class="text-2xl sm:text-3xl shrink-0">{{ product.img }}</span>
        <div class="flex-1 min-w-0">
          <p class="text-xs sm:text-sm font-medium text-gray-900 truncate">{{ product.name }}</p>
          <p class="text-xs text-gray-500">ID: {{ product.id }}</p>
        </div>
        <div v-if="showQuantity && (product.instock || product.quantity)" class="text-right shrink-0">
          <p class="text-xs sm:text-sm font-semibold text-orange-600">
            {{ product.instock || product.quantity }}
          </p>
          <p class="text-xs text-gray-500">{{ quantityLabel }}</p>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>