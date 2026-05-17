<script setup lang="ts">
import { computed, ref } from "vue";
import { useRoute } from "#app";
import { useLandingData } from "~/composables/useLandingData";
import { useToast } from "~/composables/useToast";

const route = useRoute();
const { footer } = useLandingData();
const { info: toastInfo } = useToast();

const newsletterEmail = ref("");
const isNewsletterSubmitting = ref(false);

const handleNewsletterSubscribe = async () => {
  if (!newsletterEmail.value.trim() || !newsletterEmail.value.includes("@")) {
    toastInfo("Please enter a valid email");
    return;
  }
  isNewsletterSubmitting.value = true;
  try {
    // TODO: Connect to actual newsletter API
    toastInfo(`Subscribed: ${newsletterEmail.value}`);
    newsletterEmail.value = "";
  } finally {
    isNewsletterSubmitting.value = false;
  }
};

const isLandingPage = computed(
  () => route.path === "/client/landing" || route.path === "/"
);

const currentYear = computed(() => new Date().getFullYear());

function linkTo(link: { href: string }) {
  if (!link.href.startsWith("#")) return link.href;
  return isLandingPage.value ? link.href : `/client/landing${link.href}`;
}
</script>

<template>
  <footer class="relative bg-[#8B0101] text-white overflow-hidden">

    <!-- Subtle texture layer -->
    <div class="absolute inset-0 opacity-[0.04] pointer-events-none"
      style="background-image: radial-gradient(circle at 1px 1px, white 1px, transparent 0); background-size: 28px 28px;" />

    <!-- Decorative top edge line -->
    <div class="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-red-300/40 to-transparent" />

    <!-- Main content -->
    <div class="relative lg:w-9/12 px-10 mx-auto pt-14 pb-8">

      <!-- ── Top grid ─────────────────────────────────────────── -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16 mb-12">

        <!-- Contact -->
        <div class="flex flex-col gap-5">
          <div>
            <p class="text-[10px] font-bold tracking-[0.2em] uppercase text-red-300 mb-1">Get in touch</p>
            <h3 class="text-lg font-extrabold text-white tracking-tight">{{ footer.reachTitle }}</h3>
          </div>
          <ul class="flex flex-col gap-3">
            <li class="flex items-start gap-3 group">
              <span class="mt-0.5 shrink-0 w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors duration-200">
                <Icon name="mdi:phone" class="w-4 h-4 text-red-200" />
              </span>
              <span class="text-sm text-red-100 leading-relaxed pt-1.5">{{ footer.phone }}</span>
            </li>
            <li class="flex items-start gap-3 group">
              <span class="mt-0.5 shrink-0 w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors duration-200">
                <Icon name="mdi:email" class="w-4 h-4 text-red-200" />
              </span>
              <span class="text-sm text-red-100 leading-relaxed pt-1.5">{{ footer.email }}</span>
            </li>
            <li class="flex items-start gap-3 group">
              <span class="mt-0.5 shrink-0 w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors duration-200">
                <Icon name="mdi:map-marker" class="w-4 h-4 text-red-200" />
              </span>
              <span class="text-sm text-red-100 leading-relaxed pt-1.5">{{ footer.address }}</span>
            </li>
          </ul>
        </div>

        <!-- Company links -->
        <div class="flex flex-col gap-5">
          <div>
            <p class="text-[10px] font-bold tracking-[0.2em] uppercase text-red-300 mb-1">Navigate</p>
            <h3 class="text-lg font-extrabold text-white tracking-tight">{{ footer.companyTitle }}</h3>
          </div>
          <ul class="flex flex-col gap-2">
            <li v-for="link in footer.companyLinks" :key="link.href">
              <NuxtLink
                :to="linkTo(link)"
                class="footer-link group inline-flex items-center gap-2 text-sm text-red-100 hover:text-white transition-colors duration-200 py-0.5"
              >
                <span class="w-0 group-hover:w-3 overflow-hidden transition-all duration-200 ease-out">
                  <span class="block w-3 h-px bg-white" />
                </span>
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Newsletter -->
        <div class="flex flex-col gap-5 sm:col-span-2 lg:col-span-1">
          <div>
            <p class="text-[10px] font-bold tracking-[0.2em] uppercase text-red-300 mb-1">Stay updated</p>
            <h3 class="text-lg font-extrabold text-white tracking-tight">{{ footer.newsletterTitle }}</h3>
          </div>

          <div class="rounded-2xl bg-black/20 border border-white/10 p-4 flex flex-col gap-3 backdrop-blur-sm">
            <p class="text-xs text-red-200 leading-relaxed">{{ footer.newsletterNote }}</p>

            <div class="relative">
              <input
                v-model="newsletterEmail"
                type="email"
                :placeholder="footer.newsletterPlaceholder"
                class="w-full px-4 py-2.5 pr-12 rounded-xl bg-white/10 border border-white/15 text-white placeholder-red-300/60 text-sm outline-none focus:bg-white/15 focus:border-white/35 transition-all duration-200"
                :disabled="isNewsletterSubmitting"
                @keydown.enter="handleNewsletterSubscribe"
              />
              <Icon name="mdi:email-outline" class="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-red-300/60 pointer-events-none" />
            </div>

            <button
              type="button"
              class="w-full py-2.5 rounded-xl bg-white text-[#8B0101] text-sm font-extrabold tracking-wide uppercase transition-all duration-200 hover:bg-red-50 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-black/20"
              disabled
            >
              {{ footer.newsletterButton }} (Coming Soon)
            </button>
          </div>
        </div>

      </div>

      <!-- ── Divider ────────────────────────────────────────────── -->
      <div class="h-px bg-linear-to-r from-transparent via-red-400/30 to-transparent mb-6" />

      <!-- ── Bottom bar ─────────────────────────────────────────── -->
      <div class="flex flex-col sm:flex-row items-center justify-between gap-3">
        <p class="text-xs text-red-300/80 text-center sm:text-left">© {{ currentYear }} {{ footer.copyright }}</p>
        <div class="flex items-center gap-1.5">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span class="text-[11px] text-red-300/70 font-medium">Ongoing Updates</span>
        </div>
      </div>

    </div>
  </footer>
</template>

<style scoped>
.footer-link span span {
  display: block;
}
</style>