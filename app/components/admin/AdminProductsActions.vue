<script setup lang="ts">
const emit = defineEmits(["add-product", "export-pdf", "export-excel", "print", "refresh"]);
</script>

<template>
  <div class="flex items-center gap-1.5 sm:gap-2">
    <button
      @click="emit('add-product')"
      class="px-2.5 sm:px-3 py-1.5 sm:py-2 bg-amber-500 text-white rounded-lg font-semibold hover:bg-amber-600 transition flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm"
    >
      <Icon name="mdi:plus" class="w-4 h-4 sm:w-5 sm:h-5" />
      <span class="hidden sm:inline">Add Product</span>
      <span class="sm:hidden">Add</span>
    </button>

    <div class="flex items-center gap-0.5 sm:gap-1">
      <button
        @click="emit('export-pdf')"
        class="p-1.5 sm:p-2 hover:bg-red-50 rounded-lg transition"
        title="Export to PDF"
      >
        <Icon name="mdi:file-pdf" class="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
      </button>
      <button
        @click="emit('export-excel')"
        class="p-1.5 sm:p-2 hover:bg-green-50 rounded-lg transition"
        title="Export to Excel"
      >
        <Icon name="mdi:file-excel" class="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
      </button>
      <button
        @click="emit('print')"
        class="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition hidden sm:block"
        title="Print"
      >
        <Icon name="mdi:printer" class="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
      </button>
      <button
        @click="emit('refresh')"
        class="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition"
        title="Refresh"
      >
        <Icon name="mdi:refresh" class="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
      </button>
    </div>
  </div>
</template>