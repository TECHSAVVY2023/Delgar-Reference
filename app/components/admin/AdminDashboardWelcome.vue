<template>
  <div class="flex items-start justify-between mb-4 sm:mb-6 lg:mb-8">
    <div>
      <h1 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-1 sm:mb-2">
        Welcome, {{ userName }}
      </h1>
    </div>
    <div class="hidden sm:flex text-right items-center gap-2 text-xs sm:text-sm text-gray-600 shrink-0 ml-4">
      <Icon name="mdi:calendar-blank" class="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
      <p>{{ currentDateTime }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useAuth } from '~/composables/useAuth';

const { user } = useAuth();

const userName = computed(() => {
  return user.value?.name || 'Admin';
});

const currentDateTime = computed(() => {
  const now = new Date();
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  };
  return now.toLocaleString('en-US', options);
});
</script>