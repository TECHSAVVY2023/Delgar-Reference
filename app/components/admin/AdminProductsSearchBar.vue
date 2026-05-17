<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps<{ modelValue: string }>();
const emit = defineEmits<{ (event: 'update:modelValue', value: string): void }>();

const isFocused = ref(false);

const onInput = (event: Event) => {
  const target = event.target as HTMLInputElement | null;
  if (target) emit("update:modelValue", target.value);
};

const onClear = () => emit("update:modelValue", "");
</script>

<template>
  <div
    :class="[
      'relative flex items-center rounded-2xl border transition-all duration-200',
      isFocused
        ? 'bg-white border-[#8B0101]/30 ring-4 ring-[#8B0101]/6'
        : 'bg-white border-gray-200 hover:border-gray-300'
    ]"
  >
    <!-- Left accent bar -->
    <div
      :class="[
        'absolute left-0 top-1/2 -translate-y-1/2 w-0.75 rounded-r-full transition-all duration-300',
        isFocused ? 'h-6 bg-[#8B0101]' : 'h-0 bg-transparent'
      ]"
    />

    <!-- Search icon -->
    <div class="pl-3 sm:pl-4 pr-2 sm:pr-2.5 flex items-center shrink-0">
      <Icon
        name="mdi:magnify"
        :class="['w-4 h-4 transition-all duration-200', isFocused ? 'text-[#8B0101]' : 'text-gray-400']"
      />
    </div>

    <!-- Divider -->
    <div :class="['w-px h-4 shrink-0 transition-colors duration-200', isFocused ? 'bg-[#8B0101]/20' : 'bg-gray-200']" />

    <!-- Input -->
    <input
      :value="props.modelValue"
      @input="onInput"
      @focus="isFocused = true"
      @blur="isFocused = false"
      type="text"
      placeholder="Search products…"
      class="flex-1 bg-transparent outline-none text-xs sm:text-sm text-gray-700 placeholder:text-gray-400 font-medium px-2 sm:px-3 py-2.5 sm:py-3 min-w-0"
    />

    <!-- Clear button -->
    <Transition
      enter-active-class="transition-all duration-150"
      enter-from-class="opacity-0 scale-75"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition-all duration-100"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-75"
    >
      <button
        v-if="props.modelValue"
        @click="onClear"
        class="mr-2 sm:mr-3 w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center rounded-full bg-gray-100 hover:bg-red-50 text-gray-400 hover:text-[#8B0101] transition-all duration-150 shrink-0"
      >
        <Icon name="mdi:close" class="w-2.5 h-2.5 sm:w-3 sm:h-3" />
      </button>
    </Transition>

    <!-- Character count badge -->
    <Transition
      enter-active-class="transition-all duration-150"
      enter-from-class="opacity-0 scale-75"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition-all duration-100"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-75"
    >
      <span
        v-if="props.modelValue && isFocused"
        class="mr-2 sm:mr-3 text-[10px] font-bold text-gray-300 shrink-0 tabular-nums hidden sm:inline"
      >
        {{ props.modelValue.length }}
      </span>
    </Transition>

    <!-- Keyboard shortcut hint -->
    <Transition
      enter-active-class="transition-all duration-200"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-all duration-150"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <kbd
        v-if="!props.modelValue && !isFocused"
        class="mr-3 sm:mr-3.5 inline-flex items-center gap-0.5 px-1 sm:px-1.5 py-0.5 text-[10px] font-semibold text-gray-300 bg-gray-50 border border-gray-200 rounded-md shrink-0 hidden sm:inline-flex"
      >
        ⌘K
      </kbd>
    </Transition>
  </div>
</template>