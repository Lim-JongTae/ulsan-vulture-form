<template>
  <section id="apply-section" class="px-4 py-5 scroll-mt-14">
    <div class="bg-white rounded-2xl p-4 border border-brand-border shadow-md relative">
      <!-- Header -->
      <div class="border-b border-stone-100 pb-3.5 mb-4">
        <div
          class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold mb-2"
          :class="isUpcoming
            ? 'bg-amber-50 text-amber-900 border border-amber-200'
            : 'bg-brand-mint text-brand-green'"
        >
          <span
            class="w-2 h-2 rounded-full animate-pulse"
            :class="isUpcoming ? 'bg-brand-orange' : 'bg-brand-green'"
          ></span>
          <span>{{ isUpcoming ? `${startDateLabel} 접수 오픈 예정` : '온라인 참가 신청서 실시간 접수' }}</span>
        </div>

        <h2 class="text-lg font-black text-brand-brown">
          2027년 울산독수리학교 참가 신청
        </h2>
        <p class="text-xs text-stone-500 mt-0.5">
          {{ isUpcoming
            ? `${startDateLabel}부터 온라인 참가 신청서를 작성하실 수 있습니다.`
            : '아래 신청서를 작성해 제출하시면 바로 접수가 완료됩니다.' }}
        </p>

        <!-- Naver Band Community Banner -->
        <a
          :href="bandUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-3 flex items-center justify-between gap-2.5 p-2.5 rounded-xl bg-brand-mint/60 hover:bg-brand-mint border border-brand-green/20 transition-colors"
        >
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="w-9 h-9 rounded-xl bg-brand-band text-white flex items-center justify-center font-black text-lg shadow-xs shrink-0">
              b
            </div>
            <div class="min-w-0">
              <p class="text-[10px] font-bold text-brand-green leading-none">{{ platform }} 공식 커뮤니티</p>
              <p class="text-xs font-black text-brand-brown mt-1 leading-none truncate">{{ bandName }}</p>
            </div>
          </div>
          <span class="text-[11px] font-bold px-2.5 py-1.5 rounded-lg bg-brand-green text-white shrink-0">
            초대장 열기 &gt;
          </span>
        </a>
      </div>

      <!-- Case 1: UPCOMING (Before startDate) -->
      <div v-if="isUpcoming" class="py-7 px-4 text-center bg-brand-ivory rounded-xl border border-brand-border">
        <div class="w-14 h-14 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center mx-auto mb-3 shadow-inner text-2xl">
          🔒
        </div>
        <h3 class="text-base font-black text-brand-brown mb-1">
          아직 참가 접수 기간이 아닙니다
        </h3>
        <p class="text-xs text-stone-600 mb-4 leading-relaxed">
          <b class="text-brand-brown">{{ startDateLabel }}</b>부터 온라인 신청서 작성이 시작됩니다.<br />
          오픈 시각이 되면 신청서가 자동으로 열립니다.
        </p>

        <!-- Countdown Display -->
        <div class="inline-flex items-center justify-center gap-2 bg-brand-brown text-white px-5 py-3 rounded-xl shadow-md mb-2">
          <div class="text-center min-w-[36px]">
            <span class="block text-lg font-black text-amber-300 leading-none">{{ days }}</span>
            <span class="text-[10px] text-stone-300">일</span>
          </div>
          <span class="text-amber-300 font-bold text-sm">:</span>
          <div class="text-center min-w-[32px]">
            <span class="block text-lg font-black text-amber-300 leading-none">{{ String(hours).padStart(2, '0') }}</span>
            <span class="text-[10px] text-stone-300">시간</span>
          </div>
          <span class="text-amber-300 font-bold text-sm">:</span>
          <div class="text-center min-w-[32px]">
            <span class="block text-lg font-black text-amber-300 leading-none">{{ String(minutes).padStart(2, '0') }}</span>
            <span class="text-[10px] text-stone-300">분</span>
          </div>
          <span class="text-amber-300 font-bold text-sm">:</span>
          <div class="text-center min-w-[32px]">
            <span class="block text-lg font-black text-amber-300 leading-none">{{ String(seconds).padStart(2, '0') }}</span>
            <span class="text-[10px] text-stone-300">초</span>
          </div>
        </div>

        <p class="text-[11px] text-amber-900 bg-amber-50 border border-amber-200/80 rounded-lg p-2.5 mt-4 max-w-sm mx-auto font-medium leading-relaxed">
          💡 {{ startDateLabel }} 정각이 되면 새로고침 없이도 신청서가 자동으로 활성화됩니다.
        </p>
      </div>

      <!-- Case 2: OPEN (Google Form iframe) -->
      <template v-else>
        <!-- Submission Notice Banner -->
        <div class="mb-3 px-3 py-2 bg-amber-50 border border-amber-200/70 rounded-xl flex items-start gap-2 text-xs text-amber-950">
          <span class="text-sm shrink-0">⏳</span>
          <p class="leading-relaxed text-[11px]">
            <span class="font-bold">접수 안내:</span> 폼 하단의 <b>[제출]</b> 버튼을 누른 뒤
            <span class="underline underline-offset-2 font-semibold">'응답이 기록되었습니다'</span>
            메시지가 표시될 때까지 잠시 기다려 주세요.
          </p>
        </div>

        <!-- Google Form iframe Container -->
        <div
          class="relative w-full overflow-hidden rounded-xl border border-stone-200/80 bg-stone-50"
          :style="{ height: `${Math.round(iframeHeight * iframeScale)}px` }"
        >
          <div
            v-if="isLoading"
            class="absolute inset-0 flex flex-col items-center justify-center bg-stone-50 z-10 min-h-[320px]"
          >
            <div class="w-8 h-8 border-3 border-brand-green/30 border-t-brand-green rounded-full animate-spin mb-3"></div>
            <p class="text-xs text-stone-500">참가 신청서를 불러오는 중...</p>
          </div>

          <iframe
            :src="googleFormUrl"
            :height="iframeHeight"
            frameborder="0"
            marginheight="0"
            marginwidth="0"
            class="border-0 transition-opacity duration-300 origin-top-left block"
            :style="{
              width: `${(100 / iframeScale).toFixed(2)}%`,
              transform: `scale(${iframeScale})`
            }"
            :class="isLoading ? 'opacity-0' : 'opacity-100'"
            @load="onIframeLoad"
          >
            로딩 중...
          </iframe>
        </div>
      </template>

      <!-- Action Buttons -->
      <div class="mt-3 flex flex-col gap-2">
        <a
          v-if="!isUpcoming"
          :href="googleFormDirectUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="w-full py-3 px-4 rounded-xl bg-brand-orange hover:bg-brand-orange-dark text-white font-black text-sm shadow-sm flex items-center justify-center gap-1.5 transition-colors"
        >
          <span>새 창에서 {{ ctaText }}</span>
          <span>&gt;</span>
        </a>

        <button
          type="button"
          class="w-full py-2.5 px-3 rounded-xl bg-brand-ivory hover:bg-stone-100 text-brand-brown border border-brand-border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          @click="$emit('openPoster')"
        >
          <span>🖼️</span>
          <span>2027년 울산독수리학교 공식 포스터 원본 보기</span>
        </button>
      </div>
    </div>

    <!-- Bottom Toast Alert -->
    <Transition name="toast-slide">
      <div
        v-if="showToast"
        class="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm px-4 py-3 rounded-2xl shadow-xl border flex items-center gap-3 backdrop-blur-md transition-all duration-300"
        :class="toastType === 'success'
          ? 'bg-brand-green/95 text-white border-emerald-400/30'
          : 'bg-brand-brown/95 text-white border-white/15'"
      >
        <div
          class="shrink-0 flex items-center justify-center w-7 h-7 rounded-full"
          :class="toastType === 'success' ? 'bg-white/20 text-white' : 'bg-brand-orange/25 text-amber-300'"
        >
          <span v-if="toastType === 'info'" class="text-sm animate-spin">⏳</span>
          <span v-else class="text-sm">✅</span>
        </div>
        <div class="flex-1 text-xs leading-snug">
          <p class="font-bold text-sm mb-0.5">{{ toastType === 'info' ? '접수 처리 안내' : '신청서 제출 완료!' }}</p>
          <p class="text-stone-200">{{ toastText }}</p>
        </div>
        <button
          type="button"
          class="shrink-0 text-stone-300 hover:text-white text-xs p-1 cursor-pointer"
          @click="showToast = false"
        >
          ✕
        </button>
      </div>
    </Transition>
  </section>
</template>

<script setup lang="ts">
import { ref, toRef, onUnmounted } from 'vue'
import { useApplicationSchedule } from '~/composables/useApplicationSchedule'

const props = defineProps<{
  platform: string
  bandName: string
  bandUrl: string
  googleFormUrl: string
  googleFormDirectUrl: string
  startDate: string
  startDateLabel: string
  ctaText: string
  steps: string[]
}>()

defineEmits(['openPoster'])

const { isUpcoming, days, hours, minutes, seconds } = useApplicationSchedule(toRef(props, 'startDate'))

const isLoading = ref(true)
const iframeHeight = ref(1200)
const iframeScale = 0.86
const loadCount = ref(0)

const showToast = ref(false)
const toastText = ref('')
const toastType = ref<'info' | 'success'>('info')
let toastTimer: ReturnType<typeof setTimeout> | null = null

function triggerToast(text: string, type: 'info' | 'success' = 'info', duration = 6000) {
  toastText.value = text
  toastType.value = type
  showToast.value = true

  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    showToast.value = false
  }, duration)
}

function onIframeLoad() {
  isLoading.value = false
  loadCount.value++

  if (loadCount.value >= 2) {
    triggerToast('울산독수리학교 참가 신청이 정상적으로 제출되었습니다!', 'success', 8000)
  }
}

onUnmounted(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>

<style scoped>
.border-3 {
  border-width: 3px;
}

.toast-slide-enter-active,
.toast-slide-leave-active {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.toast-slide-enter-from,
.toast-slide-leave-to {
  opacity: 0;
  transform: translate(-50%, 1rem);
}
</style>
