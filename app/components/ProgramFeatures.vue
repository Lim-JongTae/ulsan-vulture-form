<template>
  <section class="px-4 pt-6 pb-2">
    <div class="flex items-center justify-between mb-3">
      <h2 class="text-base font-extrabold text-brand-brown flex items-center gap-1.5">
        <span class="w-2 h-4 bg-brand-green rounded-full inline-block"></span>
        주요 탐조 프로그램
      </h2>
      <span class="text-[11px] font-bold text-brand-green bg-brand-mint px-2 py-0.5 rounded">
        매주 수·토 오전 10시
      </span>
    </div>

    <div class="space-y-3">
      <div
        v-for="(feature, idx) in features"
        :key="idx"
        class="bg-white p-3.5 rounded-xl border border-brand-border shadow-xs flex items-start gap-3"
      >
        <div
          class="p-2 rounded-lg text-lg shrink-0"
          :class="iconBgClass(feature.iconBg)"
        >
          {{ feature.icon }}
        </div>
        <div class="text-xs">
          <h3 class="font-extrabold text-brand-brown mb-0.5">{{ feature.title }}</h3>
          <p class="text-stone-600 leading-relaxed text-[11px]">
            {{ feature.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Feature {
  icon: string
  iconBg: string
  title: string
  description: string
}

defineProps<{
  features: Feature[]
}>()

function iconBgClass(bg: string): string {
  const map: Record<string, string> = {
    emerald: 'bg-brand-mint text-brand-green',
    amber: 'bg-amber-50 text-amber-800',
    orange: 'bg-orange-50 text-orange-800'
  }
  return map[bg] || 'bg-stone-50 text-stone-800'
}
</script>
