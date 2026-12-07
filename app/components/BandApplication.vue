<template>
  <section id="apply-section" class="px-4 py-5 scroll-mt-14">
    <div class="bg-white rounded-2xl p-4 border border-brand-border shadow-md relative">
      <!-- Header -->
      <div class="border-b border-stone-100 pb-3.5 mb-4">
        <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-mint text-brand-green text-[11px] font-bold mb-2">
          <span class="w-2 h-2 rounded-full bg-brand-green animate-pulse"></span>
          <span>온라인 참가 신청서 실시간 접수</span>
        </div>

        <h2 class="text-lg font-black text-brand-brown">
          2027년 울산독수리학교 참가 신청
        </h2>
        <p class="text-xs text-stone-500 mt-0.5">
          아래 신청서를 작성해 제출하시면 바로 접수가 완료됩니다.
        </p>

        <!-- Naver Band Community & Invite Code Card -->
        <div class="mt-3 p-3 rounded-xl bg-brand-mint/60 border border-brand-green/20 space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="w-9 h-9 rounded-xl bg-brand-band text-white flex items-center justify-center font-black text-lg shadow-xs shrink-0">
                b
              </div>
              <div class="min-w-0">
                <p class="text-[10px] font-bold text-brand-green leading-none">{{ platform }} 공식 커뮤니티</p>
                <p class="text-xs font-black text-brand-brown mt-1 leading-none truncate">{{ bandName }}</p>
              </div>
            </div>
            <a
              :href="bandUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="text-[11px] font-bold px-2.5 py-1.5 rounded-lg bg-brand-green hover:bg-brand-lightgreen text-white shrink-0 transition-colors"
            >
              초대장 열기 &gt;
            </a>
          </div>

          <div class="flex items-center justify-between gap-2 bg-white/90 rounded-lg px-3 py-2 border border-brand-green/20">
            <div class="text-[11px]">
              <span class="text-stone-500 font-medium mr-1.5">초대 코드</span>
              <span class="font-mono font-black text-brand-brown tracking-wider text-xs">{{ bandInviteCode }}</span>
            </div>
            <button
              type="button"
              class="text-[11px] font-bold px-2.5 py-1 rounded-md border transition-colors cursor-pointer shrink-0"
              :class="codeCopied
                ? 'bg-brand-green text-white border-brand-green'
                : 'bg-brand-ivory text-brand-brown border-brand-border hover:bg-stone-100'"
              @click="copyInviteCode"
            >
              {{ codeCopied ? '복사됨 ✓' : '코드 복사' }}
            </button>
          </div>
          <p class="text-[10px] text-stone-600 leading-snug">
            💡 네이버밴드 앱 → <b>초대 코드 입력</b>에서 위 코드(<b class="text-brand-brown">{{ bandInviteCode }}</b>)를 입력해 가입하세요.
          </p>
        </div>
      </div>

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
        @mouseenter="handleFormInteraction"
        @touchstart="handleFormInteraction"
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
          width="100%"
          :height="iframeHeight"
          frameborder="0"
          marginheight="0"
          marginwidth="0"
          class="w-full border-0 transition-opacity duration-300"
          :class="isLoading ? 'opacity-0' : 'opacity-100'"
          @load="onIframeLoad"
        >
          로딩 중...
        </iframe>
      </div>

      <!-- Direct Fallback Link -->
      <div class="mt-3 flex flex-col gap-2">
        <a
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
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps<{
  platform: string
  bandName: string
  bandInviteCode: string
  bandUrl: string
  googleFormUrl: string
  googleFormDirectUrl: string
  ctaText: string
  steps: string[]
}>()

defineEmits(['openPoster'])

const codeCopied = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | null = null

async function copyInviteCode() {
  try {
    await navigator.clipboard.writeText(props.bandInviteCode)
    codeCopied.value = true
    if (copyTimer) clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      codeCopied.value = false
    }, 2200)
  } catch {
    // Fallback ignored
  }
}

const isLoading = ref(true)
const iframeHeight = ref(1100)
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

function handleFormInteraction() {
  if (!isLoading.value && loadCount.value === 1 && !showToast.value) {
    triggerToast("제출 버튼 클릭 후 '응답이 기록되었습니다' 문구가 나올 때까지 잠시 기다려 주세요.", 'info', 6000)
  }
}

function onIframeLoad() {
  isLoading.value = false
  loadCount.value++

  if (loadCount.value >= 2) {
    triggerToast('울산독수리학교 참가 신청이 정상적으로 제출되었습니다!', 'success', 8000)
  }
}

function handleWindowBlur() {
  if (document.activeElement?.tagName === 'IFRAME' && loadCount.value === 1) {
    triggerToast('신청서 작성 중... 제출 후 완료 메시지가 뜰 때까지 창을 닫지 마세요.', 'info', 5500)
  }
}

onMounted(() => {
  window.addEventListener('blur', handleWindowBlur)
})

onUnmounted(() => {
  window.removeEventListener('blur', handleWindowBlur)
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
