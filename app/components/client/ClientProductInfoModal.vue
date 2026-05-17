<script setup lang="ts">
import { getCategoryClass } from "~/composables/useCategoryStyle";
import { useClientProductInfoModal } from "~/composables/useClientProductInfoModal";
import type { ProductInfo } from "~/types/client";

const props = withDefaults(
  defineProps<{
    modelValue: boolean;
    product: ProductInfo | null;
    quantity?: number;
    maxQuantity?: number;
    priceType?: "retail" | "wholesale";
    labels?: {
      brandLabel: string;
      retailLabel: string;
      wholesaleLabel: string;
      inStockLabel: string;
      addLabel?: string;
    };
  }>(),
  {
    quantity: 1,
    maxQuantity: 999,
    priceType: "retail",
    labels: () => ({
      brandLabel: "By Delgar",
      retailLabel: "RETAIL",
      wholesaleLabel: "WHOLESALE",
      inStockLabel: "1 in stock",
      addLabel: "Add to Cart",
    }),
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
  "update:quantity": [value: number];
  "update:priceType": [value: "retail" | "wholesale"];
  "add-to-cart": [value: number];
}>();

const {
  galleryImages,
  selectedImage,
  formatPrice,
  displayRetailPrice,
  displayWholesalePrice,
  unitPrice,
  totalPrice,
  stockText,
  isOutOfStock,
  sku,
  close
} = useClientProductInfoModal(props, emit);
</script>

<template>
  <Teleport to="body">
    <Transition
      appear
      enter-active-class="transition-opacity duration-300 ease-out"
      leave-active-class="transition-opacity duration-300 ease-out"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div
        v-if="modelValue && product"
        class="fixed inset-0 z-100 flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-hidden"
        style="background: rgba(0,0,0,0.6); backdrop-filter: blur(6px);"
        @click.self="close"
      >
        <Transition
          appear
          enter-active-class="transition-[transform,opacity] duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] sm:duration-350"
          leave-active-class="transition-[transform,opacity] duration-250 ease-[cubic-bezier(0.4,0,1,1)] sm:duration-250"
          enter-from-class="max-sm:translate-y-full max-sm:opacity-100 sm:opacity-0 sm:translate-y-5 sm:scale-[0.975]"
          leave-to-class="max-sm:translate-y-full max-sm:opacity-100 sm:opacity-0 sm:translate-y-3 sm:scale-[0.98]"
        >
          <div
            class="modal-panel relative w-full max-w-[95vw] sm:max-w-5xl max-h-[92vh] sm:max-h-[88vh] flex flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl bg-white"
            role="dialog"
            aria-modal="true"
            aria-label="Product information"
          >

            <!-- ── Close button ─────────────────────────────────── -->
            <button
              type="button"
              class="absolute right-4 top-4 z-20 flex items-center justify-center w-9 h-9 rounded-full bg-white/90 shadow-md text-gray-500 hover:text-[#8B0101] hover:bg-white transition-all duration-200 border border-gray-100"
              aria-label="Close"
              @click="close"
            >
              <Icon name="mdi:close" class="h-4 w-4" />
            </button>

            <!-- ── Scrollable body ───────────────────────────────── -->
            <div class="flex-1 min-h-0 overflow-y-auto overscroll-contain">
              <div class="grid grid-cols-1 md:grid-cols-2 min-h-full">

                <!-- ── Left: Image panel ─────────────────────────── -->
                <div class="relative bg-gray-50 flex flex-col gap-3 p-5 sm:p-7 md:sticky md:top-0 md:self-start">

                  <!-- Category pill -->
                  <span
                    :class="[
                      'self-start px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase shadow-sm',
                      getCategoryClass(product.category),
                    ]"
                  >
                    {{ product.badge ?? product.category }}
                  </span>

                  <!-- Main image -->
                  <div class="relative aspect-square rounded-2xl overflow-hidden border border-gray-200 shadow-sm bg-white">
                    <img
                      :src="galleryImages[selectedImage]"
                      :alt="product.name"
                      class="w-full h-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-[1.04]"
                    />
                    <!-- Stock ribbon -->
                    <div
                      v-if="!isOutOfStock"
                      class="absolute bottom-3 left-3 flex items-center gap-1.5 bg-white/90 border border-gray-100 rounded-full px-3 py-1 shadow-sm"
                    >
                      <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span class="text-[11px] font-semibold text-gray-700">{{ stockText }}</span>
                    </div>
                    <div
                      v-else
                      class="absolute bottom-3 left-3 flex items-center gap-1.5 bg-white/90 border border-gray-100 rounded-full px-3 py-1 shadow-sm"
                    >
                      <span class="w-2 h-2 rounded-full bg-gray-400" />
                      <span class="text-[11px] font-semibold text-gray-500">Out of stock</span>
                    </div>
                  </div>

                  <!-- Thumbnail strip -->
                  <div class="flex gap-2">
                    <button
                      v-for="(img, i) in galleryImages"
                      :key="i"
                      type="button"
                      class="flex-1 aspect-square rounded-xl overflow-hidden border-2 transition-all duration-200"
                      :class="
                        selectedImage === i
                          ? 'border-[#8B0101] shadow-md shadow-red-900/15 scale-105'
                          : 'border-gray-200 hover:border-gray-300 opacity-70 hover:opacity-100'
                      "
                      @click="selectedImage = i"
                    >
                      <img :src="img" :alt="`${product.name} view ${i + 1}`" class="w-full h-full object-cover" />
                    </button>
                  </div>
                </div>

                <!-- ── Right: Details panel ──────────────────────── -->
                <div class="flex flex-col gap-5 p-5 sm:p-7 border-t border-gray-100 md:border-t-0 md:border-l">

                  <!-- Heading block -->
                  <div>
                    <p class="text-xs text-gray-400 uppercase tracking-widest font-medium mb-1">
                      {{ labels.brandLabel }}
                    </p>
                    <h2 class="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight tracking-tight">
                      {{ product.name }}
                    </h2>
                    <p v-if="product.description" class="mt-2 text-sm text-gray-500 leading-relaxed">
                      {{ product.description }}
                    </p>
                    <p v-else class="mt-2 text-sm text-gray-400 italic">No description available.</p>
                  </div>

                  <!-- Price display -->
                  <div class="flex gap-3">
                    <div
                      v-if="product.retailPrice"
                      class="flex-1 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 flex flex-col gap-0.5"
                    >
                      <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        {{ labels.retailLabel }}
                      </span>
                      <span class="text-lg font-extrabold text-[#8B0101] tabular-nums">
                        {{ displayRetailPrice }}
                      </span>
                    </div>
                    <div
                      v-if="product.wholesalePrice"
                      class="flex-1 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 flex flex-col gap-0.5"
                    >
                      <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        {{ labels.wholesaleLabel }}
                      </span>
                      <span class="text-lg font-extrabold text-[#8B0101] tabular-nums">
                        {{ displayWholesalePrice }}
                      </span>
                    </div>
                  </div>

                  <!-- Price type toggle -->
                  <div class="flex gap-2 bg-gray-100 rounded-2xl p-1.5">
                    <button
                      type="button"
                      class="flex-1 py-2.5 text-xs font-bold rounded-xl tracking-wide uppercase transition-all duration-200"
                      :class="
                        priceType === 'retail'
                          ? 'bg-[#8B0101] text-white shadow-md shadow-red-900/20'
                          : 'text-gray-500 hover:bg-white/70 hover:text-gray-700'
                      "
                      @click="emit('update:priceType', 'retail')"
                    >
                      {{ labels.retailLabel }}
                    </button>
                    <button
                      type="button"
                      class="flex-1 py-2.5 text-xs font-bold rounded-xl tracking-wide uppercase transition-all duration-200"
                      :class="
                        priceType === 'wholesale'
                          ? 'bg-[#8B0101] text-white shadow-md shadow-red-900/20'
                          : 'text-gray-500 hover:bg-white/70 hover:text-gray-700'
                      "
                      @click="emit('update:priceType', 'wholesale')"
                    >
                      {{ labels.wholesaleLabel }}
                    </button>
                  </div>

                  <!-- Quantity stepper -->
                  <div class="flex items-center gap-4">
                    <span class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Qty</span>
                    <div class="flex items-center border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                      <button
                        type="button"
                        class="w-11 h-11 flex items-center justify-center text-gray-500 text-lg font-bold hover:bg-red-50 hover:text-[#8B0101] transition-colors duration-150 disabled:opacity-30"
                        :disabled="(props.quantity ?? 1) <= 1"
                        @click="emit('update:quantity', Math.max(1, (props.quantity || 1) - 1))"
                      >
                        −
                      </button>
                      <span class="w-12 text-center text-base font-extrabold text-gray-900 tabular-nums">
                        {{ props.quantity }}
                      </span>
                      <button
                        type="button"
                        class="w-11 h-11 flex items-center justify-center text-gray-500 text-lg font-bold hover:bg-red-50 hover:text-[#8B0101] transition-colors duration-150 disabled:opacity-30"
                        :disabled="(props.quantity ?? 1) >= (props.maxQuantity ?? 999)"
                        @click="emit('update:quantity', Math.min(props.maxQuantity || 999, (props.quantity || 1) + 1))"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <!-- Order summary + CTA -->
                  <div class="rounded-2xl border border-gray-100 bg-gray-50 p-4 flex flex-col gap-3">
                    <div class="flex items-center justify-between text-sm">
                      <span class="text-gray-500">Unit price</span>
                      <span class="font-bold text-gray-800 tabular-nums">{{ formatPrice(unitPrice) }}</span>
                    </div>
                    <div class="flex items-center justify-between border-t border-dashed border-gray-200 pt-3 text-sm">
                      <span class="text-gray-500 font-medium">Total</span>
                      <span class="text-base font-extrabold text-[#8B0101] tabular-nums">{{ formatPrice(totalPrice) }}</span>
                    </div>
                    <button
                      type="button"
                      class="add-btn w-full rounded-xl py-3.5 text-sm font-extrabold text-white uppercase tracking-widest transition-all duration-200 active:scale-[0.98] disabled:bg-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed disabled:shadow-none"
                      :class="isOutOfStock ? '' : 'bg-[#8B0101] hover:bg-[#6B0001] shadow-lg shadow-red-900/25 hover:shadow-xl hover:shadow-red-900/30'"
                      :disabled="isOutOfStock || (props.quantity ?? 0) <= 0"
                      @click="emit('add-to-cart', props.quantity ?? 1)"
                    >
                      {{ props.labels?.addLabel || "Add to Cart" }}
                    </button>
                  </div>

                  <!-- Meta details -->
                  <div class="grid grid-cols-2 gap-x-4 gap-y-2 pt-2 border-t border-gray-100 text-xs text-gray-500">
                    <div v-if="product.brand" class="flex flex-col gap-0.5">
                      <span class="font-bold text-gray-400 uppercase tracking-wider text-[10px]">Brand</span>
                      <span class="text-gray-700 font-medium">{{ product.brand }}</span>
                    </div>
                    <div v-if="product.unit" class="flex flex-col gap-0.5">
                      <span class="font-bold text-gray-400 uppercase tracking-wider text-[10px]">Unit</span>
                      <span class="text-gray-700 font-medium">{{ product.unit }}</span>
                    </div>
                    <div class="flex flex-col gap-0.5">
                      <span class="font-bold text-gray-400 uppercase tracking-wider text-[10px]">Category</span>
                      <span class="text-gray-700 font-medium">{{ product.category }}</span>
                    </div>
                    <div class="flex flex-col gap-0.5">
                      <span class="font-bold text-gray-400 uppercase tracking-wider text-[10px]">SKU</span>
                      <span class="text-gray-700 font-medium font-mono tracking-tight">{{ sku }}</span>
                    </div>
                    <div v-if="product.exp_date" class="flex flex-col gap-0.5 col-span-2">
                      <span class="font-bold text-gray-400 uppercase tracking-wider text-[10px]">Expiry Date</span>
                      <span class="text-gray-700 font-medium">{{ product.exp_date }}</span>
                    </div>
                  </div>

                </div>
                <!-- /Right panel -->

              </div>
            </div>
            <!-- /Scrollable body -->

          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
/* ── Extra-small screen (≤425px) compact overrides ── */
@media (max-width: 425px) {
  .modal-panel {
    max-width: min(400px, calc(100vw - 1rem));
    margin-inline: auto;
  }
  .modal-panel .p-5,
  .modal-panel .p-7 { padding: 0.85rem !important; }
  .modal-panel .gap-5 { gap: 0.75rem !important; }
  .modal-panel .gap-3 { gap: 0.5rem !important; }
  .modal-panel .text-2xl,
  .modal-panel .sm\:text-3xl { font-size: 1.35rem !important; line-height: 1.2 !important; }
  .modal-panel .text-lg { font-size: 0.95rem !important; }
  .modal-panel .text-sm { font-size: 0.82rem !important; }
  .modal-panel .text-xs { font-size: 0.7rem !important; }
  .modal-panel .w-11 { width: 2.2rem; height: 2.2rem; }
  .modal-panel .h-11 { height: 2.2rem; }
  .modal-panel .w-12 { width: 2.4rem; }
  .modal-panel .add-btn { padding-top: 0.75rem; padding-bottom: 0.75rem; font-size: 0.85rem; }
  .modal-panel .rounded-2xl { border-radius: 1rem !important; }
}
</style>