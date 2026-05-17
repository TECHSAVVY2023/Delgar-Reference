<script setup lang="ts">
import type { UserData } from '~/types/api';
import { useAdminUserTable } from '~/composables/useAdminUserTable';

interface Props {
  users: UserData[];
  loading: boolean;
  currentUserId?: number;
}

interface Emits {
  (e: 'edit', user: UserData): void;
  (e: 'delete', user: UserData): void;
}

const props = defineProps<Props>();
defineEmits<Emits>();

const { getUserTypeConfig, canDelete } = useAdminUserTable(props);
</script>

<template>
  <div class="table-card rounded-2xl overflow-hidden border border-slate-200">

    <!-- Loading state -->
    <div v-if="loading" class="p-10 sm:p-16 text-center">
      <div class="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-red-100/80 mb-4">
        <Icon name="mdi:loading" class="w-6 h-6 text-red-500 animate-spin" />
      </div>
      <p class="text-slate-500 text-sm">Loading users...</p>
    </div>

    <!-- Empty state -->
    <div v-else-if="users.length === 0" class="p-10 sm:p-16 text-center">
      <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-slate-200 mb-4">
        <Icon name="mdi:account-multiple-off" class="w-7 h-7 text-slate-500" />
      </div>
      <p class="text-slate-800 font-semibold">No users found</p>
    </div>

    <!-- Table -->
    <div v-else class="overflow-x-auto">
      <table class="w-full min-w-130">
        <thead>
          <tr class="table-head">
            <th class="px-3 sm:px-6 py-3 sm:py-4 text-left">
              <span class="text-xs font-semibold tracking-[0.12em] text-slate-500 uppercase">Email</span>
            </th>
            <th class="px-3 sm:px-6 py-3 sm:py-4 text-left">
              <span class="text-xs font-semibold tracking-[0.12em] text-slate-500 uppercase">Role</span>
            </th>
            <th class="px-3 sm:px-6 py-3 sm:py-4 text-left hidden sm:table-cell">
              <span class="text-xs font-semibold tracking-[0.12em] text-slate-500 uppercase">Status</span>
            </th>
            <th class="px-3 sm:px-6 py-3 sm:py-4 text-right">
              <span class="text-xs font-semibold tracking-[0.12em] text-slate-500 uppercase">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(u, index) in users"
            :key="u.id"
            class="table-row group"
            :style="{ animationDelay: `${index * 40}ms` }"
          >
            <!-- Email -->
            <td class="px-3 sm:px-6 py-3 sm:py-4">
              <div class="flex items-center gap-2 sm:gap-3">
                <div class="avatar shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center">
                  <span class="text-xs font-bold text-slate-500">
                    {{ u.email?.charAt(0).toUpperCase() }}
                  </span>
                </div>
                <span class="text-xs sm:text-sm text-slate-900 font-medium truncate max-w-30 sm:max-w-50 lg:max-w-none">{{ u.email }}</span>
                <span v-if="u.id === currentUserId" class="you-badge text-xs px-1.5 sm:px-2 py-0.5 rounded-md font-medium hidden sm:inline">You</span>
              </div>
            </td>

            <!-- Role -->
            <td class="px-3 sm:px-6 py-3 sm:py-4">
              <span :class="['role-badge inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-0.5 sm:py-1 rounded-lg text-xs font-semibold', getUserTypeConfig(u.usertype).badge]">
                <span :class="['w-1.5 h-1.5 rounded-full', getUserTypeConfig(u.usertype).dot]"></span>
                {{ getUserTypeConfig(u.usertype).label }}
              </span>
            </td>

            <!-- Status (hidden on mobile) -->
            <td class="px-3 sm:px-6 py-3 sm:py-4 hidden sm:table-cell">
              <div class="flex items-center gap-2">
                <span :class="['status-dot w-1.5 h-1.5 rounded-full', u.is_active ? 'bg-emerald-400 shadow-emerald' : 'bg-slate-400']"></span>
                <span :class="['text-xs font-medium', u.is_active ? 'text-emerald-600' : 'text-slate-500']">
                  {{ u.is_active ? 'Active' : 'Inactive' }}
                </span>
              </div>
            </td>

            <!-- Actions -->
            <td class="px-3 sm:px-6 py-3 sm:py-4">
              <div class="flex items-center justify-end gap-1 sm:gap-2">
                <button
                  @click="$emit('edit', u)"
                  :disabled="u.id === currentUserId"
                  :title="u.id === currentUserId ? 'Cannot edit your own account' : 'Edit user'"
                  :class="[
                    'action-btn flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs font-semibold transition-all',
                    u.id === currentUserId
                      ? 'action-btn-disabled cursor-not-allowed'
                      : 'action-btn-edit'
                  ]"
                >
                  <Icon name="mdi:pencil" class="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  <span class="hidden sm:inline">Edit</span>
                </button>
                <button
                  @click="$emit('delete', u)"
                  :disabled="!canDelete(u.id || 0)"
                  :title="!canDelete(u.id || 0) ? 'Cannot delete your own account' : 'Delete user'"
                  :class="[
                    'action-btn flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs font-semibold transition-all',
                    canDelete(u.id || 0)
                      ? 'action-btn-delete'
                      : 'action-btn-disabled cursor-not-allowed'
                  ]"
                >
                  <Icon name="mdi:trash-can" class="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  <span class="hidden sm:inline">Delete</span>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.table-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
}
.table-head {
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
}
.table-row {
  border-bottom: 1px solid #e2e8f0;
  transition: background 0.15s ease;
  animation: rowFadeIn 0.3s ease both;
}
.table-row:last-child { border-bottom: none; }
.table-row:hover { background: #f8fafc; }

@keyframes rowFadeIn {
  from { opacity: 0; transform: translateY(4px); }
  to   { opacity: 1; transform: translateY(0); }
}

.avatar {
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
}
.you-badge {
  background: #fee2e2;
  color: #b91c1c;
  border: 1px solid #fecaca;
}
.badge-admin {
  background: #fee2e2;
  color: #991b1b;
  border: 1px solid #fecaca;
}
.badge-staff {
  background: #dbeafe;
  color: #1d4ed8;
  border: 1px solid #bfdbfe;
}
.badge-customer {
  background: #d1fae5;
  color: #065f46;
  border: 1px solid #a7f3d0;
}
.badge-default {
  background: #f1f5f9;
  color: #475569;
  border: 1px solid #e2e8f0;
}
.shadow-emerald {
  box-shadow: 0 0 6px rgba(52, 211, 153, 0.6);
}
.action-btn {
  border: 1px solid transparent;
}
.action-btn-edit {
  background: #ffffff;
  color: #1d4ed8;
  border-color: #bfdbfe;
}
.action-btn-edit:hover { background: #eff6ff; }
.action-btn-delete {
  background: #ffffff;
  color: #dc2626;
  border-color: #fecaca;
}
.action-btn-delete:hover { background: #fee2e2; }
.action-btn-disabled {
  background: #f8fafc;
  color: #94a3b8;
  border-color: #e2e8f0;
}
</style>