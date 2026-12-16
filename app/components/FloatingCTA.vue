<template>
  <aside class="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none px-4 pb-3">
    <div class="w-full max-w-[440px] pointer-events-auto">
      <button
        type="button"
        class="flex items-center justify-between w-full bg-brand-brown/95 text-white p-3 rounded-2xl shadow-2xl border border-white/15 backdrop-blur active:scale-[0.98] transition-transform cursor-pointer text-left"
        @click="$emit('scrollToApply')"
      >
        <template v-if="isClosed">
          <div class="flex items-center gap-2.5 pl-1 min-w-0">
            <span class="text-base shrink-0">🎉</span>
            <div class="min-w-0">
              <p class="text-[10px] text-emerald-300 font-bold leading-none">감사합니다 · 행사 마감</p>
              <p class="text-xs font-black text-white mt-1 leading-none truncate">성황리에 종료되었습니다</p>
            </div>
          </div>
          <span class="bg-brand-green hover:bg-brand-lightgreen text-white font-bold text-xs px-3 py-2 rounded-xl shadow shrink-0">
            종료 안내
          </span>
        </template>

        <template v-else-if="isUpcoming">
          <div class="flex items-center gap-2.5 pl-1 min-w-0">
            <span class="text-sm shrink-0">🔒</span>
            <div class="min-w-0">
              <p class="text-[10px] text-amber-300 font-bold leading-none">{{ startDateLabel }} 접수 오픈</p>
              <p class="text-xs font-extrabold text-stone-100 mt-1 leading-none font-mono truncate">
                남은시간 {{ countdownText }}
              </p>
            </div>
          </div>
          <span class="bg-stone-700 text-amber-300 font-bold text-xs px-3 py-2 rounded-xl border border-stone-600 shrink-0">
            오픈 대기 중
          </span>
        </template>

        <template v-else>
          <div class="flex items-center gap-2.5 pl-1 min-w-0">
            <span class="relative flex h-2.5 w-2.5 shrink-0">
              <span class="animate-gentle-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-orange"></span>
            </span>
            <div class="min-w-0">
              <p class="text-[10px] text-amber-200 font-bold leading-none">{{ platform }} · {{ bandName }}</p>
              <p class="text-xs font-black text-white mt-1 leading-none truncate">온라인 참가 신청서 작성</p>
            </div>
          </div>
          <span class="bg-brand-orange hover:bg-brand-orange-dark text-white font-black text-xs px-3.5 py-2 rounded-xl shadow shrink-0">
            {{ ctaText }} &gt;
          </span>
        </template>
      </button>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { toRef } from 'vue'
import { useApplicationSchedule } from '~/composables/useApplicationSchedule'

const props = defineProps<{
  platform: string
  bandName: string
  ctaText: string
  startDate: string
  startDateLabel: string
  endDate?: string
}>()

defineEmits(['scrollToApply'])

const { isUpcoming, isClosed, countdownText } = useApplicationSchedule(
  toRef(props, 'startDate'),
  toRef(props, 'endDate')
)
</script>
