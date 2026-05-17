<script setup lang="ts">
import { useClientProductCard } from "~/composables/useClientProductCard";

const props = defineProps<{
  product: {
    name: string;
    category: string;
    subcategory?: string;
    price: number | string;
    retailPrice?: number;
    wholesalePrice?: number;
    image: string;
    badge?: string;
    categoryClass: string;
    inStock?: boolean;
    stock?: number;
  };
  quantity: number;
  maxQuantity: number;
  priceType: "retail" | "wholesale";
  labels: {
    brandLabel: string;
    retailLabel: string;
    wholesaleLabel: string;
    addLabel: string;
    inStockLabel: string;
  };
}>();

const emit = defineEmits<{
  "update:quantity": [value: number];
  "update:priceType": [value: "retail" | "wholesale"];
  "add-to-cart": [];
  openInfo: [];
}>();

const {
  cardRef,
  overlayRef,
  effectiveQuantity,
  isOutOfStock,
  priceLabel,
  totalLabel,
  increment,
  decrement
} = useClientProductCard(props, emit);
</script>

<template>
  <div
    ref="cardRef"
    class="group/card relative rounded-2xl overflow-hidden cursor-pointer bg-[#111318] shadow-[0_2px_12px_-2px_rgba(0,0,0,0.3),0_1px_4px_-1px_rgba(0,0,0,0.2)] transition-[transform,box-shadow] duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-1.5 hover:shadow-[0_24px_56px_-8px_rgba(0,0,0,0.55),0_8px_24px_-4px_rgba(139,1,1,0.22)] focus-within:-translate-y-1.5 focus-within:shadow-[0_24px_56px_-8px_rgba(0,0,0,0.55),0_8px_24px_-4px_rgba(139,1,1,0.22)]"
    role="button"
    tabindex="0"
    aria-label="View product details"
    @click="emit('openInfo')"
    @keydown.enter.prevent="emit('openInfo')"
    @keydown.space.prevent="emit('openInfo')"
  >

    <!-- ── Full-bleed image ───────────────────────────────────────── -->
    <div
      class="relative w-full overflow-hidden"
      style="height: 380px;"
      role="button"
      tabindex="0"
      :aria-label="`View details for ${product.name}`"
      @click="emit('openInfo')"
      @keydown.enter="emit('openInfo')"
      @keydown.space.prevent="emit('openInfo')"
    >
      <img
        :src="product.image"
        :alt="product.name"
        class="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover/card:scale-[1.07] group-focus-within/card:scale-[1.07]"
      />

      <!-- Bottom gradient scrim — always visible for the name block -->
      <div class="absolute inset-0 bg-gradient-to-t from-[rgba(10,10,15,0.88)] via-[rgba(10,10,15,0.3)] to-transparent transition-all duration-400 ease-out group-hover/card:from-[rgba(10,10,15,0.97)] group-hover/card:via-[rgba(10,10,15,0.7)] group-hover/card:to-[rgba(10,10,15,0.15)]" />

      <!-- ── Top-left: category badge ───────────────────────────── -->
      <span class="absolute top-3 left-3 z-10 px-3 py-1 rounded-full text-[10px] font-semibold tracking-widest uppercase bg-white/12 backdrop-blur-[8px] border border-white/20 text-white/90">
        {{ product.badge ?? product.category }}
      </span>

      <!-- ── Top-right: action icons ────────────────────────────── -->
      <div class="absolute top-3 right-3 z-10 flex flex-col gap-2">
        <!-- Info / quick-view -->
        <button
          type="button"
          class="w-7 h-7 rounded-full bg-white/12 backdrop-blur-[8px] border border-white/20 text-white/85 flex items-center justify-center cursor-pointer transition-[background,color] duration-200 hover:bg-[rgba(139,1,1,0.7)] hover:text-white"
          aria-label="Quick view"
          @click.stop="emit('openInfo')"
        >
          <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M1 12S5 4 12 4s11 8 11 8-4 8-11 8S1 12 1 12z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
        </button>

        <!-- Stock indicator -->
        <span
          v-if="!isOutOfStock"
          class="w-7 h-7 rounded-full bg-[#8B0101] border-[1.5px] border-white/25 text-white text-[9px] font-bold flex items-center justify-center"
          :title="`${product.stock} in stock`"
        >
          {{ product.stock ?? 1 }}
        </span>
        <span
          v-else
          class="w-7 h-7 rounded-full bg-white/15 border-[1.5px] border-white/25 text-white/50 text-[9px] font-bold flex items-center justify-center"
          :title="labels.inStockLabel"
        >
          0
        </span>
      </div>

      <!-- ── Static name block (bottom of image, always shown) ────── -->
      <div class="absolute bottom-0 left-0 right-0 z-10 px-4 pb-4 pt-10">
        <p class="text-[10px] font-medium tracking-[0.16em] uppercase mb-0.5" style="color: rgba(255,255,255,0.5);">
          {{ product.subcategory ?? product.category }}
        </p>
        <h3 class="font-semibold text-base leading-snug truncate text-white font-[Georgia,serif] transition-colors duration-200" :title="product.name">
          {{ product.name }}
        </h3>
        <p class="text-[10px] mt-0.5" style="color: rgba(255,255,255,0.35);">
          {{ labels.brandLabel }}
        </p>
      </div>
    </div>

    <!-- ── Hover overlay ──────────────────────────────────────────── -->
    <div
      ref="overlayRef"
      class="absolute inset-0 z-20 flex flex-col justify-end px-4 pb-4 bg-gradient-to-t from-[rgba(8,8,12,0.98)] via-[rgba(8,8,12,0.75)] to-transparent"
      style="opacity: 0; transform: translateY(10px); pointer-events: none; transition: opacity 0.38s cubic-bezier(0.4,0,0.2,1), transform 0.38s cubic-bezier(0.4,0,0.2,1);"
      @click.self="emit('openInfo')"
      @click.stop
    >
      <!-- Price display -->
      <div class="flex items-center justify-between rounded-xl px-3 py-2 mb-2 bg-white/[0.07] border border-white/10">
        <span class="text-[9px] font-semibold tracking-widest uppercase" style="color: rgba(255,255,255,0.5);">
          {{ priceType === 'wholesale' ? labels.wholesaleLabel : labels.retailLabel }}
        </span>
        <span class="text-lg font-extrabold tabular-nums text-white tracking-tight">
          {{ priceLabel }}
        </span>
      </div>

      <!-- Retail / Wholesale toggle -->
      <div class="flex gap-1 p-1 rounded-xl mb-2 bg-white/[0.06] border border-white/[0.08]">
        <button
          type="button"
          class="flex-1 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all duration-200"
          :class="priceType === 'retail' ? 'bg-[#8B0101] text-white shadow-[0_2px_8px_rgba(139,1,1,0.4)]' : 'bg-transparent text-white/40 hover:bg-white/[0.08] hover:text-white/75'"
          @click="emit('update:priceType', 'retail')"
        >
          {{ labels.retailLabel }}
        </button>
        <button
          type="button"
          class="flex-1 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all duration-200"
          :class="priceType === 'wholesale' ? 'bg-[#8B0101] text-white shadow-[0_2px_8px_rgba(139,1,1,0.4)]' : 'bg-transparent text-white/40 hover:bg-white/[0.08] hover:text-white/75'"
          @click="emit('update:priceType', 'wholesale')"
        >
          {{ labels.wholesaleLabel }}
        </button>
      </div>

      <!-- Qty stepper + Add to cart -->
      <div class="flex items-stretch gap-2 mb-2">
        <div class="flex items-center rounded-xl overflow-hidden border border-white/12 bg-white/[0.05]">
          <button
            type="button"
            class="w-8 h-9 flex items-center justify-center text-sm font-bold text-white/55 bg-transparent border-none cursor-pointer transition-colors duration-150 hover:enabled:bg-[rgba(139,1,1,0.4)] hover:enabled:text-white disabled:opacity-30"
            :disabled="effectiveQuantity <= 1"
            @click="decrement"
          >
            −
          </button>
          <span class="w-8 text-center text-sm font-extrabold text-white tabular-nums">
            {{ effectiveQuantity }}
          </span>
          <button
            type="button"
            class="w-8 h-9 flex items-center justify-center text-sm font-bold text-white/55 bg-transparent border-none cursor-pointer transition-colors duration-150 hover:enabled:bg-[rgba(139,1,1,0.4)] hover:enabled:text-white disabled:opacity-30"
            :disabled="product.stock != null && effectiveQuantity >= product.stock"
            @click="increment"
          >
            +
          </button>
        </div>

        <button
          type="button"
          class="flex-1 rounded-xl text-[10px] font-extrabold text-white uppercase tracking-widest transition-all duration-200 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed bg-[#8B0101] shadow-[0_4px_16px_rgba(139,1,1,0.35)] hover:enabled:bg-[#6B0001] hover:enabled:shadow-[0_6px_20px_rgba(139,1,1,0.5)]"
          :disabled="isOutOfStock"
          @click="emit('add-to-cart')"
        >
          {{ isOutOfStock ? labels.inStockLabel : labels.addLabel }}
        </button>
      </div>

      <!-- Total line -->
      <div class="flex items-center justify-between pt-2" style="border-top: 1px dashed rgba(255,255,255,0.12);">
        <span class="text-[9px] font-medium uppercase tracking-widest" style="color: rgba(255,255,255,0.35);">Total</span>
        <span class="text-sm font-extrabold tabular-nums text-[#ff7070]">{{ totalLabel }}</span>
      </div>
    </div>

  </div>
</template>