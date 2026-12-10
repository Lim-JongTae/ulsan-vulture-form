<template>
  <section class="border-y border-amber-300/80 divide-y divide-amber-200/80">
    <!-- Row 1: Weather / Rain Cancellation Notice -->
    <div class="px-4 py-3 bg-amber-50 flex items-center gap-3">
      <div class="w-10 h-10 rounded-full bg-brand-orange text-white flex items-center justify-center shrink-0 shadow-sm relative overflow-hidden">
        <svg viewBox="0 0 36 36" class="w-7 h-7" fill="none" aria-hidden="true">
          <!-- Animated Raindrops -->
          <line x1="11" y1="4" x2="9.5" y2="8.5" stroke="#FEF08A" stroke-width="1.8" stroke-linecap="round" class="raindrop raindrop-1" />
          <line x1="18" y1="3" x2="16.5" y2="7.5" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" class="raindrop raindrop-2" />
          <line x1="25" y1="4.5" x2="23.5" y2="9" stroke="#FEF08A" stroke-width="1.8" stroke-linecap="round" class="raindrop raindrop-3" />

          <!-- Swaying Umbrella -->
          <g class="umbrella-group">
            <path
              d="M7 20C7 13.8 11.9 9.5 18 9.5C24.1 9.5 29 13.8 29 20H7Z"
              fill="currentColor"
              fill-opacity="0.95"
            />
            <path
              d="M18 8V27.5C18 29.2 19.3 30.5 21 30.5C22.4 30.5 23.5 29.4 23.5 28"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
            />
          </g>
        </svg>
      </div>
      <div>
        <p class="text-[10px] text-brand-orange-dark font-extrabold tracking-wider leading-tight">우천 시 취소 안내</p>
        <p class="text-xs font-bold text-brand-brown leading-snug mt-0.5">
          <template v-for="(part, idx) in rainNoticeParts" :key="idx">
            <strong v-if="part.emphasis === 'danger'" class="text-red-600 font-black">{{ part.text }}</strong>
            <template v-else>{{ part.text }}</template>
          </template>
        </p>
      </div>
    </div>

    <!-- Row 2: Safety Disclaimer & Personal Insurance Recommendation -->
    <div v-if="safetyNotice" class="px-4 py-3 bg-stone-50 flex items-start gap-3">
      <div class="w-10 h-10 rounded-full bg-brand-brown text-amber-200 flex items-center justify-center shrink-0 shadow-sm mt-0.5 relative">
        <!-- Subtle Protective Pulse Ring -->
        <span class="shield-ring absolute inset-0 rounded-full border-2 border-amber-400/50 pointer-events-none"></span>

        <svg viewBox="0 0 36 36" class="w-7 h-7 relative z-10" fill="none" aria-hidden="true">
          <defs>
            <clipPath id="shield-clip">
              <path d="M18 5L29 9.2V17.4C29 24 24.3 29.5 18 31.5C11.7 29.5 7 24 7 17.4V9.2L18 5Z" />
            </clipPath>
          </defs>

          <g class="shield-group">
            <!-- Shield Body -->
            <path
              d="M18 5L29 9.2V17.4C29 24 24.3 29.5 18 31.5C11.7 29.5 7 24 7 17.4V9.2L18 5Z"
              fill="#F59E0B"
              fill-opacity="0.22"
              stroke="currentColor"
              stroke-width="2"
              stroke-linejoin="round"
            />
            <!-- Shimmer Sweep inside Shield -->
            <g clip-path="url(#shield-clip)">
              <rect
                x="-14"
                y="2"
                width="8"
                height="32"
                fill="white"
                fill-opacity="0.45"
                transform="skewX(-22)"
                class="shield-shimmer"
              />
            </g>
            <!-- Check Mark -->
            <path
              d="M13.5 18.2L16.7 21.4L23 15"
              stroke="#FDE68A"
              stroke-width="2.4"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="shield-check"
            />
          </g>
        </svg>
      </div>
      <div>
        <p class="text-[10px] text-brand-brown font-extrabold tracking-wider leading-tight">안전 및 보험 안내 (면책 고지)</p>
        <p class="text-[11px] font-medium text-stone-700 leading-relaxed mt-1">
          <template v-for="(part, idx) in safetyNoticeParts" :key="idx">
            <strong v-if="part.emphasis === 'danger'" class="text-red-600 font-extrabold">{{ part.text }}</strong>
            <strong
              v-else-if="part.emphasis === 'highlight'"
              class="text-brand-green font-extrabold bg-brand-mint px-1 py-0.5 rounded"
            >{{ part.text }}</strong>
            <template v-else>{{ part.text }}</template>
          </template>
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface TextSegment {
  text: string
  emphasis?: 'danger' | 'highlight'
}

const props = defineProps<{
  text: string
  safetyNotice?: string
}>()

function highlightSegments(
  source: string,
  rules: { pattern: string; emphasis: 'danger' | 'highlight' }[]
): TextSegment[] {
  let segments: TextSegment[] = [{ text: source }]

  for (const rule of rules) {
    const next: TextSegment[] = []
    for (const seg of segments) {
      if (seg.emphasis) {
        next.push(seg)
        continue
      }
      const split = seg.text.split(rule.pattern)
      split.forEach((chunk, idx) => {
        if (chunk) next.push({ text: chunk })
        if (idx < split.length - 1) {
          next.push({ text: rule.pattern, emphasis: rule.emphasis })
        }
      })
    }
    segments = next
  }

  return segments
}

const rainNoticeParts = computed(() =>
  highlightSegments(props.text, [{ pattern: '취소', emphasis: 'danger' }])
)

const safetyNoticeParts = computed(() =>
  props.safetyNotice
    ? highlightSegments(props.safetyNotice, [
        { pattern: '별도의 단체 보험에 가입되어 있지 않습니다', emphasis: 'danger' },
        { pattern: '주최·주관 측은 책임을 지지 않으므로', emphasis: 'danger' },
        { pattern: "'국내여행자보험'", emphasis: 'highlight' },
        { pattern: "'원데이 레저보험(단기 상해보험)'", emphasis: 'highlight' }
      ])
    : []
)
</script>

<style scoped>
/* ── Raindrops & Umbrella Animation ── */
@keyframes rain-fall {
  0% {
    transform: translate(1px, -4px);
    opacity: 0;
  }
  25% {
    opacity: 1;
  }
  85% {
    opacity: 0.9;
  }
  100% {
    transform: translate(-3px, 11px);
    opacity: 0;
  }
}

@keyframes umbrella-sway {
  0%, 100% {
    transform: rotate(-4deg);
  }
  50% {
    transform: rotate(4deg);
  }
}

.raindrop {
  animation: rain-fall 1.3s linear infinite;
}
.raindrop-1 {
  animation-delay: 0s;
}
.raindrop-2 {
  animation-delay: 0.45s;
}
.raindrop-3 {
  animation-delay: 0.85s;
}

.umbrella-group {
  transform-origin: 18px 22px;
  animation: umbrella-sway 2.8s ease-in-out infinite;
}

/* ── Shield Pulse & Shimmer Animation ── */
@keyframes shield-ring-pulse {
  0% {
    transform: scale(0.95);
    opacity: 0.65;
  }
  70% {
    transform: scale(1.18);
    opacity: 0;
  }
  100% {
    transform: scale(1.18);
    opacity: 0;
  }
}

@keyframes shield-float {
  0%, 100% {
    transform: translateY(0) scale(1);
  }
  50% {
    transform: translateY(-1px) scale(1.04);
  }
}

@keyframes shield-shimmer-sweep {
  0%, 55% {
    transform: translateX(0) skewX(-22deg);
  }
  100% {
    transform: translateX(52px) skewX(-22deg);
  }
}

.shield-ring {
  animation: shield-ring-pulse 2.4s cubic-bezier(0.2, 0.7, 0.3, 1) infinite;
}

.shield-group {
  transform-origin: 18px 18px;
  animation: shield-float 2.8s ease-in-out infinite;
}

.shield-shimmer {
  animation: shield-shimmer-sweep 2.8s ease-in-out infinite;
}
</style>
