<script setup lang="ts">
type EditStockForm = {
  productName: string;
  date: string;
  person: string;
  qty: number;
  threshold: number;
};

const props = defineProps<{
  show: boolean;
  editStockForm: EditStockForm;
}>();

const emit = defineEmits<{
  (event: 'close'): void;
  (event: 'submit'): void;
  (event: 'update:qty', value: number): void;
  (event: 'update:threshold', value: number): void;
}>();
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="props.show"
        class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-md"
        style="font-family: 'Nunito Sans', sans-serif"
        @click.self="emit('close')"
      >
        <div
          class="bg-white rounded-2xl shadow-[0_32px_64px_-12px_rgba(0,0,0,0.25)] w-full max-w-[92vw] sm:max-w-md overflow-hidden
                 flex flex-col max-h-[90vh] ring-1 ring-black/6"
          @click.stop
        >
          <!-- Accent bar -->
          <div class="h-0.5 w-full bg-linear-to-r from-[#8B0101] via-red-400 to-amber-400 shrink-0" />

          <!-- Header -->
          <div class="px-4 sm:px-6 pt-4 sm:pt-5 pb-3 sm:pb-4 border-b border-gray-100 flex items-center justify-between shrink-0">
            <div class="flex items-center gap-2 sm:gap-3">
              <span class="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-red-50 ring-1 ring-red-200/60 flex-shrink-0">
                <Icon name="mdi:package-variant" class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#8B0101]" />
              </span>
              <h2 class="text-xs sm:text-sm font-semibold text-gray-900 tracking-tight">Edit Stock</h2>
            </div>
            <button
              type="button"
              class="group p-1 sm:p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all duration-150 active:scale-90"
              @click="emit('close')"
            >
              <Icon name="mdi:close" class="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:rotate-90" />
            </button>
          </div>

          <!-- Form -->
          <form @submit.prevent="emit('submit')" class="flex flex-col flex-1 min-h-0">
            <div class="px-4 sm:p-6 py-4 space-y-4 sm:space-y-5 overflow-y-auto">

              <!-- Product Name (readonly) -->
              <div>
                <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5 sm:mb-2">
                  Product Name
                </label>
                <input
                  :value="props.editStockForm.productName"
                  type="text"
                  readonly
                  tabindex="-1"
                  class="w-full px-3 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-500 bg-gray-50 border border-gray-200 rounded-xl cursor-not-allowed select-none outline-none"
                />
              </div>

              <!-- Date + Person (readonly) -->
              <div class="grid grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5 sm:mb-2">Date</label>
                  <input
                    :value="props.editStockForm.date"
                    type="text"
                    readonly
                    tabindex="-1"
                    class="w-full px-3 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-500 bg-gray-50 border border-gray-200 rounded-xl cursor-not-allowed select-none outline-none"
                  />
                </div>
                <div>
                  <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5 sm:mb-2">Person</label>
                  <input
                    :value="props.editStockForm.person"
                    type="text"
                    readonly
                    tabindex="-1"
                    class="w-full px-3 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-500 bg-gray-50 border border-gray-200 rounded-xl cursor-not-allowed select-none outline-none"
                  />
                </div>
              </div>

              <!-- Divider -->
              <div class="flex items-center gap-2 sm:gap-3">
                <div class="flex-1 h-px bg-gray-100" />
                <span class="text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Editable Fields</span>
                <div class="flex-1 h-px bg-gray-100" />
              </div>

              <!-- Qty + Threshold -->
              <div class="grid grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5 sm:mb-2">
                    Quantity <span class="text-red-400">*</span>
                  </label>
                  <input
                    :value="props.editStockForm.qty"
                    type="number"
                    min="0"
                    class="w-full px-3 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-900 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#8B0101] focus:ring-2 focus:ring-[#8B0101]/15 hover:border-gray-300 transition-all duration-200"
                    @input="(e: Event) => emit('update:qty', Number((e.target as HTMLInputElement).value))"
                  />
                </div>
                <div>
                  <label class="block text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5 sm:mb-2">
                    Threshold
                  </label>
                  <input
                    :value="props.editStockForm.threshold"
                    type="number"
                    min="0"
                    class="w-full px-3 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-900 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#8B0101] focus:ring-2 focus:ring-[#8B0101]/15 hover:border-gray-300 transition-all duration-200"
                    @input="(e: Event) => emit('update:threshold', Number((e.target as HTMLInputElement).value))"
                  />
                </div>
              </div>

              <!-- Live stock indicator -->
              <div
                :class="[
                  'flex items-start sm:items-center gap-2 sm:gap-2.5 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border transition-colors duration-300',
                  props.editStockForm.qty <= props.editStockForm.threshold ? 'bg-red-50 border-red-100' : 'bg-emerald-50 border-emerald-100'
                ]"
              >
                <span
                  :class="[
                    'w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full shrink-0 mt-0.5 sm:mt-0',
                    props.editStockForm.qty <= props.editStockForm.threshold ? 'bg-red-500 animate-pulse' : 'bg-emerald-500'
                  ]"
                />
                <p
                  :class="[
                    'text-[10px] sm:text-xs font-medium leading-relaxed',
                    props.editStockForm.qty <= props.editStockForm.threshold ? 'text-red-600' : 'text-emerald-600'
                  ]"
                >
                  {{
                    props.editStockForm.qty <= props.editStockForm.threshold
                      ? 'Stock is at or below threshold — marked as Low Stock'
                      : 'Stock level is healthy'
                  }}
                </p>
              </div>
            </div>

            <!-- Footer -->
            <div class="px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-100 flex justify-end gap-2 sm:gap-2.5 bg-gray-50/60 shrink-0">
              <button
                type="button"
                class="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all duration-150 active:scale-95"
                @click="emit('close')"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="group relative px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-white bg-amber-500 rounded-xl
                       shadow-[0_0_0_0_rgba(245,158,11,0)] hover:shadow-[0_0_16px_4px_rgba(245,158,11,0.30)]
                       transition-all duration-300 flex items-center gap-1.5 sm:gap-2 overflow-hidden active:scale-95"
              >
                <span class="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-linear-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
                <Icon name="mdi:content-save" class="w-3 h-3 sm:w-3.5 sm:h-3.5 relative" />
                <span class="relative">Update Stock</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active { transition: opacity 0.25s ease, transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1); }
.modal-leave-active { transition: opacity 0.18s ease, transform 0.15s ease-in; }
.modal-enter-from { opacity: 0; transform: scale(0.93) translateY(10px); }
.modal-leave-to { opacity: 0; transform: scale(0.97) translateY(4px); }
</style>