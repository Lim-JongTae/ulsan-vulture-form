<template>
  <header class="sticky top-0 z-40 bg-brand-brown/95 backdrop-blur-sm text-white px-4 py-3 flex items-center justify-between shadow-sm border-b border-white/10">
    <div class="flex items-center gap-2 min-w-0">
      <span
        class="inline-block w-2.5 h-2.5 rounded-full shrink-0"
        :class="isClosed ? 'bg-emerald-400' : 'bg-brand-orange animate-pulse'"
      ></span>
      <span class="text-xs font-bold tracking-tight text-amber-100 truncate">
        {{ title }}
      </span>
    </div>

    <button
      type="button"
      class="text-xs font-extrabold px-3 py-1.5 rounded-full transition-colors cursor-pointer shrink-0 shadow-xs flex items-center gap-1"
      :class="buttonClass"
      @click="$emit('scrollToApply')"
    >
      <template v-if="isClosed">
        <span>🎉</span>
        <span>성황리 종료</span>
      </template>
      <template v-else-if="isUpcoming">
        <span>🔒</span>
        <span>{{ startDateShortLabel }}</span>
      </template>
      <template v-else>
        <span>{{ ctaText }} &gt;</span>
      </template>
    </button>
  </header>
</template>

<script setup lang="ts">
import { computed, toRef } from 'vue'
import { useApplicationSchedule } from '~/composables/useApplicationSchedule'

const props = defineProps<{
  title: string
  ctaText: string
  startDate: string
  startDateShortLabel: string
  endDate?: string
}>()

defineEmits(['scrollToApply'])

const { isUpcoming, isClosed } = useApplicationSchedule(
  toRef(props, 'startDate'),
  toRef(props, 'endDate')
)

const buttonClass = computed(() => {
  if (isClosed.value) return 'bg-brand-green/90 hover:bg-brand-green text-white border border-emerald-300/30'
  if (isUpcoming.value) return 'bg-stone-800 hover:bg-stone-700 text-amber-300 border border-amber-400/35'
  return 'bg-brand-orange hover:bg-brand-orange-dark text-white'
})
</script>
