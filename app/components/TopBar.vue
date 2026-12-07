<template>
  <header class="sticky top-0 z-40 bg-brand-brown/95 backdrop-blur text-white px-4 py-3 flex items-center justify-between shadow-sm border-b border-white/10">
    <div class="flex items-center gap-2 min-w-0">
      <span class="inline-block w-2.5 h-2.5 rounded-full bg-brand-orange animate-pulse shrink-0"></span>
      <span class="text-xs font-bold tracking-tight text-amber-100 truncate">
        {{ title }}
      </span>
    </div>

    <button
      type="button"
      class="text-xs font-extrabold px-3 py-1.5 rounded-full bg-brand-orange hover:bg-brand-orange-dark text-white transition-colors cursor-pointer shrink-0 shadow-xs"
      @click="$emit('scrollToApply')"
    >
      {{ ctaText }} &gt;
    </button>
  </header>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  ctaText: string
}>()

defineEmits(['scrollToApply'])
</script>
