<script setup>
import { computed } from 'vue'
import { store, greetingName } from '../store.js'
import { chapters, weeks, bySlug } from '../content/index.js'
import AppLogo from '../components/AppLogo.vue'

const doneCount = computed(() => weeks.filter((w) => store.done.includes(w.slug)).length)
const allDone = computed(() => doneCount.value === weeks.length)
const extras = chapters.filter((c) => !c.slug.startsWith('week-'))
const hello = computed(() => greetingName())

// The single most useful next action for this reader.
const nextStep = computed(() => {
  if (allDone.value) return { label: 'You did it!', title: 'Read the Parting Shot', note: 'A final word, prayer and blessing for you.', to: '/parting-shot' }
  if (!store.last && !doneCount.value) return { label: 'Start here', title: 'Welcome to the Foundation Class', note: 'Why this class exists and what it will do for you · 2 min read', to: '/foundation-class' }
  const w = weeks.find((x) => !store.done.includes(x.slug))
  return { label: `Next lesson · Week ${w.num}`, title: w.fullTitle || w.title, note: `${doneCount.value} of 12 weeks completed · keep going!`, to: '/' + w.slug }
})
const ring = computed(() => 2 * Math.PI * 34 * (1 - doneCount.value / 12))

const steps = [
  { n: 1, t: 'Read the welcome & rules', d: 'Know what is expected: 80% attendance, and your Bible, notepad and biro at every class.', to: '/rules' },
  { n: 2, t: 'Come to class every Sunday', d: 'Join preservice prayer by 7:30am. The class runs for 12 weeks with your teachers.', to: '/contact' },
  { n: 3, t: 'Read each week here', d: 'Go over the lesson before or after class, then tap “Mark as read” to track your progress.', to: '/week-1' },
  { n: 4, t: 'Revise & take the exam', d: 'Week 11 is revision and Week 12 is the examination. Then find your band and a unit to serve in.', to: '/week-11' },
]
const gains = [
  { i: 'M3 21h18M5 21V10l7-5 7 5v11M12 2v3M10.5 3.5h3M10 21v-5h4v5', t: 'Our story', d: 'How C&S Movement Church began, our Baba Aladuras, district and circuit.', to: '/week-1' },
  { i: 'M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-3 2.7-5 6-5s6 2 6 5M14.5 15.2c.5-.1 1-.2 1.5-.2 3.3 0 6 2 6 5', t: 'Your new family', d: 'The Shepherd-in-Council, bands for your age group, units and annual programs.', to: '/week-2' },
  { i: 'M2 5c3-1.5 7-1.5 10 1 3-2.5 7-2.5 10-1v14c-3-1.5-7-1.5-10 1-3-2.5-7-2.5-10-1zM12 6v14', t: 'What we believe', d: 'Our Christian faith, discipleship, and the church as a community and house of God.', to: '/week-3' },
  { i: 'M12 2v20M6 8h12', t: 'Salvation & baptism', d: 'Spirit, soul and body: the full package of salvation, and why baptism matters.', to: '/week-4' },
  { i: 'M3 14c4 0 7-2 9-6 1 3 1 6-1 8l8-4c0 5-4 8-9 8-3 0-5-1-7-3M12 8c0-3 2-5 5-5 0 3-2 5-5 5', t: 'The Holy Spirit', d: 'The Spirit within, the Spirit upon, His fruit and His gifts in your life.', to: '/week-7' },
  { i: 'M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z', t: 'A place to serve', d: 'Choir, media, drama, welfare, evangelism and more: discover where you fit.', to: '/week-2' },
]
const stats = [
  { v: '12', l: 'weeks of teaching' },
  { v: '10', l: 'life-changing lessons' },
  { v: '16', l: 'units to serve in' },
  { v: '84+', l: 'branches in our district' },
]
</script>

<template>
  <section class="hero">
    <div class="inner">
      <div class="badge-logo"><AppLogo /></div>
      <span class="eyebrow">{{ hello ? `Welcome, ${hello}` : 'For Members · 12 Weeks' }}</span>
      <h1>Foundational Class <em>Manual</em></h1>
      <p class="lead">Welcome to the family! This manual walks you through who we are, what we believe and how to grow as a disciple of Jesus Christ.</p>
      <div class="church">CHERUBIM AND SERAPHIM MOVEMENT CHURCH<br>ZION (THE CITY OF GOD) BRANCH, OJODU CIRCUIT HQ</div>
      <div class="addr">26, Baale Street, Ojodu, Berger. Lagos.</div>
    </div>
    <svg class="wave" viewBox="0 0 1440 70" preserveAspectRatio="none"><path fill="currentColor" d="M0 40c240 30 480 30 720 0s480-30 720 0v30H0z"/></svg>
  </section>

  <div class="home">
    <!-- Next step -->
    <router-link :to="nextStep.to" class="nextstep" :class="{ celebrate: allDone }">
      <div class="ns-ring" :title="doneCount + ' of 12 weeks read'">
        <svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="34" class="track"/><circle cx="40" cy="40" r="34" class="fill" :style="{ strokeDashoffset: ring }"/></svg>
        <span><b>{{ doneCount }}</b>/12</span>
      </div>
      <div class="ns-body">
        <small>{{ nextStep.label }}</small>
        <strong>{{ nextStep.title }}</strong>
        <span>{{ nextStep.note }}</span>
      </div>
      <span class="ns-go">{{ allDone ? 'Open' : 'Continue' }} →</span>
    </router-link>

    <div v-if="allDone" class="congrats">
      <b>🎉 Congratulations{{ hello ? ', ' + hello : '' }}!</b> You have read all 12 weeks of the Foundational Class. Speak to any of the teachers about joining a band and a unit.
    </div>

    <!-- How it works -->
    <section class="block">
      <div class="block-head">
        <span class="kick">What to do next</span>
        <h2>How the class works</h2>
      </div>
      <ol class="steps">
        <li v-for="s in steps" :key="s.n">
          <router-link :to="s.to">
            <span class="sn">{{ s.n }}</span>
            <b>{{ s.t }}</b>
            <p>{{ s.d }}</p>
          </router-link>
        </li>
      </ol>
    </section>

    <!-- Value -->
    <section class="block">
      <div class="block-head">
        <span class="kick">Why it’s worth it</span>
        <h2>What you’ll gain in 12 weeks</h2>
      </div>
      <div class="gains">
        <router-link v-for="g in gains" :key="g.t" :to="g.to" class="gain">
          <span class="gi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path :d="g.i"/></svg></span>
          <b>{{ g.t }}</b>
          <p>{{ g.d }}</p>
        </router-link>
      </div>
      <div class="stats">
        <div v-for="s in stats" :key="s.l"><b>{{ s.v }}</b><span>{{ s.l }}</span></div>
      </div>
    </section>

    <!-- Weeks -->
    <section class="block">
      <div class="block-head row">
        <div><span class="kick">The lessons</span><h2>Your 12-week journey</h2></div>
        <div class="meter">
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
    </section>

    <section class="block">
      <div class="block-head"><span class="kick">Also in this manual</span><h2>Before &amp; after the lessons</h2></div>
      <div class="extras">
        <router-link v-for="c in extras" :key="c.slug" :to="'/' + c.slug" class="extra">
          <span class="num">{{ c.num }}</span>
          <span><small>{{ c.kicker }}</small>{{ c.title }}</span>
        </router-link>
      </div>
    </section>

    <p class="vision-line">“Raising Champions in All That Pertains to Life and Godliness”</p>
  </div>
</template>
