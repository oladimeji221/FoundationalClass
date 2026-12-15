<script setup>
import { computed, watch, nextTick, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { store, toggleDone } from '../store.js'
import { chapters, bySlug } from '../content/index.js'

const route = useRoute()
const chapter = computed(() => bySlug(route.params.slug))
const index = computed(() => chapters.indexOf(chapter.value))
const prev = computed(() => chapters[index.value - 1])
const next = computed(() => chapters[index.value + 1])
const isWeek = computed(() => chapter.value.slug.startsWith('week-'))
const done = computed(() => store.done.includes(chapter.value.slug))

// Remember position; when arriving from search, scroll to and flash the first match.
const afterRender = async () => {
  store.last = chapter.value.slug
  store.tocOpen = false
  document.title = `${chapter.value.title} · Foundational Class Manual`
  const term = (route.query.q || '').toString().toLowerCase()
  if (!term) return
  await nextTick()
  const blocks = document.querySelectorAll('.chapter-body p, .chapter-body li, .chapter-body td, .chapter-body h3, .chapter-body h4, .chapter-body .fact, .chapter-body summary')
  const hit = [...blocks].find((b) => b.textContent.toLowerCase().includes(term))
  if (hit) {
    const det = hit.closest('details'); if (det) det.open = true
    hit.scrollIntoView({ behavior: 'smooth', block: 'center' })
    hit.classList.remove('flash'); void hit.offsetWidth; hit.classList.add('flash')
  }
}
onMounted(afterRender)
watch(() => route.fullPath, afterRender)
</script>

<template>
  <div class="layout">
    <aside class="toc" :class="{ open: store.tocOpen }">
      <h4>Contents</h4>
      <ol>
        <li v-for="c in chapters" :key="c.slug">
          <router-link :to="'/' + c.slug" :class="{ active: c.slug === chapter.slug, done: store.done.includes(c.slug) }">
            <span class="num">{{ c.num }}</span><span>{{ c.title }}</span>
          </router-link>
        </li>
      </ol>
      <div class="tools">
        <router-link class="iconbtn" to="/" title="Home" aria-label="Home"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-8 9 8M5 10v10h14V10"/></svg></router-link>
        <button class="iconbtn" title="Print / save as PDF" aria-label="Print" @click="print()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9V3h12v6M6 18H4v-7h16v7h-2M8 14h8v7H8z"/></svg></button>
      </div>
    </aside>
    <div class="scrim" :class="{ open: store.tocOpen }" @click="store.tocOpen = false"></div>

    <main>
      <article class="chapter" :key="chapter.slug">
        <div class="chap-head">
          <span class="chap-kicker">{{ chapter.kicker }}</span>
          <h2>{{ chapter.fullTitle || chapter.title }}</h2>
          <div v-if="chapter.chips" class="chips">
            <span v-for="[k, v] in chapter.chips" :key="k" class="chip"><b>{{ k }}</b> {{ v }}</span>
          </div>
        </div>
        <div class="chapter-body" v-html="chapter.html"></div>

        <div class="chap-foot">
          <router-link v-if="prev" class="navbtn" :to="'/' + prev.slug">← <span><small>Previous</small>{{ prev.title }}</span></router-link>
          <span v-else></span>
          <button v-if="isWeek" class="markdone" :class="{ on: done }" @click="toggleDone(chapter.slug)">{{ done ? '✓ Completed' : '✓ Mark as read' }}</button>
          <router-link v-if="next" class="navbtn right" :to="'/' + next.slug"><span><small>Next</small>{{ next.title }}</span> →</router-link>
        </div>
      </article>
    </main>
  </div>
</template>
