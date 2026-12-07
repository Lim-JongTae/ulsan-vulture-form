<template>
  <section class="px-4 py-4 space-y-4">
    <!-- Location & Parking Card -->
    <div class="bg-white border border-brand-border rounded-2xl p-4 shadow-xs">
      <div class="flex items-center justify-between mb-3">
        <h3 class="font-extrabold text-brand-brown text-sm flex items-center gap-1.5">
          <span class="w-2 h-4 bg-brand-green rounded-full inline-block"></span>
          목적지 및 주차 안내
        </h3>
        <span class="text-[11px] font-bold text-brand-green bg-brand-mint px-2 py-0.5 rounded">
          태화강 삼호섬
        </span>
      </div>

      <div class="bg-brand-ivory rounded-xl p-3 border border-brand-border/80 space-y-2">
        <div class="flex items-start justify-between gap-2">
          <div>
            <p class="text-xs font-extrabold text-brand-brown">{{ destination }}</p>
            <p class="text-[11px] text-stone-600 mt-0.5">
              {{ parkingName }} : <span class="font-semibold text-stone-800">{{ parkingAddress }}</span>
            </p>
          </div>
          <button
            type="button"
            class="shrink-0 text-[11px] font-bold px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer"
            :class="copied
              ? 'bg-brand-green text-white border-brand-green'
              : 'bg-white text-brand-brown border-brand-border hover:bg-stone-50'"
            @click="copyAddress"
          >
            {{ copied ? '복사됨 ✓' : '주소 복사' }}
          </button>
        </div>

        <div class="grid grid-cols-2 gap-2 pt-1">
          <a
            :href="naverMapUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-[#03C75A] hover:opacity-95 text-white text-[11px] font-bold transition-opacity"
          >
            <span>🗺️</span>
            <span>네이버 지도</span>
          </a>
          <a
            :href="kakaoMapUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-[#FEE500] hover:opacity-95 text-[#191919] text-[11px] font-bold transition-opacity"
          >
            <span>📍</span>
            <span>카카오맵</span>
          </a>
        </div>
      </div>
    </div>

    <!-- Supplies Checklist Card -->
    <div class="bg-gradient-to-br from-amber-50/90 to-orange-50/70 border border-amber-200/80 rounded-2xl p-4 shadow-xs">
      <h3 class="font-extrabold text-brand-brown text-sm mb-2.5 flex items-center gap-1.5">
        <span>🔭</span> 참가 준비물 안내
      </h3>

      <ul class="space-y-2">
        <li
          v-for="(item, idx) in checklist"
          :key="idx"
          class="bg-white/85 rounded-xl px-3 py-2.5 border border-amber-200/60 flex items-start gap-2.5"
        >
          <span class="w-5 h-5 rounded-full bg-brand-green text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
            ✓
          </span>
          <div>
            <p class="text-xs font-extrabold text-brand-brown">{{ item.name }}</p>
            <p class="text-[11px] text-stone-600 leading-snug mt-0.5">{{ item.detail }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface ChecklistItem {
  name: string
  detail: string
}

const props = defineProps<{
  destination: string
  parkingName: string
  parkingAddress: string
  checklist: ChecklistItem[]
}>()

const copied = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | null = null

const naverMapUrl = computed(() =>
  `https://map.naver.com/p/search/${encodeURIComponent(props.parkingAddress)}`
)

const kakaoMapUrl = computed(() =>
  `https://map.kakao.com/link/search/${encodeURIComponent(props.parkingAddress)}`
)

async function copyAddress() {
  try {
    await navigator.clipboard.writeText(props.parkingAddress)
    copied.value = true
    if (copyTimer) clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copied.value = false
    }, 2200)
  } catch {
    // Fallback ignored
  }
}
</script>

