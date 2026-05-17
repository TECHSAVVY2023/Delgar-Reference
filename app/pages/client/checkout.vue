<template>
  <div class="min-h-screen bg-white">
    <ClientHeader />

    <div class="max-w-384 w-full mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-10">
      <div class="flex flex-col gap-6">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">Checkout</h1>
          <p class="text-gray-600 mt-2">Complete your order and choose your payment method.</p>
        </div>

        <div v-if="!hasItems" class="rounded-3xl border border-dashed border-gray-300 p-8 text-center">
          <p class="text-xl font-semibold text-gray-900">No items to checkout</p>
          <p class="text-gray-500 mt-2">Please add products to your cart before checking out.</p>
          <NuxtLink
            to="/client/cart"
            class="inline-flex mt-6 items-center justify-center rounded-full bg-red-600 px-6 py-3 text-white font-semibold hover:bg-red-700 transition"
          >
            Go to Cart
          </NuxtLink>
        </div>

        <div v-else class="grid gap-6 lg:grid-cols-[1.6fr_0.9fr]">
          <div class="rounded-3xl border border-gray-200 bg-white p-6 space-y-8">
            <section>
              <div class="flex items-center justify-between">
                <h2 class="text-xl font-semibold text-gray-900">Shipping Details</h2>
                <span class="text-sm text-gray-500">Required</span>
              </div>
              <div class="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label class="block text-sm font-medium text-gray-700">Full Name</label>
                  <input
                    v-model="form.fullName"
                    type="text"
                    class="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">Email Address</label>
                  <input
                    v-model="form.email"
                    type="email"
                    class="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100"
                    placeholder="john@example.com"
                  />
                </div>
                <div class="sm:col-span-2">
                  <label class="block text-sm font-medium text-gray-700">Shipping Address</label>
                  <input
                    v-model="form.address"
                    type="text"
                    class="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100"
                    placeholder="123 Main Street"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">City</label>
                  <input
                    v-model="form.city"
                    type="text"
                    class="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100"
                    placeholder="Manila"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">Postal Code</label>
                  <input
                    v-model="form.postalCode"
                    type="text"
                    class="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100"
                    placeholder="1000"
                  />
                </div>
              </div>
            </section>

            <section>
              <div class="flex items-center justify-between">
                <h2 class="text-xl font-semibold text-gray-900">Payment</h2>
                <span class="text-sm text-gray-500">Stripe coming soon</span>
              </div>
              <div class="mt-6 space-y-4">
                <div class="rounded-3xl border border-gray-200 bg-gray-50 p-5">
                  <p class="text-sm font-medium text-gray-900">Card Details</p>
                  <p class="text-sm text-gray-500 mt-2">This UI is ready for Stripe payment form integration.</p>
                </div>
                <div class="rounded-3xl border border-gray-200 bg-gray-50 p-5">
                  <p class="text-sm font-medium text-gray-900">Billing Information</p>
                  <p class="text-sm text-gray-500 mt-2">Use the billing details from the shipping address.</p>
                </div>
              </div>
            </section>
          </div>

          <aside class="rounded-3xl border border-gray-200 p-6 bg-gray-50">
            <h2 class="text-xl font-semibold text-gray-900">Order Summary</h2>
            <div class="mt-6 space-y-4">
              <div
                v-for="item in items"
                :key="item.id"
                class="flex items-center gap-4 rounded-3xl bg-white p-4"
              >
                <img :src="item.image" alt="item.name" class="h-16 w-16 rounded-2xl object-cover" />
                <div class="flex-1">
                  <p class="font-medium text-gray-900">{{ item.name }}</p>
                  <p class="text-sm text-gray-500">{{ item.quantity }} × {{ formatMoney(item.price) }}</p>
                </div>
                <p class="text-sm font-semibold text-gray-900">{{ formatMoney(itemTotal(item)) }}</p>
              </div>
            </div>

            <div class="mt-6 border-t border-gray-200 pt-6 text-sm text-gray-600 space-y-3">
              <div class="flex justify-between">
                <span>Subtotal</span>
                <span>{{ formatMoney(subtotal) }}</span>
              </div>
              <div class="flex justify-between">
                <span>Shipping</span>
                <span>{{ formatMoney(shipping) }}</span>
              </div>
              <div class="flex justify-between">
                <span>Tax</span>
                <span>{{ formatMoney(tax) }}</span>
              </div>
            </div>

            <div class="mt-6 flex items-center justify-between text-lg font-semibold text-gray-900">
              <span>Total</span>
              <span>{{ formatMoney(total) }}</span>
            </div>

            <button
              type="button"
              class="mt-6 w-full rounded-full bg-red-600 px-6 py-3 text-white font-semibold hover:bg-red-700 transition"
              @click="handlePlaceOrder"
            >
              Place Order
            </button>
            <button
              type="button"
              class="mt-3 w-full rounded-full border border-gray-300 bg-white px-6 py-3 text-gray-700 font-semibold hover:bg-gray-100 transition"
              @click="goBackToCart"
            >
              Back to Cart
            </button>
          </aside>
        </div>
      </div>
    </div>

    <!-- Receipt Modal -->
    <div v-if="showReceipt" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-2xl font-bold text-gray-900">Order Receipt</h2>
            <button @click="showReceipt = false" class="text-gray-400 hover:text-gray-600">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>

          <div id="receipt-content" class="bg-gray-50 p-6 rounded-2xl">
            <div class="text-center mb-6">
              <h3 class="text-xl font-bold text-gray-900">Delgar Store</h3>
              <p class="text-gray-600">Thank you for your purchase!</p>
            </div>

            <div class="border-t border-b border-gray-300 py-4 mb-4">
              <div class="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p class="font-medium text-gray-900">Order #{{ mockOrderId }}</p>
                  <p class="text-gray-600">{{ new Date().toLocaleDateString() }}</p>
                </div>
                <div>
                  <p class="font-medium text-gray-900">Customer</p>
                  <p class="text-gray-600">{{ form.fullName || 'Guest' }}</p>
                  <p class="text-gray-600">{{ form.email }}</p>
                </div>
              </div>
            </div>

            <div class="space-y-3 mb-4">
              <div v-for="item in items" :key="item.id" class="flex justify-between text-sm">
                <span>{{ item.name }} × {{ item.quantity }}</span>
                <span>{{ formatMoney(itemTotal(item)) }}</span>
              </div>
            </div>

            <div class="border-t border-gray-300 pt-4 space-y-2">
              <div class="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>{{ formatMoney(subtotal) }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span>Shipping</span>
                <span>{{ formatMoney(shipping) }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span>Tax</span>
                <span>{{ formatMoney(tax) }}</span>
              </div>
              <div class="flex justify-between font-bold text-lg border-t border-gray-300 pt-2">
                <span>Total</span>
                <span>{{ formatMoney(total) }}</span>
              </div>
            </div>
          </div>

          <div class="flex gap-4 mt-6">
            <button
              @click="downloadReceipt"
              class="flex-1 bg-red-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-700 transition"
            >
              Download Receipt
            </button>
            <button
              @click="showReceipt = false"
              class="flex-1 border border-gray-300 bg-white px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCheckoutPage } from '~/composables/useCheckoutPage';

const {
  items,
  hasItems,
  shipping,
  tax,
  subtotal,
  total,
  form,
  showReceipt,
  mockOrderId,
  itemTotal,
  formatMoney,
  handlePlaceOrder,
  downloadReceipt,
  goBackToCart
} = useCheckoutPage();
</script>
