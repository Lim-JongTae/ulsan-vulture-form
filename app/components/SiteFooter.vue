<template>
  <footer class="px-5 py-6 bg-brand-brown text-stone-300 text-xs mt-2">
    <div class="space-y-3.5">
      <div>
        <span class="text-amber-300 font-black text-sm block mb-0.5">{{ title }}</span>
        <p class="text-[11px] italic text-stone-300/80">{{ slogan }}</p>
      </div>

      <div class="border-t border-white/10 pt-3 space-y-1.5 text-[11px]">
        <div class="flex items-center gap-2">
          <span class="text-amber-200 font-bold shrink-0">주관</span>
          <span class="text-white font-semibold">{{ host }}</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-amber-200 font-bold shrink-0">후원</span>
          <span class="text-white font-semibold">{{ sponsors.join(' · ') }}</span>
        </div>
      </div>

      <div class="border-t border-white/10 pt-3 text-[10px] text-stone-400 flex justify-between items-center">
        <span>© 2027 {{ title }}</span>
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
defineProps<{
  title: string
  slogan: string
  host: string
  sponsors: string[]
}>()

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>
