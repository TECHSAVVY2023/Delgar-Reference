<!--
  Admin Dashboard Page
  Main dashboard orchestrator showing overview, stats, notifications, and inventory insights
  Layout: Left sidebar + top header + scrollable content area with dashboard widgets
-->

<template>
  <div class="flex h-screen bg-gray-50" style="font-family: 'Nunito Sans', sans-serif">
    <AdminSidebar />
    <main class="flex-1 flex flex-col overflow-hidden">
      <AdminHeader />
      <div class="flex-1 overflow-auto">
        <div class="p-4 sm:p-6 lg:p-8">
          <AdminDashboardWelcome />
          <AdminDashboardStatsCards />
          <AdminDashboardStockOverview class="mb-4 sm:mb-6 lg:mb-8" />
          <AdminDashboardSummaryCards />
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useAdminGuard } from '~/composables/useAdminGuard';
useAdminGuard();
</script>