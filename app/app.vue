<template>
  <div class="min-h-screen bg-page-bg antialiased relative">
    <!-- Mobile Container Wrapper -->
    <div class="mobile-container flex flex-col pb-24">
      <!-- TopBar -->
      <TopBar
        :title="eventData.title"
        :cta-text="eventData.application.ctaText"
        :start-date="eventData.application.startDate"
        :start-date-short-label="eventData.application.startDateShortLabel"
        :end-date="eventData.application.endDate"
        @scroll-to-apply="scrollToApply"
      />

      <main class="flex-1">
        <!-- HeroBanner -->
        <HeroBanner
          :year="eventData.year"
          :title="eventData.title"
          :slogan="eventData.slogan"
          :poster-image="eventData.posterImage"
          :sponsors-banner-image="eventData.sponsorsBannerImage"
          :period-badge="eventData.periodBadge"
          :description="eventData.heroDescription"
          :date-range="eventData.overview.dateRange"
          :frequency="eventData.overview.frequency"
          :destination="eventData.overview.destination"
          :parking-name="eventData.overview.parkingName"
          :supplies="eventData.overview.supplies"
          @open-poster="showPosterModal = true"
        />

        <!-- NoticeBanner -->
        <NoticeBanner
          :text="eventData.noticeText"
          :safety-notice="eventData.safetyNotice"
        />

        <!-- ProgramFeatures -->
        <ProgramFeatures :features="eventData.programFeatures" />

        <!-- ScheduleTimeline -->
        <ScheduleTimeline :schedule="eventData.schedule" />

        <!-- LocationAndChecklist -->
        <LocationAndChecklist
          :destination="eventData.overview.destination"
          :parking-name="eventData.overview.parkingName"
          :parking-address="eventData.overview.parkingAddress"
          :checklist="eventData.checklist"
        />

        <!-- BandApplication -->
        <BandApplication
          :platform="eventData.application.platform"
          :band-name="eventData.application.bandName"
          :band-url="eventData.application.bandUrl"
          :google-form-url="eventData.application.googleFormUrl"
          :google-form-direct-url="eventData.application.googleFormDirectUrl"
          :start-date="eventData.application.startDate"
          :start-date-label="eventData.application.startDateLabel"
          :end-date="eventData.application.endDate"
          :closed-title="eventData.application.closedTitle"
          :closed-message="eventData.application.closedMessage"
          :cta-text="eventData.application.ctaText"
          :steps="eventData.application.steps"
          @open-poster="showPosterModal = true"
        />

        <!-- SiteFooter -->
        <SiteFooter
          :title="eventData.title"
          :slogan="eventData.slogan"
          :host="eventData.credits.host"
          :host-icon="eventData.credits.hostIcon"
          :sponsors="eventData.credits.sponsors"
        />
      </main>

      <!-- FloatingCTA -->
      <FloatingCTA
        :platform="eventData.application.platform"
        :band-name="eventData.application.bandName"
        :cta-text="eventData.application.ctaText"
        :start-date="eventData.application.startDate"
        :start-date-label="eventData.application.startDateLabel"
        :end-date="eventData.application.endDate"
        @scroll-to-apply="scrollToApply"
      />

      <!-- Poster Lightbox Modal -->
      <Teleport to="body">
        <div
          v-if="showPosterModal"
          class="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          @click.self="showPosterModal = false"
        >
          <div class="relative max-w-md w-full">
            <button
              type="button"
              class="absolute -top-10 right-0 text-white/90 hover:text-white text-xs font-bold px-3 py-1.5 rounded-full bg-white/15 border border-white/25 cursor-pointer"
              @click="showPosterModal = false"
            >
              닫기 ✕
            </button>
            <img
              :src="eventData.posterImage"
              :alt="eventData.title"
              class="w-full max-h-[82vh] object-contain rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </Teleport>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import eventDataJson from '~/data/event.json'

const eventData = ref(eventDataJson)
const showPosterModal = ref(false)

function scrollToApply() {
  const el = document.getElementById('apply-section')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

useSeoMeta({
  title: eventDataJson.title,
  description: `${eventDataJson.slogan} · ${eventDataJson.overview.dateRange} (${eventDataJson.overview.frequency}) ${eventDataJson.overview.destination}에서 열리는 ${eventDataJson.title} 안내 및 참가신청`,
  ogTitle: eventDataJson.title,
  ogDescription: `${eventDataJson.overview.dateRange} · ${eventDataJson.overview.frequency} · ${eventDataJson.overview.destination} · ${eventDataJson.application.platform} ${eventDataJson.application.bandName}`,
  ogImage: eventDataJson.posterImage,
  ogType: 'website',
  ogSiteName: eventDataJson.title,
  twitterCard: 'summary_large_image',
  twitterTitle: eventDataJson.title,
  twitterDescription: `${eventDataJson.overview.dateRange} · ${eventDataJson.overview.destination}`,
  twitterImage: eventDataJson.posterImage
})
</script>
