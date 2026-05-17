<template>
  <div class="min-h-screen bg-[#F7F5F2] flex flex-col font-dm-sans">
    <ClientHeader />

    <main class="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-10 lg:pb-14">

      <!-- Page Header -->
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-10">
        <div>
          <p class="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8B0101] mb-1">Delgar Store</p>
          <h1 class="font-barlow-condensed text-4xl sm:text-5xl font-black tracking-tight text-gray-900 leading-none">
            Your Cart
          </h1>
          <p class="text-sm text-gray-400 mt-2 font-light">
            {{ totalCount }} item{{ totalCount === 1 ? '' : 's' }} ready to order
          </p>
        </div>
        <NuxtLink
          to="/client/catalog"
          class="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#8B0101] transition-colors duration-200 group"
        >
          <svg class="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" viewBox="0 0 16 16" fill="none">
            <path d="M13 8H3M7 4l-4 4 4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          Continue shopping
        </NuxtLink>
      </div>

      <!-- Empty State -->
      <div v-if="items.length === 0" class="flex flex-col items-center justify-center py-24 text-center">
        <div class="w-20 h-20 rounded-2xl bg-white border border-gray-100 flex items-center justify-center mb-6 shadow-sm">
          <svg class="w-9 h-9 text-gray-300" viewBox="0 0 24 24" fill="none">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <h2 class="font-barlow-condensed text-3xl font-black text-gray-900 mb-2">Your cart is empty</h2>
        <p class="text-sm text-gray-400 font-light mb-8 max-w-xs">Add products from our catalog and they'll appear here.</p>
        <NuxtLink
          to="/client/catalog"
          class="inline-flex items-center gap-2 px-7 py-3 bg-[#8B0101] text-white text-sm font-semibold rounded-lg hover:bg-[#6B0001] transition-colors duration-200"
        >
          Browse catalog
          <svg class="w-4 h-4" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </NuxtLink>
      </div>

      <!-- Cart Grid -->
      <div v-else class="grid gap-6 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_380px]">

        <!-- Items List -->
        <section class="space-y-3">
          <div
            v-for="item in items"
            :key="item.id"
            class="group bg-white rounded-2xl border border-gray-100 p-4 sm:p-5 flex gap-4 items-start hover:border-gray-200 hover:shadow-sm transition-all duration-200"
          >
            <!-- Product Image -->
            <div class="relative shrink-0">
              <img
                :src="item.image || '/logo/delgar-logo.png'"
                :alt="item.name"
                class="h-24 w-24 sm:h-28 sm:w-28 rounded-xl object-cover bg-gray-50"
              />
            </div>

            <!-- Details -->
            <div class="flex-1 min-w-0 flex flex-col gap-3">
              <div class="flex items-start justify-between gap-3">
                <div>
                  <h2 class="font-semibold text-gray-900 text-base leading-snug">{{ item.name }}</h2>
                  <p class="text-xs text-gray-400 mt-0.5 font-mono">{{ item.product_id }}</p>
                </div>
                <button
                  type="button"
                  class="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-gray-300 hover:text-red-500 hover:bg-red-50 transition-all duration-150"
                  @click="removeItem(item.id)"
                  aria-label="Remove item"
                >
                  <svg class="w-4 h-4" viewBox="0 0 16 16" fill="none">
                    <path d="M12 4L4 12M4 4l8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                  </svg>
                </button>
              </div>

              <div class="flex items-center justify-between flex-wrap gap-3">
                <!-- Quantity Stepper -->
                <div class="flex items-center gap-1 bg-gray-50 rounded-lg p-1">
                  <button
                    type="button"
                    class="w-7 h-7 rounded-md flex items-center justify-center text-gray-500 hover:bg-white hover:text-[#8B0101] hover:shadow-sm transition-all duration-150 text-lg font-light"
                    @click="decrementQuantity(item)"
                    aria-label="Decrease quantity"
                  >−</button>
                  <span class="min-w-[2rem] text-center text-sm font-semibold text-gray-900 tabular-nums">{{ item.quantity }}</span>
                  <button
                    type="button"
                    class="w-7 h-7 rounded-md flex items-center justify-center text-gray-500 hover:bg-white hover:text-[#8B0101] hover:shadow-sm transition-all duration-150 text-lg font-light"
                    @click="incrementQuantity(item)"
                    aria-label="Increase quantity"
                  >+</button>
                </div>

                <!-- Price -->
                <div class="text-right">
                  <p class="text-[11px] text-gray-400 uppercase tracking-wide mb-0.5">Subtotal</p>
                  <p class="font-barlow-condensed text-xl font-bold text-gray-900">{{ formatCurrency(Number(item.price) * item.quantity) }}</p>
                  <p class="text-xs text-gray-400">{{ formatCurrency(item.price) }} each</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Order Summary Sidebar -->
        <aside class="lg:sticky lg:top-6 h-fit">
          <div class="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">

            <!-- Customer Info -->
            <div class="p-5 border-b border-gray-50">
              <p class="text-[11px] font-semibold tracking-[0.15em] uppercase text-gray-400 mb-4">Your Details</p>
              <div class="space-y-3">
                <div>
                  <label class="block text-xs font-medium text-gray-500 mb-1.5" for="customer-name">Full name</label>
                  <input
                    id="customer-name"
                    type="text"
                    class="w-full rounded-lg border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:border-[#8B0101] focus:bg-white focus:ring-1 focus:ring-[#8B0101]/20 transition-all duration-150"
                    v-model="customerName"
                    placeholder="e.g. Juan dela Cruz"
                  />
                </div>
                <div>
                  <label class="block text-xs font-medium text-gray-500 mb-1.5" for="customer-contact">Contact number</label>
                  <input
                    id="customer-contact"
                    type="tel"
                    class="w-full rounded-lg border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:border-[#8B0101] focus:bg-white focus:ring-1 focus:ring-[#8B0101]/20 transition-all duration-150"
                    v-model="customerContact"
                    placeholder="e.g. 09XX XXX XXXX"
                  />
                </div>
              </div>
            </div>

            <!-- Summary -->
            <div class="p-5 border-b border-gray-50">
              <p class="text-[11px] font-semibold tracking-[0.15em] uppercase text-gray-400 mb-4">Order Summary</p>
              <div class="space-y-2.5">
                <div class="flex items-center justify-between text-sm">
                  <span class="text-gray-400">Items ({{ totalCount }})</span>
                  <span class="font-medium text-gray-700">{{ formatCurrency(totalAmount) }}</span>
                </div>
                <div class="flex items-center justify-between text-sm">
                  <span class="text-gray-400">Delivery</span>
                  <span class="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Arranged separately</span>
                </div>
              </div>
              <div class="mt-4 pt-4 border-t border-dashed border-gray-100 flex items-center justify-between">
                <span class="text-sm font-semibold text-gray-900">Total</span>
                <span class="font-barlow-condensed text-2xl font-black text-[#8B0101]">{{ formatCurrency(totalAmount) }}</span>
              </div>
            </div>

            <!-- Actions -->
            <div class="p-5 space-y-2.5">
              <button
                type="button"
                class="w-full flex items-center justify-center gap-2 py-3 px-5 bg-[#8B0101] text-white text-sm font-semibold rounded-lg hover:bg-[#6B0001] transition-colors duration-200 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed"
                @click="handleCheckout"
                :disabled="!customerName.trim() || !customerContact.trim() || items.length === 0"
              >
                <svg class="w-4 h-4" viewBox="0 0 16 16" fill="none">
                  <path d="M13 2H3a1 1 0 00-1 1v10a1 1 0 001 1h10a1 1 0 001-1V3a1 1 0 00-1-1zM5 6h6M5 9h4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
                </svg>
                Proceed to Checkout
              </button>
              <button
                type="button"
                class="w-full py-2.5 px-5 text-sm font-medium text-gray-400 hover:text-red-500 transition-colors duration-150 rounded-lg hover:bg-red-50"
                @click="clearCartHandler"
              >
                Clear cart
              </button>
            </div>
          </div>
        </aside>
      </div>
    </main>

    <ClientFooter />

    <!-- Receipt Modal -->
    <transition
      enter-active-class="transition-opacity duration-200 ease-in-out"
      leave-active-class="transition-opacity duration-200 ease-in-out"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div
        v-if="showReceipt"
        class="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50"
        @click.self="closeReceipt"
      >
        <transition
          enter-active-class="transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
          leave-active-class="transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
          enter-from-class="opacity-0 scale-95 translate-y-2"
          leave-to-class="opacity-0 scale-95 translate-y-2"
        >
          <div class="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden">

            <!-- Modal Header -->
            <div class="flex items-center justify-between px-6 pt-6 pb-4 border-b border-gray-100">
              <div>
                <p class="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8B0101]">Delgar Store</p>
                <h2 class="font-barlow-condensed text-2xl font-black text-gray-900 leading-tight">Order Confirmed</h2>
              </div>
              <button
                @click="closeReceipt"
                class="w-8 h-8 rounded-xl flex items-center justify-center text-gray-300 hover:text-gray-600 hover:bg-gray-50 transition-all"
              >
                <svg class="w-4 h-4" viewBox="0 0 16 16" fill="none">
                  <path d="M12 4L4 12M4 4l8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
              </button>
            </div>

            <!-- Receipt Body -->
            <div id="receipt-content" class="px-6 py-5 max-h-[60vh] overflow-y-auto">

              <!-- Success Icon -->
              <div class="flex items-center gap-3 mb-5 p-3.5 bg-emerald-50 rounded-xl">
                <div class="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                  <svg class="w-4 h-4 text-emerald-600" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8l3.5 3.5L13 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
                <div>
                  <p class="text-sm font-semibold text-emerald-800">Payment successful!</p>
                  <p class="text-xs text-emerald-600">Thank you for your purchase.</p>
                </div>
              </div>

              <!-- Order Meta -->
              <div class="grid grid-cols-2 gap-3 mb-5">
                <div class="bg-gray-50 rounded-xl p-3.5">
                  <p class="text-[10px] font-semibold tracking-[0.15em] uppercase text-gray-400 mb-1">Order</p>
                  <p class="text-sm font-bold text-gray-900 font-mono">#{{ receiptOrderId }}</p>
                </div>
                <div class="bg-gray-50 rounded-xl p-3.5">
                  <p class="text-[10px] font-semibold tracking-[0.15em] uppercase text-gray-400 mb-1">Date</p>
                  <p class="text-sm font-semibold text-gray-900">{{ receiptDate }}</p>
                </div>
                <div class="bg-gray-50 rounded-xl p-3.5">
                  <p class="text-[10px] font-semibold tracking-[0.15em] uppercase text-gray-400 mb-1">Customer</p>
                  <p class="text-sm font-semibold text-gray-900">{{ receiptCustomerName || 'Guest' }}</p>
                </div>
                <div class="bg-gray-50 rounded-xl p-3.5">
                  <p class="text-[10px] font-semibold tracking-[0.15em] uppercase text-gray-400 mb-1">Contact</p>
                  <p class="text-sm font-semibold text-gray-900">{{ receiptCustomerContact || '—' }}</p>
                </div>
              </div>

              <!-- Divider -->
              <div class="flex items-center gap-2 mb-4">
                <div class="flex-1 h-px border-t border-dashed border-gray-200" />
                <span class="text-[10px] font-semibold tracking-[0.15em] uppercase text-gray-300">Items</span>
                <div class="flex-1 h-px border-t border-dashed border-gray-200" />
              </div>

              <!-- Line Items -->
              <div class="space-y-2 mb-5">
                <div
                  v-for="item in receiptItems"
                  :key="item.id"
                  class="flex items-center justify-between gap-3 py-2"
                >
                  <div class="flex items-center gap-2.5 min-w-0">
                    <span class="shrink-0 w-5 h-5 rounded-md bg-[#8B0101]/10 text-[#8B0101] text-[10px] font-bold flex items-center justify-center">
                      {{ item.quantity }}
                    </span>
                    <span class="text-sm text-gray-700 truncate">{{ item.name }}</span>
                  </div>
                  <span class="text-sm font-semibold text-gray-900 shrink-0 tabular-nums">
                    {{ formatCurrency(Number(item.price) * item.quantity) }}
                  </span>
                </div>
              </div>

              <!-- Total -->
              <div class="bg-[#8B0101] rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <p class="text-xs text-white/60 uppercase tracking-wide font-medium">Total Paid</p>
                  <p class="font-barlow-condensed text-3xl font-black text-white leading-none mt-0.5">
                    {{ formatCurrency(receiptTotal) }}
                  </p>
                </div>
                <div class="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                  <svg class="w-5 h-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4zM18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z"/>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Modal Footer -->
            <div class="px-6 pb-6 pt-4 flex gap-3">
              <button
                @click="downloadReceiptImage"
                class="flex-1 flex items-center justify-center gap-2 py-3 bg-[#8B0101] text-white text-sm font-semibold rounded-xl hover:bg-[#6B0001] transition-colors duration-200"
              >
                <svg class="w-4 h-4" viewBox="0 0 16 16" fill="none">
                  <path d="M8 2v8m0 0l-3-3m3 3l3-3M2 12l.5 1.5A1.5 1.5 0 004 15h8a1.5 1.5 0 001.5-1.5L14 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Download
              </button>
              <button
                @click="closeReceipt"
                class="flex-1 py-3 border border-gray-200 text-sm font-semibold text-gray-600 rounded-xl hover:bg-gray-50 transition-colors duration-150"
              >
                Close
              </button>
            </div>

          </div>
        </transition>
      </div>
    </transition>
  </div>
</template>



<script setup lang="ts">
const {
  items,
  totalCount,
  totalAmount,
  removeItem,
  customerName,
  customerContact,
  showReceipt,
  receiptOrderId,
  receiptItems,
  receiptCustomerName,
  receiptCustomerContact,
  receiptTotal,
  receiptDate,
  formatCurrency,
  incrementQuantity,
  decrementQuantity,
  clearCartHandler,
  downloadReceiptImage,
  closeReceipt,
  handleCheckout
} = useCartPage()
</script>