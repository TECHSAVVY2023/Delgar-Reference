<template>
  <section class="relative overflow-hidden bg-white py-10 sm:py-14 mb-6 sm:mb-8">

    <!-- Top + bottom rules -->
    <div class="pointer-events-none absolute inset-0" aria-hidden="true">
      <div class="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#8B0101]/25 to-transparent" />
      <div class="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
    </div>

    <!-- Premium background: full-bleed image with overlay -->
    <div class="pointer-events-none absolute inset-0" aria-hidden="true">
      <img
        src="https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=1600&q=80&auto=format&fit=crop"
        alt=""
        class="absolute inset-0 w-full h-full object-cover object-center"
      />
      <!-- Layered overlays for premium white-red feel -->
      <div class="absolute inset-0 bg-gradient-to-r from-white via-white/92 to-white/60" />
      <div class="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-white/20" />
      <!-- Crimson vignette right edge -->
      <div class="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-[#8B0101]/8 to-transparent" />
    </div>

    <div class="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        <!-- ── Left: Brand statement ── -->
        <div class="space-y-5 banner-rise-anim">
          <div class="flex items-center gap-3">
            <span class="h-px w-7 bg-[#8B0101]" />
            <span class="text-[10px] font-bold tracking-[0.3em] uppercase text-[#8B0101]">
              Delgar Frozen Products
            </span>
          </div>

          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-[1.08] tracking-tight">
            {{ title }}
          </h2>
        </div>

        <!-- ── Right: empty — background carries the visual weight ── -->
        <div class="hidden md:block" />

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  placeholder: string;
  buttonLabel: string;
}>();

const emit = defineEmits<{ subscribe: [] }>();
</script>

<style scoped>
@keyframes banner-rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.banner-rise-anim {
  animation: banner-rise 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.05s forwards;
  opacity: 0;
  transform: translateY(18px);
}
</style>