import { ref, computed, onMounted, onUnmounted, unref, type Ref } from 'vue'

export function useApplicationSchedule(startDateInput: string | Ref<string>) {
  const now = ref(Date.now())
  let timer: ReturnType<typeof setInterval> | null = null

  const targetTime = computed(() => new Date(unref(startDateInput)).getTime())
  const remainingMs = computed(() => Math.max(0, targetTime.value - now.value))

  const isUpcoming = computed(() => remainingMs.value > 0)
  const isOpen = computed(() => !isUpcoming.value)

  const totalSeconds = computed(() => Math.floor(remainingMs.value / 1000))
  const days = computed(() => Math.floor(totalSeconds.value / 86400))
  const hours = computed(() => Math.floor((totalSeconds.value % 86400) / 3600))
  const minutes = computed(() => Math.floor((totalSeconds.value % 3600) / 60))
  const seconds = computed(() => totalSeconds.value % 60)

  const countdownText = computed(() => {
    if (isOpen.value) return '접수 진행 중'
    const hh = String(hours.value).padStart(2, '0')
    const mm = String(minutes.value).padStart(2, '0')
    const ss = String(seconds.value).padStart(2, '0')
    if (days.value > 0) {
      return `${days.value}일 ${hh}:${mm}:${ss}`
    }
    return `${hh}:${mm}:${ss}`
  })

  onMounted(() => {
    now.value = Date.now()
    timer = setInterval(() => {
      now.value = Date.now()
    }, 1000)
  })

  onUnmounted(() => {
    if (timer) clearInterval(timer)
  })

  return {
    isUpcoming,
    isOpen,
    days,
    hours,
    minutes,
    seconds,
    countdownText
  }
}

