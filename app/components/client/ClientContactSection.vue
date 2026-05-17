<template>
  <section id="contact" class="relative overflow-hidden bg-white py-24 md:py-32">

    <!-- Ambient background -->
    <div class="pointer-events-none absolute inset-0">
      <div class="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#8B0101]/5 blur-[100px]" />
      <div class="absolute bottom-0 -left-16 w-72 h-72 rounded-full bg-[#8B0101]/4 blur-[80px]" />
      <div class="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#8B0101]/20 to-transparent" />
      <div
        class="absolute inset-0 opacity-[0.025]"
        style="background-image: radial-gradient(circle, #8B0101 0.75px, transparent 0.75px); background-size: 28px 28px;"
      />
    </div>

    <div class="relative lg:w-9/12 px-10 mx-auto">

      <!-- Section label -->
      <div class="contact-animate contact-1 flex items-center gap-3 mb-14">
        <span class="h-px w-8 bg-[#8B0101]" />
        <span class="text-[10px] font-bold tracking-[0.3em] uppercase text-[#8B0101]">Get In Touch</span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-start">

        <!-- ── Left: Map + info ── -->
        <div class="contact-animate contact-2 space-y-6">
          <div>
            <h2 class="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight mb-4">
              {{ leftTitle }}
            </h2>
            <p class="text-gray-400 text-base leading-relaxed">{{ leftSubtitle }}</p>
          </div>

          <!-- Map frame -->
          <div class="group relative overflow-hidden shadow-xl shadow-gray-200/80">
            <!-- Corner accents -->
            <div class="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-[#8B0101] z-10 pointer-events-none" />
            <div class="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-[#8B0101] z-10 pointer-events-none" />
            <iframe
              :src="`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=17&output=embed`"
              width="100%"
              height="380"
              style="border: 0; display: block;"
              allowfullscreen
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              title="Delgar Frozen Products location"
              class="transition-transform duration-700 group-hover:scale-[1.02]"
            />
          </div>
        </div>

        <!-- ── Right: Form ── -->
        <div class="contact-animate contact-3">
          <h2 class="text-3xl md:text-4xl font-extrabold text-[#8B0101] leading-tight tracking-tight mb-3">
            {{ rightTitle }}
          </h2>
          <p class="text-gray-400 text-base leading-relaxed mb-10">{{ rightSubtitle }}</p>

          <!-- Success banner -->
          <Transition name="slide-down">
            <div
              v-if="isSubmitSuccess"
              class="mb-8 flex items-center gap-3 p-4 bg-green-50 border border-green-200 text-green-700 text-sm"
              role="alert"
            >
              <svg class="w-5 h-5 shrink-0 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Thank you! Your message has been sent successfully.
            </div>
          </Transition>

          <form class="space-y-6" @submit.prevent="handleSubmit">

            <!-- Name row -->
            <div class="grid grid-cols-2 gap-4">
              <div class="field-group">
                <input
                  v-model="formData.firstName"
                  type="text"
                  :placeholder="formPlaceholders.firstName"
                  :class="fieldClass(!!formErrors.firstName)"
                  aria-label="First name"
                  :aria-invalid="!!formErrors.firstName"
                />
                <span class="field-line" :class="formErrors.firstName ? 'bg-red-400' : 'bg-[#8B0101]'" />
                <p v-if="formErrors.firstName" class="mt-1.5 text-xs text-red-500">{{ formErrors.firstName }}</p>
              </div>
              <div class="field-group">
                <input
                  v-model="formData.lastName"
                  type="text"
                  :placeholder="formPlaceholders.lastName"
                  :class="fieldClass(!!formErrors.lastName)"
                  aria-label="Last name"
                  :aria-invalid="!!formErrors.lastName"
                />
                <span class="field-line" :class="formErrors.lastName ? 'bg-red-400' : 'bg-[#8B0101]'" />
                <p v-if="formErrors.lastName" class="mt-1.5 text-xs text-red-500">{{ formErrors.lastName }}</p>
              </div>
            </div>

            <!-- Email -->
            <div class="field-group">
              <input
                v-model="formData.email"
                type="email"
                :placeholder="formPlaceholders.email"
                :class="[fieldClass(!!formErrors.email), 'w-full']"
                aria-label="Email address"
                :aria-invalid="!!formErrors.email"
              />
              <span class="field-line" :class="formErrors.email ? 'bg-red-400' : 'bg-[#8B0101]'" />
              <p v-if="formErrors.email" class="mt-1.5 text-xs text-red-500">{{ formErrors.email }}</p>
            </div>

            <!-- Phone -->
            <div class="field-group">
              <input
                v-model="formData.phone"
                type="tel"
                :placeholder="formPlaceholders.phone"
                :class="[fieldClass(!!formErrors.phone), 'w-full']"
                aria-label="Phone number"
                :aria-invalid="!!formErrors.phone"
              />
              <span class="field-line" :class="formErrors.phone ? 'bg-red-400' : 'bg-[#8B0101]'" />
              <p v-if="formErrors.phone" class="mt-1.5 text-xs text-red-500">{{ formErrors.phone }}</p>
            </div>

            <!-- Subject chips -->
            <fieldset class="border-t border-gray-100 pt-6">
              <p class="text-xs font-bold tracking-[0.2em] uppercase text-gray-400 mb-4">Select Subject</p>
              <div class="flex flex-wrap gap-2">
                <label
                  v-for="subj in subjects"
                  :key="subj"
                  class="cursor-pointer"
                >
                  <input
                    v-model="formData.subject"
                    type="radio"
                    name="subject"
                    :value="subj"
                    class="sr-only"
                  />
                  <span
                    :class="[
                      'inline-block px-4 py-1.5 rounded-none text-sm font-semibold border transition-all duration-200',
                      formData.subject === subj
                        ? 'bg-[#8B0101] text-white border-[#8B0101] shadow-md shadow-[#8B0101]/20'
                        : 'bg-white text-gray-500 border-gray-200 hover:border-[#8B0101]/40 hover:text-[#8B0101]'
                    ]"
                  >
                    {{ subj }}
                  </span>
                </label>
              </div>
            </fieldset>

            <!-- Message -->
            <div class="field-group">
              <textarea
                v-model="formData.message"
                :placeholder="formPlaceholders.message"
                rows="4"
                :class="[fieldClass(!!formErrors.message), 'w-full resize-none']"
                aria-label="Message"
                :aria-invalid="!!formErrors.message"
              />
              <span class="field-line" :class="formErrors.message ? 'bg-red-400' : 'bg-[#8B0101]'" />
              <p v-if="formErrors.message" class="mt-1.5 text-xs text-red-500">{{ formErrors.message }}</p>
            </div>

            <!-- Submit -->
            <button
              type="submit"
              class="group relative w-full py-4 bg-[#8B0101] text-white font-bold tracking-wide overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#8B0101]/30 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
              disabled
            >
              <!-- Shine sweep -->
              <span class="absolute inset-0 -translate-x-full skew-x-[-15deg] bg-gradient-to-r from-transparent via-white/15 to-transparent group-hover:translate-x-[250%] transition-transform duration-600 pointer-events-none" />
              <!-- Hover bg -->
              <span class="absolute inset-0 bg-[#6B0001] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <span class="relative z-10 flex items-center justify-center gap-2">
                <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
                {{ sendButtonLabel }} (Coming Soon)
              </span>
            </button>

          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useClientContactSection } from '~/composables/useClientContactSection';

const props = defineProps<{
  leftTitle: string;
  leftSubtitle: string;
  mapQuery: string;
  rightTitle: string;
  rightSubtitle: string;
  formPlaceholders: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    message: string;
  };
  subjectLabel: string;
  subjects: string[];
  sendButtonLabel: string;
}>();

const emit = defineEmits<{ send: [data: any] }>();

const {
  formData,
  formErrors,
  isSubmitting,
  isSubmitSuccess,
  fieldClass,
  handleSubmit
} = useClientContactSection(props, emit);
</script>

<style scoped>
/* Staggered entrance */
.contact-animate {
  opacity: 0;
  transform: translateY(22px);
  animation: contact-rise 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
.contact-1 { animation-delay: 0.05s; }
.contact-2 { animation-delay: 0.12s; }
.contact-3 { animation-delay: 0.20s; }

@keyframes contact-rise {
  to { opacity: 1; transform: translateY(0); }
}

/* Underline input fields */
.field-group {
  position: relative;
}
.field-group input,
.field-group textarea {
  border-bottom: 1.5px solid #e5e7eb;
}
.field-group input:focus,
.field-group textarea:focus {
  border-bottom-color: transparent;
}

/* Animated underline on focus */
.field-line {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 2px;
  width: 0;
  transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
  border-radius: 2px;
}
.field-group:focus-within .field-line {
  width: 100%;
}

/* Success banner slide-down */
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>