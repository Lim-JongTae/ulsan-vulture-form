<template>
  <section class="px-4 py-3 bg-brand-mint border-y border-brand-green/25 flex items-center gap-3">
    <div class="w-9 h-9 rounded-full bg-brand-green text-white flex items-center justify-center text-base shrink-0 shadow-xs">
      ⛅
    </div>
    <div>
      <p class="text-[10px] text-brand-green font-extrabold tracking-wider uppercase leading-tight">WEATHER NOTICE</p>
      <p class="text-xs font-bold text-brand-brown leading-snug mt-0.5">
        {{ text }}
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  text: string
}>()
</script>
