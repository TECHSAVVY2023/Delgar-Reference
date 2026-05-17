<script setup lang="ts">
interface Props {
  isOpen: boolean;
  loading: boolean;
  email: string;
}

interface Emits {
  (e: 'confirm'): void;
  (e: 'cancel'): void;
}

defineProps<Props>();
defineEmits<Emits>();
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 bg-white/10 backdrop-blur-sm flex items-center justify-center z-50 p-4"
    >
      <div class="bg-white rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md mx-auto">
        <div class="p-5 sm:p-6">

          <div class="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 mx-auto bg-red-100 rounded-full">
            <Icon name="mdi:trash-can" class="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
          </div>

          <h3 class="mt-3 sm:mt-4 text-base sm:text-lg font-medium text-gray-900 text-center">
            Delete User
          </h3>

          <p class="mt-2 text-xs sm:text-sm text-gray-500 text-center">
            Are you sure you want to delete
            <span class="font-semibold break-all">{{ email }}</span>?
            This action cannot be undone.
          </p>

          <div class="mt-5 sm:mt-6 flex gap-2 sm:gap-3 justify-end">
            <button
              @click="$emit('cancel')"
              :disabled="loading"
              class="px-3 sm:px-4 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-700 hover:bg-gray-50 transition disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              @click="$emit('confirm')"
              :disabled="loading"
              class="px-3 sm:px-4 py-1.5 sm:py-2 bg-red-600 text-white rounded-lg text-xs sm:text-sm hover:bg-red-700 transition disabled:opacity-50 flex items-center gap-1.5"
            >
              <Icon name="mdi:loading" v-if="loading" class="w-3.5 h-3.5 animate-spin" />
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>