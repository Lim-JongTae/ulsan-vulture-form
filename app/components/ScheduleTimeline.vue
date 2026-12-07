<template>
  <section class="px-4 py-5">
    <div class="flex items-center justify-between mb-3">
      <h2 class="text-base font-extrabold text-brand-brown flex items-center gap-1.5">
        <span class="w-2 h-4 bg-brand-orange rounded-full inline-block"></span>
        탐조일정
      </h2>
      <span class="text-[11px] font-bold text-brand-brown bg-amber-100/80 px-2.5 py-0.5 rounded-full">
        {{ schedule.category }}
      </span>
    </div>

    <!-- Schedule Table Card (Poster Table Layout) -->
    <div class="bg-white rounded-2xl border border-brand-border shadow-sm overflow-hidden">
      <!-- Table Header -->
      <div class="grid grid-cols-12 bg-brand-brown text-white text-[11px] font-bold py-2.5 px-3 text-center">
        <div class="col-span-4">시간</div>
        <div class="col-span-5">행사내용</div>
        <div class="col-span-3">비고</div>
      </div>

      <!-- Table Rows -->
      <ul class="divide-y divide-stone-100 text-xs">
        <li
          v-for="(item, idx) in schedule.items"
          :key="idx"
          class="grid grid-cols-12 items-center py-3 px-3 text-center transition-colors"
          :class="item.highlight ? highlightRowClass(item.highlightColor) : 'bg-white'"
        >
          <div
            class="col-span-4 font-mono text-[11px]"
            :class="item.highlight ? highlightTimeClass(item.highlightColor) : 'text-stone-600 font-medium'"
          >
            {{ item.time }}
          </div>
          <div
            class="col-span-5 font-bold"
            :class="item.highlight ? 'text-brand-brown' : 'text-stone-800'"
          >
            {{ item.activity }}
          </div>
          <div class="col-span-3">
            <span
              v-if="item.remark"
              class="inline-block text-[11px] px-2 py-0.5 rounded-full font-semibold"
              :class="item.highlight ? highlightBadgeClass(item.highlightColor) : 'bg-stone-100 text-stone-600'"
            >
              {{ item.remark }}
            </span>
            <span v-else class="text-stone-300 text-[11px]">-</span>
          </div>
        </li>
      </ul>

      <!-- Footer Note -->
      <div class="bg-stone-50 px-3.5 py-2.5 border-t border-stone-100 text-[11px] text-stone-600 font-medium">
        * {{ schedule.note }}
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface ScheduleItem {
  time: string
  activity: string
  remark: string
  highlight: boolean
  highlightColor?: string
}

interface ScheduleData {
  category: string
  note: string
  items: ScheduleItem[]
}

defineProps<{
  schedule: ScheduleData
}>()

function highlightRowClass(color?: string): string {
  if (color === 'emerald') return 'bg-brand-mint/60'
  return 'bg-amber-50/80'
}

function highlightTimeClass(color?: string): string {
  if (color === 'emerald') return 'font-bold text-brand-green'
  return 'font-bold text-brand-orange-dark'
}

function highlightBadgeClass(color?: string): string {
  if (color === 'emerald') return 'bg-brand-green text-white'
  return 'bg-brand-orange text-white'
}
</script>
