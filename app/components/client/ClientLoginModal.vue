<script setup lang="ts">
import { useClientLoginModalLogic } from '~/composables/useClientLoginModalLogic';

const props = defineProps<{
  modelValue: boolean;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
  success: [];
}>();

const { openRegister, loginWithGoogle, loginWithMicrosoft, close } = useClientLoginModalLogic(props, emit);
</script>

<template>
  <Teleport to="body">
    <Transition
      appear
      enter-active-class="transition-opacity duration-[280ms] ease-out"
      leave-active-class="transition-opacity duration-[280ms] ease-out"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div
        v-if="modelValue"
        class="fixed inset-0 z-100 flex items-center justify-center p-4"
        style="background: rgba(0,0,0,0.55); backdrop-filter: blur(6px);"
        @click.self="close"
      >
        <Transition
          appear
          enter-active-class="transition-[transform,opacity] duration-350 ease-[cubic-bezier(0.16,1,0.3,1)]"
          leave-active-class="transition-[transform,opacity] duration-[220ms] ease-[cubic-bezier(0.4,0,1,1)]"
          enter-from-class="opacity-0 translate-y-[18px] scale-[0.97]"
          leave-to-class="opacity-0 translate-y-[10px] scale-[0.98]"
        >
          <div
            v-if="modelValue"
            class="relative w-full max-w-4xl rounded-3xl overflow-hidden bg-white shadow-2xl shadow-black/20 flex flex-col md:flex-row"
            role="dialog"
            aria-modal="true"
            aria-label="Login"
          >

            <!-- ── Close button ──────────────────────────────── -->
            <button
              type="button"
              class="absolute right-4 top-4 z-20 w-8 h-8 flex items-center justify-center rounded-full bg-white/90 border border-gray-100 shadow-sm text-gray-400 hover:text-[#8B0101] hover:border-[#8B0101]/20 transition-all duration-200"
              aria-label="Close"
              @click="close"
            >
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            <!-- ── Left: Form panel ──────────────────────────── -->
            <div class="relative flex flex-col justify-center gap-8 px-8 py-12 sm:px-12 md:w-[45%]">

              <!-- Logo + Brand -->
              <div class="flex flex-col items-center gap-4">
               
                <div class="text-center">
                  <p class="lg:text-3xl text-lg font-extrabold text-[#8B0101] tracking-loose leading-none uppercase">Delgar</p>
                  <p class="text-xs text-gray-400 uppercase tracking-widest font-medium mt-0.5">Frozen Products</p>
                </div>
              </div>

              <!-- Heading -->
              <div class="text-center">
                <h2 class="text-2xl font-extrabold text-gray-900 tracking-tight mb-1">Welcome back</h2>
                <p class="text-sm text-gray-400">Sign in to continue to your account</p>
              </div>

              <!-- SSO buttons -->
              <div class="flex flex-col gap-3">
                <!-- Google button -->
                <button
                  type="button"
                  class="group w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-gray-700 hover:border-[#8B0101]/40 hover:text-[#8B0101] hover:shadow-md hover:shadow-red-900/10 transition-all duration-200 active:scale-[0.98]"
                  @click="loginWithGoogle()"
                >
                  <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Continue with Google
                </button>

                <!-- Microsoft button -->
                <button
                  type="button"
                  class="group w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-gray-700 hover:border-[#00A4EF]/40 hover:text-[#00A4EF] hover:shadow-md hover:shadow-blue-900/10 transition-all duration-200 active:scale-[0.98]"
                  @click="loginWithMicrosoft()"
                >
                  <svg class="w-4 h-4 shrink-0" viewBox="0 0 23 23">
                    <path fill="#f3f3f3" d="M0 0h23v23H0z"/>
                    <path fill="#f35325" d="M1 1h10v10H1z"/>
                    <path fill="#81bc06" d="M12 1h10v10H12z"/>
                    <path fill="#05a6f0" d="M1 12h10v10H1z"/>
                    <path fill="#ffba08" d="M12 12h10v10H12z"/>
                  </svg>
                  Continue with Microsoft
                </button>
              </div>


              

              <!-- Copyright -->
              <p class="text-center text-[10px] text-gray-300">
                © {{ new Date().getFullYear() }} Delgar Frozen Products. All rights reserved.
              </p>
            </div>

            <!-- ── Right: Visual panel ──────────────────────── -->
            <div class="relative hidden md:flex flex-1 items-center justify-center bg-[#8B0101] overflow-hidden">

              <!-- Background layers -->
              <div class="absolute inset-0 pointer-events-none">
                <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.12),transparent_55%)]" />
                <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(0,0,0,0.18),transparent_55%)]" />
                <div
                  class="absolute inset-0 opacity-[0.07]"
                  style="background-image: radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px); background-size: 24px 24px;"
                />
              </div>

              <!-- Left bleed wedge -->
              <div
                class="absolute left-0 top-0 bottom-0 w-8 bg-white"
                style="clip-path: polygon(0 0, 100% 8%, 100% 92%, 0 100%);"
              />

              <!-- Floating rings -->
              <div class="absolute top-10 right-10 w-32 h-32 rounded-full border border-white/10 animate-[ring-pulse_4s_ease-in-out_infinite]" />
              <div class="absolute bottom-10 left-16 w-20 h-20 rounded-full border border-white/10 animate-[ring-pulse_4s_ease-in-out_infinite]" style="animation-delay: 1s;" />
              <div class="absolute top-1/2 right-6 w-10 h-10 rounded-full border border-white/15 animate-[ring-pulse_4s_ease-in-out_infinite]" style="animation-delay: 0.5s;" />

              <!-- Main image -->
              <div class="relative z-10 flex flex-col items-center gap-6">

                <!-- Outer halo rings -->
                <div class="relative">
                  <div class="absolute -inset-5 rounded-full border border-white/15" />
                  <div class="absolute -inset-10 rounded-full border border-white/8" />

                  <div class="w-52 h-52 lg:w-64 lg:h-64 overflow-hidden  animate-[float_5s_ease-in-out_infinite]">
                    <img
                      src="https://fpstorage.sgp1.cdn.digitaloceanspaces.com/www.delgar.store/logo/Delgars%20Logo.png"
                      alt="Delgar Frozen Products"
                      class="w-full h-full object-contain"
                    />
                  </div>
                </div>

                <!-- Tag line -->
                <div class="flex flex-col items-center gap-2">
                  <p class="text-white/90 text-sm font-bold tracking-wide">Premium Frozen Products</p>
                  <!-- Dot indicators -->
                  <div class="flex gap-1.5">
                    <span class="w-1 h-1 rounded-full bg-white/40" />
                    <span class="w-4 h-1 rounded-full bg-white/80" />
                    <span class="w-1 h-1 rounded-full bg-white/40" />
                  </div>
                </div>

              </div>
            </div>

          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-10px); }
}
@keyframes ring-pulse {
  0%, 100% { opacity: 0.4; transform: scale(1); }
  50%       { opacity: 0.8; transform: scale(1.05); }
}
</style>