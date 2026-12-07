<template>
  <section class="relative overflow-hidden bg-brand-brown text-white">
    <!-- Top Host & Sponsors Logo Strip -->
    <div
      v-if="sponsorsBannerImage"
      class="bg-[#341f15] border-b border-white/10 px-4 py-2 flex items-center justify-center"
    >
      <img
        :src="sponsorsBannerImage"
        alt="주관 (사)녹색에너지촉진시민포럼 · 후원 울산광역시, HYUNDAI"
        class="w-full max-w-[390px] h-auto object-contain"
      />
    </div>

    <!-- Hero Visual (Poster top artwork crop) -->
    <div class="relative h-72 w-full overflow-hidden">
      <img
        :src="posterImage"
        :alt="title"
        class="w-full h-full object-cover object-top animate-ken-burns"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-brand-brown via-brand-brown/35 to-black/15 pointer-events-none"></div>

      <!-- Top Left Badge -->
      <div class="absolute top-3 left-4">
        <span class="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-brand-brown/75 text-amber-200 badge-blur border border-amber-200/30 shadow-md">
          <span class="w-2 h-2 rounded-full bg-brand-orange animate-ping mr-1.5"></span>
          {{ slogan }}
        </span>
      </div>

      <!-- Top Right Poster Modal Trigger -->
      <button
        type="button"
        class="absolute top-3 right-4 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-black/55 hover:bg-black/75 text-white badge-blur border border-white/25 transition-colors cursor-pointer"
        @click="$emit('openPoster')"
      >
        <span>🖼️</span>
        <span>포스터 보기</span>
      </button>
    </div>

    <!-- Hero Content -->
    <div class="px-5 pt-1 pb-6 relative -mt-10">
      <div class="inline-block bg-brand-green text-white font-extrabold text-[11px] px-3 py-1 rounded-md shadow-sm tracking-wide mb-2.5 border border-white/15">
        {{ periodBadge }}
      </div>

      <h1 class="text-3xl font-black leading-tight tracking-tight text-white mb-1.5">
        <span class="text-amber-200 text-lg font-extrabold block mb-0.5">{{ year }}</span>
        울산<span class="text-[#8ad45f]">독수리</span>학교
      </h1>

      <p class="text-[11px] italic tracking-wider text-amber-200/90 font-medium mb-3">
        — {{ slogan }} —
      </p>

      <p class="text-xs text-stone-200 leading-relaxed font-normal">
        {{ description }}
      </p>

      <!-- Core Info Summary Cards -->
      <div class="space-y-2 mt-4 text-xs">
        <div class="bg-white/10 rounded-xl p-3 border border-white/15 flex items-start gap-2.5">
          <span class="text-base leading-none mt-0.5">🗓</span>
          <div>
            <span class="block text-amber-300 font-bold text-[11px] mb-0.5">운영 기간 및 시간</span>
            <p class="text-white font-bold text-xs leading-snug">{{ dateRange }}</p>
            <p class="text-stone-200 text-[11px] mt-0.5">{{ frequency }}</p>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <div class="bg-white/10 rounded-xl p-3 border border-white/15">
            <span class="block text-amber-300 font-bold text-[11px] mb-0.5">🚩 목적지</span>
            <p class="text-white font-bold text-xs">{{ destination }}</p>
            <p class="text-stone-300 text-[10px] mt-0.5 leading-snug">{{ parkingName }}</p>
          </div>

          <div class="bg-white/10 rounded-xl p-3 border border-white/15">
            <span class="block text-amber-300 font-bold text-[11px] mb-0.5">🔭 준비물</span>
            <p class="text-white font-bold text-xs leading-snug">{{ supplies.join(', ') }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Host & Sponsors Logo Strip -->
    <div
      v-if="sponsorsBannerImage"
      class="bg-[#341f15] border-t border-white/10 px-4 py-2.5 flex items-center justify-center"
    >
      <img
        :src="sponsorsBannerImage"
        alt="주관 (사)녹색에너지촉진시민포럼 · 후원 울산광역시, HYUNDAI"
        class="w-full max-w-[390px] h-auto object-contain"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  year: string
  title: string
  slogan: string
  posterImage: string
  sponsorsBannerImage?: string
  periodBadge: string
  description: string
  dateRange: string
  frequency: string
  destination: string
  parkingName: string
  supplies: string[]
}>()

defineEmits(['openPoster'])
</script>
