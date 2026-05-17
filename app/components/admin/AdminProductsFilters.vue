<script setup lang="ts">
type ExpiredFilter = 'all' | 'expired' | 'notExpired';

const props = defineProps<{
  selectedCategory: string;
  selectedBrand: string;
  expiredFilter: ExpiredFilter;
  categories: string[];
  brands: string[];
}>();
const emit = defineEmits<{
  (event: 'update:selectedCategory', value: string): void;
  (event: 'update:selectedBrand', value: string): void;
  (event: 'update:expiredFilter', value: ExpiredFilter): void;
}>();

const onCategoryChange = (event: Event) => {
  const target = event.target as HTMLSelectElement | null;
  if (target) emit('update:selectedCategory', target.value);
};

const onBrandChange = (event: Event) => {
  const target = event.target as HTMLSelectElement | null;
  if (target) emit("update:selectedBrand", target.value);
};

const onExpiredFilterChange = (event: Event) => {
  const target = event.target as HTMLSelectElement | null;
  if (!target) return;
  emit('update:expiredFilter', target.value as ExpiredFilter);
};
</script>

<template>
  <div class="flex items-center gap-2 flex-wrap">

    <!-- Category -->
    <div class="relative flex items-center rounded-2xl border border-gray-200 bg-white hover:border-gray-300 transition-all duration-200 group overflow-hidden">
      <div class="absolute left-0 top-1/2 -translate-y-1/2 w-0.75 h-0 group-hover:h-5 bg-[#8B0101] rounded-r-full transition-all duration-300" />
      <div class="pl-3 sm:pl-4 pr-2 sm:pr-2.5 flex items-center shrink-0">
        <Icon name="mdi:tag-outline" class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 group-hover:text-[#8B0101] transition-colors duration-200" />
      </div>
      <div class="w-px h-4 bg-gray-200 shrink-0" />
      <label class="pl-2 sm:pl-2.5 text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap shrink-0 hidden sm:block">Category</label>
      <select
        :value="props.selectedCategory"
        @change="onCategoryChange"
        class="text-xs sm:text-sm font-semibold text-gray-700 bg-transparent outline-none cursor-pointer appearance-none pl-1.5 sm:pl-2 pr-6 sm:pr-7 py-2 sm:py-2.5 min-w-0"
      >
        <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
      </select>
      <Icon name="mdi:chevron-down" class="absolute right-2 sm:right-3 w-3 h-3 sm:w-3.5 sm:h-3.5 text-gray-400 pointer-events-none" />
    </div>

    <!-- Expiry Filter -->
    <div
      :class="[
        'relative flex items-center rounded-2xl border bg-white transition-all duration-200 group overflow-hidden',
        props.expiredFilter === 'expired'
          ? 'border-red-200 bg-red-50/30 ring-4 ring-red-500/5'
          : 'border-gray-200 hover:border-gray-300'
      ]"
    >
      <div
        :class="[
          'absolute left-0 top-1/2 -translate-y-1/2 w-0.75 rounded-r-full transition-all duration-300',
          props.expiredFilter === 'expired'
            ? 'h-5 bg-red-500'
            : 'h-0 group-hover:h-5 bg-[#8B0101]'
        ]"
      />
      <div class="pl-3 sm:pl-4 pr-2 sm:pr-2.5 flex items-center shrink-0">
        <Icon
          name="mdi:calendar-clock"
          :class="['w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors duration-200', props.expiredFilter === 'expired' ? 'text-red-500' : 'text-gray-400 group-hover:text-[#8B0101]']"
        />
      </div>
      <div :class="['w-px h-4 shrink-0', props.expiredFilter === 'expired' ? 'bg-red-200' : 'bg-gray-200']" />
      <label
        :class="['pl-2 sm:pl-2.5 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap shrink-0 hidden sm:block', props.expiredFilter === 'expired' ? 'text-red-400' : 'text-gray-400']"
      >Expiry</label>
      <select
        :value="props.expiredFilter"
        @change="onExpiredFilterChange"
        :class="[
          'text-xs sm:text-sm font-semibold bg-transparent outline-none cursor-pointer appearance-none pl-1.5 sm:pl-2 pr-6 sm:pr-7 py-2 sm:py-2.5 min-w-0',
          props.expiredFilter === 'expired' ? 'text-red-600' : 'text-gray-700'
        ]"
      >
        <option value="all">All</option>
        <option value="expired">Expired only</option>
        <option value="notExpired">Not expired</option>
      </select>
      <Icon
        name="mdi:chevron-down"
        :class="['absolute right-2 sm:right-3 w-3 h-3 sm:w-3.5 sm:h-3.5 pointer-events-none', props.expiredFilter === 'expired' ? 'text-red-400' : 'text-gray-400']"
      />
    </div>

  </div>
</template>