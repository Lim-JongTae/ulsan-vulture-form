import { ref, computed, onMounted, onUnmounted, unref, type Ref } from 'vue'

export type ApplicationScheduleStatus = 'UPCOMING' | 'OPEN' | 'CLOSED'

export function useApplicationSchedule(
  startDateInput: string | Ref<string>,
  endDateInput?: string | Ref<string | undefined>
) {
  const now = ref(Date.now())
  let timer: ReturnType<typeof setInterval> | null = null

  const startTime = computed(() => new Date(unref(startDateInput)).getTime())
  const endTime = computed(() => {
    const raw = endDateInput ? unref(endDateInput) : undefined
    if (!raw) return null
    const parsed = new Date(raw).getTime()
    return Number.isNaN(parsed) ? null : parsed
  })

  const status = computed<ApplicationScheduleStatus>(() => {
    if (endTime.value !== null && now.value >= endTime.value) {
      return 'CLOSED'
    }
    if (now.value < startTime.value) {
      return 'UPCOMING'
    }
    return 'OPEN'
  })

  const isUpcoming = computed(() => status.value === 'UPCOMING')
  const isOpen = computed(() => status.value === 'OPEN')
  const isClosed = computed(() => status.value === 'CLOSED')

  const remainingMs = computed(() => Math.max(0, startTime.value - now.value))
  const totalSeconds = computed(() => Math.floor(remainingMs.value / 1000))
  const days = computed(() => Math.floor(totalSeconds.value / 86400))
  const hours = computed(() => Math.floor((totalSeconds.value % 86400) / 3600))
  const minutes = computed(() => Math.floor((totalSeconds.value % 3600) / 60))
  const seconds = computed(() => totalSeconds.value % 60)

  const countdownText = computed(() => {
    if (isClosed.value) return '행사 종료'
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
    status,
    isUpcoming,
    isOpen,
    isClosed,
    days,
    hours,
    minutes,
    seconds,
    countdownText
  }
}
