// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: {
        lang: 'ko'
      },
      title: '2027년 울산독수리학교',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Living in Harmony with Nature 2030 · 2027년 1월 2일(토)~2월 27일(토) 매주 수·토 오전 10시 태화강 삼호섬에서 열리는 울산독수리학교 안내 및 참가신청'
        },

        // Open Graph / KakaoTalk
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: '2027년 울산독수리학교' },
        {
          property: 'og:description',
          content: '2027년 1월 2일(토)~2월 27일(토) 총 16회 매주 수·토 오전 10시 · 태화강 삼호섬 · 네이버밴드 날아라 울산독수리 참가신청'
        },
        { property: 'og:image', content: '/poster.jpg' },
        { property: 'og:site_name', content: '2027년 울산독수리학교' },
        { property: 'og:locale', content: 'ko_KR' },

        // Twitter Card
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: '2027년 울산독수리학교' },
        {
          name: 'twitter:description',
          content: '2027년 1월 2일(토)~2월 27일(토) 총 16회 매주 수·토 오전 10시 · 태화강 삼호섬'
        },
        { name: 'twitter:image', content: '/poster.jpg' }
      ],
      link: [
        {
          rel: 'stylesheet',
          href: 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css'
        }
      ]
    }
  }
})
