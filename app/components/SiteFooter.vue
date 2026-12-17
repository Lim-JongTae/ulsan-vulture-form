<template>
  <footer class="px-5 py-6 bg-brand-brown text-stone-300 text-xs mt-2">
    <div class="space-y-3.5">
      <div>
        <span class="text-amber-300 font-black text-sm block mb-0.5">{{ title }}</span>
        <p class="text-[11px] italic text-stone-300/80">{{ slogan }}</p>
      </div>

      <div class="border-t border-white/10 pt-3 space-y-2 text-[11px]">
        <!-- Host -->
        <div class="flex items-center gap-2">
          <span class="text-amber-200 font-bold shrink-0 w-7">주관</span>
          <div class="inline-flex items-center gap-1.5 text-white font-semibold">
            <img
              v-if="hostIcon"
              :src="hostIcon"
              :alt="host"
              class="h-4 w-auto object-contain shrink-0"
            />
            <span>{{ host }}</span>
          </div>
        </div>

        <!-- Sponsors -->
        <div class="flex items-start gap-2">
          <span class="text-amber-200 font-bold shrink-0 w-7 mt-0.5">후원</span>
          <div class="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <div
              v-for="(sponsor, idx) in sponsors"
              :key="idx"
              class="inline-flex items-center gap-1.5 text-white font-semibold"
            >
              <img
                v-if="sponsor.icon"
                :src="sponsor.icon"
                :alt="sponsor.name"
                class="h-4 w-auto object-contain shrink-0"
              />
              <span>{{ sponsor.name }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="border-t border-white/10 pt-3 text-[10px] text-stone-400 flex justify-between items-center">
        <span>© {{ title }}</span>
        <button
          type="button"
          class="text-stone-300 hover:text-white underline cursor-pointer"
          @click="scrollToTop"
        >
          맨 위로 ↑
        </button>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
interface SponsorItem {
  name: string
  icon?: string
}

defineProps<{
  title: string
  slogan: string
  host: string
  hostIcon?: string
  sponsors: SponsorItem[]
}>()

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>
