<script setup>
import { computed } from 'vue'
import { store } from '../store.js'
import { chapters, weeks, bySlug } from '../content/index.js'
import AppLogo from '../components/AppLogo.vue'

const resume = computed(() => (store.last && bySlug(store.last) ? bySlug(store.last) : null))
const doneCount = computed(() => weeks.filter((w) => store.done.includes(w.slug)).length)
const extras = chapters.filter((c) => !c.slug.startsWith('week-'))
</script>

<template>
  <section class="hero">
    <div class="inner">
      <div class="badge-logo"><AppLogo /></div>
      <span class="eyebrow">For Members · 12 Weeks</span>
      <h1>Foundational Class <em>Manual</em></h1>
      <p class="lead">Welcome to the family! This manual walks you through who we are, what we believe and how to grow as a disciple of Jesus Christ.</p>
      <div class="church">CHERUBIM AND SERAPHIM MOVEMENT CHURCH<br>ZION (THE CITY OF GOD) BRANCH, OJODU CIRCUIT HQ</div>
      <div class="addr">26, Baale Street, Ojodu, Berger. Lagos.</div>
      <div class="cta">
        <router-link v-if="resume" class="btn primary" :to="'/' + resume.slug">Continue: {{ resume.title }} →</router-link>
        <router-link v-else class="btn primary" to="/foundation-class">Start reading →</router-link>
        <router-link class="btn ghost" to="/rules">Rules &amp; scheme of work</router-link>
      </div>
    </div>
    <svg class="wave" viewBox="0 0 1440 70" preserveAspectRatio="none"><path fill="currentColor" d="M0 40c240 30 480 30 720 0s480-30 720 0v30H0z"/></svg>
  </section>

  <div class="home">
    <div class="home-head">
      <h2>Your 12-week journey</h2>
      <div class="meter" :title="doneCount + ' of 12 weeks read'">
        <div class="bar"><i :style="{ width: (doneCount / 12) * 100 + '%' }"></i></div>
        <span>{{ doneCount }} / 12 weeks read</span>
      </div>
    </div>
    <div class="weekgrid">
      <router-link v-for="w in weeks" :key="w.slug" :to="'/' + w.slug" class="wcard" :class="{ 'is-done': store.done.includes(w.slug) }">
        <div class="n">Week {{ w.num }}</div>
        <div class="t">{{ w.title }}</div>
        <span class="done">✓</span>
      </router-link>
    </div>

    <h2 class="home-sub">Also in this manual</h2>
    <div class="extras">
      <router-link v-for="c in extras" :key="c.slug" :to="'/' + c.slug" class="extra">
        <span class="num">{{ c.num }}</span>
        <span><small>{{ c.kicker }}</small>{{ c.title }}</span>
      </router-link>
    </div>
  </div>
</template>
