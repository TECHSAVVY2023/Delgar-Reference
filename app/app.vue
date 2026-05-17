<template>
  <ToastContainer />
  <ClientOnly>
    <LoadingScreen :is-loading="isLoading" :message="loadingMessage" />
  </ClientOnly>
  <NuxtPage />

  <ClientLoginModal
    :model-value="showLoginModal"
    @update:model-value="updateLoginModal"
    @success="onLoginSuccess"
  />
</template>

<script setup lang="ts">
import { useApp } from '~/composables/useApp';

const {
  isLoading,
  loadingMessage,
  showLoginModal,
  updateLoginModal,
  
  onLoginSuccess,
 
} = useApp();
</script>