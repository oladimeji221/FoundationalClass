<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { store } from './store.js'
import AppLogo from './components/AppLogo.vue'
import SearchModal from './components/SearchModal.vue'
import IntroSplash from './components/IntroSplash.vue'

const route = useRoute()
const progress = ref(0)
const showTop = ref(false)

const onScroll = () => {
  const h = document.documentElement
  const max = h.scrollHeight - h.clientHeight
  progress.value = max > 0 ? (h.scrollTop / max) * 100 : 0
  showTop.value = h.scrollTop > 800
}
const onKey = (e) => {
  if (e.key === '/' && !store.searchOpen && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    e.preventDefault(); store.searchOpen = true
  }
}
onMounted(() => { addEventListener('scroll', onScroll, { passive: true }); addEventListener('keydown', onKey) })
onBeforeUnmount(() => { removeEventListener('scroll', onScroll); removeEventListener('keydown', onKey) })

const font = (d) => (store.fontSize = Math.min(1.4, Math.max(0.9, store.fontSize + d)))
</script>

<template>
  <header class="topbar">
    <button v-if="route.name === 'chapter'" class="iconbtn menubtn" aria-label="Open contents" @click="store.tocOpen = true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>
    </button>
    <router-link class="brand" to="/">
      <span class="logo"><AppLogo /></span>
      <span><b>Youth Fellowship</b><small>Foundational Class Manual</small></span>
    </router-link>
    <div class="spacer"></div>
    <button class="searchbtn" aria-label="Search the manual" @click="store.searchOpen = true">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <span>Search manual</span><kbd>/</kbd>
    </button>
    <button class="iconbtn fontbtns" aria-label="Smaller text" @click="font(-0.0625)">A−</button>
    <button class="iconbtn fontbtns" aria-label="Larger text" @click="font(0.0625)">A+</button>
    <button class="iconbtn" aria-label="Toggle dark mode" @click="store.theme = store.theme === 'dark' ? 'light' : 'dark'">
      <svg v-if="store.theme === 'dark'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
      <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
    </button>
  </header>
  <div class="progress" :style="{ width: progress + '%' }"></div>

  <router-view />

  <footer>
    <div class="logo"><AppLogo /></div>
    <p class="slogan">AYO NI O, AYO REPETE</p>
    <p>Youth Fellowship · Cherubim and Seraphim Movement Church</p>
    <p>Zion (The City of God) Branch, Ojodu Circuit HQ · Surulere District</p>
    <p>26, Baale Street off Adebowale Street, Ojodu, Berger. Lagos.</p>
    <p class="small">Instagram &amp; X: @ayonioojodu · Facebook: Youthfellowshipojodu · 08060333309</p>
  </footer>

  <button class="totop" :class="{ show: showTop }" aria-label="Back to top" @click="scrollTo({ top: 0, behavior: 'smooth' })">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
  </button>

  <SearchModal />
  <IntroSplash />
</template>
