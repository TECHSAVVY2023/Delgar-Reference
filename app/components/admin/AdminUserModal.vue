<script setup lang="ts">
import { useAdminUserModal } from '~/composables/useAdminUserModal';

interface Props {
  isOpen: boolean;
  isEditing: boolean;
  loading: boolean;
  userData?: Record<string, any> | null;
}

interface Emits {
  (e: 'close'): void;
  (e: 'submit', data: any): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

const {
  form,
  errors,
  handleSubmit,
  handleClose,
  getFieldError,
  hasError
} = useAdminUserModal(props, emit);
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="props.isOpen"
        class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 modal-backdrop"
        @click.self="handleClose"
      >
        <div class="modal-panel w-full max-w-lg sm:max-w-xl lg:max-w-2xl max-h-[95vh] sm:max-h-[92vh] overflow-hidden flex flex-col rounded-2xl" @click.stop>

          <!-- Header -->
          <div class="modal-header px-4 sm:px-7 py-3 sm:py-5 flex items-center justify-between shrink-0">
            <div class="flex items-center gap-2 sm:gap-3">
              <div class="modal-icon w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shrink-0">
                <Icon :name="props.isEditing ? 'mdi:account-edit' : 'mdi:account-plus'" class="w-4 h-4 text-red-500" />
              </div>
              <div>
                <h2 class="text-sm sm:text-base font-bold text-slate-900 leading-tight">
                  {{ props.isEditing ? 'Edit User' : 'Add New User' }}
                </h2>
                <p class="text-xs text-slate-500 mt-0.5 hidden sm:block">
                  {{ props.isEditing ? 'Modify user role and permissions' : 'Create a new account' }}
                </p>
              </div>
            </div>
            <button
              @click="handleClose"
              :disabled="props.loading"
              class="close-btn w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center transition-all disabled:opacity-40"
            >
              <Icon name="mdi:close" class="w-4 h-4 text-slate-400" />
            </button>
          </div>

          <!-- Divider -->
          <div class="modal-divider h-px mx-4 sm:mx-7"></div>

          <!-- Form Body -->
          <form @submit.prevent="handleSubmit" class="p-4 sm:p-7 space-y-4 sm:space-y-5 overflow-y-auto custom-scroll">

            <!-- EDIT MODE -->
            <div v-if="props.isEditing" class="space-y-2">
              <div class="section-label flex items-center gap-2 mb-3 sm:mb-4">
                <Icon name="mdi:shield-account" class="w-3.5 h-3.5 text-red-400" />
                <span class="text-xs font-semibold tracking-wider text-slate-500 uppercase">Role Assignment</span>
              </div>
              <label class="field-label block text-xs sm:text-sm font-medium text-slate-700 mb-2">
                User Type <span class="text-red-500">*</span>
              </label>
              <select
                v-model="form.usertype"
                :class="['field-input w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-sm transition-all', hasError('usertype') ? 'field-error' : '']"
                :disabled="loading"
              >
                <option value="Admin">Admin</option>
                <option value="Staff">Staff</option>
                <option value="Customer">Customer</option>
              </select>
              <p v-if="hasError('usertype')" class="error-text text-xs mt-1">{{ getFieldError('usertype') }}</p>
            </div>

            <!-- CREATE MODE -->
            <template v-else>

              <!-- Section: Account -->
              <div>
                <div class="flex items-center gap-2 mb-3 sm:mb-4">
                  <Icon name="mdi:at" class="w-3.5 h-3.5 text-red-500" />
                  <span class="text-xs font-semibold tracking-wider text-slate-500 uppercase">Account Details</span>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div class="space-y-1 sm:space-y-1.5">
                    <label class="block text-xs font-semibold text-slate-400">Email <span class="text-red-400">*</span></label>
                    <input
                      v-model="form.email"
                      type="email"
                      :class="['field-input w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-sm transition-all', hasError('email') ? 'field-error' : '']"
                      :disabled="props.loading || props.isEditing"
                      placeholder="user@example.com"
                    />
                    <p v-if="hasError('email')" class="error-text text-xs">{{ getFieldError('email') }}</p>
                  </div>
                  <div class="space-y-1 sm:space-y-1.5">
                    <label class="block text-xs font-semibold text-slate-700">User Type <span class="text-red-500">*</span></label>
                    <select
                      v-model="form.usertype"
                      :class="['field-input w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-sm transition-all', hasError('usertype') ? 'field-error' : '']"
                      :disabled="loading"
                    >
                      <option value="Admin">Admin</option>
                      <option value="Staff">Staff</option>
                      <option value="Customer">Customer</option>
                    </select>
                    <p v-if="hasError('usertype')" class="error-text text-xs">{{ getFieldError('usertype') }}</p>
                  </div>
                </div>
              </div>

              <!-- Section: Password -->
              <div>
                <div class="flex items-center gap-2 mb-3 sm:mb-4">
                  <Icon name="mdi:lock-outline" class="w-3.5 h-3.5 text-red-500" />
                  <span class="text-xs font-semibold tracking-wider text-slate-500 uppercase">Security</span>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div class="space-y-1 sm:space-y-1.5">
                    <label class="block text-xs font-semibold text-slate-700">Password <span class="text-red-500">*</span></label>
                    <input
                      v-model="form.password"
                      type="password"
                      :class="['field-input w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-sm transition-all', hasError('password') ? 'field-error' : '']"
                      :disabled="loading"
                      placeholder="••••••••"
                    />
                    <p v-if="hasError('password')" class="error-text text-xs">{{ getFieldError('password') }}</p>
                  </div>
                  <div class="space-y-1 sm:space-y-1.5">
                    <label class="block text-xs font-semibold text-slate-700">Confirm Password <span class="text-red-500">*</span></label>
                    <input
                      v-model="form.confirmPassword"
                      type="password"
                      :class="['field-input w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-sm transition-all', hasError('confirmPassword') ? 'field-error' : '']"
                      :disabled="loading"
                      placeholder="••••••••"
                    />
                    <p v-if="hasError('confirmPassword')" class="error-text text-xs">{{ getFieldError('confirmPassword') }}</p>
                  </div>
                </div>
              </div>

              <!-- Section: Personal Info -->
              <div>
                <div class="flex items-center gap-2 mb-3 sm:mb-4">
                  <Icon name="mdi:account-outline" class="w-3.5 h-3.5 text-red-500" />
                  <span class="text-xs font-semibold tracking-wider text-slate-500 uppercase">Personal Information</span>
                </div>
                <!-- Name row -->
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-3 sm:mb-4">
                  <div class="space-y-1 sm:space-y-1.5">
                    <label class="block text-xs font-semibold text-slate-700">First Name <span class="text-red-500">*</span></label>
                    <input
                      v-model="form.fname"
                      type="text"
                      :class="['field-input w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-sm transition-all', hasError('fname') ? 'field-error' : '']"
                      :disabled="loading"
                      placeholder="John"
                    />
                    <p v-if="hasError('fname')" class="error-text text-xs">{{ getFieldError('fname') }}</p>
                  </div>
                  <div class="space-y-1 sm:space-y-1.5">
                    <label class="block text-xs font-semibold text-slate-400">Middle Name</label>
                    <input
                      v-model="form.mname"
                      type="text"
                      class="field-input w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-sm transition-all"
                      :disabled="loading"
                      placeholder="Optional"
                    />
                  </div>
                  <div class="space-y-1 sm:space-y-1.5">
                    <label class="block text-xs font-semibold text-slate-700">Last Name <span class="text-red-500">*</span></label>
                    <input
                      v-model="form.lname"
                      type="text"
                      :class="['field-input w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-sm transition-all', hasError('lname') ? 'field-error' : '']"
                      :disabled="loading"
                      placeholder="Doe"
                    />
                    <p v-if="hasError('lname')" class="error-text text-xs">{{ getFieldError('lname') }}</p>
                  </div>
                </div>
                <!-- Username + Age -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div class="space-y-1 sm:space-y-1.5">
                    <label class="block text-xs font-semibold text-slate-700">Username <span class="text-red-500">*</span></label>
                    <input
                      v-model="form.username"
                      type="text"
                      :class="['field-input w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-sm transition-all', hasError('username') ? 'field-error' : '']"
                      :disabled="loading"
                      placeholder="johndoe"
                    />
                    <p v-if="hasError('username')" class="error-text text-xs">{{ getFieldError('username') }}</p>
                  </div>
                  <div class="space-y-1 sm:space-y-1.5">
                    <label class="block text-xs font-semibold text-slate-700">Age <span class="text-red-500">*</span></label>
                    <input
                      v-model.number="form.age"
                      type="number"
                      min="1"
                      max="120"
                      :class="['field-input w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-sm transition-all', hasError('age') ? 'field-error' : '']"
                      :disabled="loading"
                      placeholder="25"
                    />
                    <p v-if="hasError('age')" class="error-text text-xs">{{ getFieldError('age') }}</p>
                  </div>
                </div>
              </div>

              <!-- Active toggle -->
              <div class="active-toggle flex items-center justify-between px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl">
                <div class="flex items-center gap-2 sm:gap-3">
                  <div :class="['toggle-icon w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center', form.is_active ? 'toggle-icon-on' : 'toggle-icon-off']">
                    <Icon :name="form.is_active ? 'mdi:check-circle' : 'mdi:minus-circle'" class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <div>
                    <p class="text-xs sm:text-sm font-semibold text-slate-900">Account Active</p>
                    <p class="text-xs text-slate-500 hidden sm:block">User can log in and access the system</p>
                  </div>
                </div>
                <button
                  type="button"
                  @click="form.is_active = !form.is_active"
                  :disabled="loading"
                  :class="['toggle-switch relative inline-flex h-5 w-9 sm:h-6 sm:w-11 items-center rounded-full transition-colors', form.is_active ? 'toggle-on' : 'toggle-off']"
                >
                  <span :class="['toggle-thumb inline-block h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full bg-white transition-transform', form.is_active ? 'translate-x-5 sm:translate-x-6' : 'translate-x-1']"></span>
                  <input v-model="form.is_active" type="checkbox" class="sr-only" :disabled="loading" />
                </button>
              </div>

            </template>

            <!-- Actions -->
            <div class="flex gap-2 sm:gap-3 justify-end pt-1 sm:pt-2">
              <button
                type="button"
                @click="handleClose"
                :disabled="loading"
                class="cancel-btn px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all disabled:opacity-40"
              >
                Cancel
              </button>
              <button
                type="submit"
                :disabled="loading"
                class="submit-btn flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all disabled:opacity-40"
              >
                <Icon name="mdi:loading" v-if="props.loading" class="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin" />
                <Icon name="mdi:check" v-else class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                {{ props.isEditing ? 'Update User' : 'Create User' }}
              </button>
            </div>

          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-backdrop {
  background: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(8px);
}
.modal-panel {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.12);
}
.modal-header { background: #f8fafc; }
.modal-icon {
  background: #fee2e2;
  border: 1px solid #fecaca;
}
.modal-divider { background: #e2e8f0; }
.close-btn {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
}
.close-btn:hover { background: #e2e8f0; }
.field-input {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  color: #0f172a;
  outline: none;
}
.field-input::placeholder { color: #94a3b8; }
.field-input:focus {
  border-color: #dc2626;
  background: #ffffff;
  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
}
.field-input:disabled { opacity: 0.6; cursor: not-allowed; }
.field-input option { background: #ffffff; color: #0f172a; }
.field-error {
  border-color: rgba(220, 38, 38, 0.6) !important;
  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1) !important;
}
.error-text { color: #dc2626; }
.active-toggle {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
}
.toggle-icon-on { background: #d1fae5; color: #065f46; }
.toggle-icon-off { background: #e2e8f0; color: #475569; }
.toggle-switch { cursor: pointer; }
.toggle-on { background: #dc2626; }
.toggle-off { background: #94a3b8; }
.toggle-thumb { box-shadow: 0 1px 3px rgba(0,0,0,0.08); }
.cancel-btn {
  background: #f8fafc;
  color: #475569;
  border: 1px solid #e2e8f0;
}
.cancel-btn:hover { background: #e2e8f0; color: #334155; }
.submit-btn {
  background: linear-gradient(135deg, #dc2626, #b91c1c);
  color: #fff;
  border: 1px solid rgba(220, 38, 38, 0.4);
  box-shadow: 0 4px 16px rgba(220, 38, 38, 0.3), inset 0 1px 0 rgba(255,255,255,0.1);
}
.submit-btn:hover:not(:disabled) {
  background: linear-gradient(135deg, #ef4444, #dc2626);
  box-shadow: 0 6px 24px rgba(220, 38, 38, 0.45);
  transform: translateY(-1px);
}
.custom-scroll::-webkit-scrollbar { width: 4px; }
.custom-scroll::-webkit-scrollbar-track { background: transparent; }
.custom-scroll::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.1); border-radius: 4px; }
.modal-enter-active, .modal-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.modal-enter-from, .modal-leave-to {
  opacity: 0;
  transform: scale(0.97) translateY(6px);
}
.modal-enter-to, .modal-leave-from {
  opacity: 1;
  transform: scale(1) translateY(0);
}
</style>