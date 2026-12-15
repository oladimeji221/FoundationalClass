<script setup>
import { ref, computed, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { store, greetingName } from '../store.js'
import { bySlug } from '../content/index.js'
import AppLogo from './AppLogo.vue'

// Shown once per browser session. First-time readers are asked their name;
// returning readers get a "welcome back" with a button to continue.
const router = useRouter()
// Add ?nointro to a link to skip the welcome screen (e.g. ...site/?nointro#/week-4).
const visible = ref(!sessionStorage.getItem('fc-intro-seen') && !new URLSearchParams(location.search).has('nointro'))
const onboarded = localStorage.getItem('fc-onboarded') === '1'
const step = ref('welcome') // welcome → name
const leaving = ref(false)
const nameInput = ref(null)
const draftName = ref(store.name)
const draftHon = ref(store.honorific || '')

const resume = computed(() => (store.last && bySlug(store.last)) || null)
const returning = computed(() => onboarded && (store.name || resume.value))

const close = (to) => {
  sessionStorage.setItem('fc-intro-seen', '1')
  leaving.value = true
  setTimeout(() => { visible.value = false; if (to) router.push(to) }, 550)
}
const begin = async () => {
  if (onboarded) return close()
  step.value = 'name'
  await nextTick()
  nameInput.value?.focus()
}
const save = () => {
  store.name = draftName.value.trim().replace(/\s+/g, ' ').slice(0, 40)
  store.honorific = draftHon.value
  localStorage.setItem('fc-onboarded', '1')
  close()
}
const skip = () => { localStorage.setItem('fc-onboarded', '1'); close() }
</script>

<template>
  <div v-if="visible" class="intro" :class="{ leaving }" role="dialog" aria-modal="true" aria-label="Welcome">
    <div class="rays"></div>
    <div class="orb o1"></div><div class="orb o2"></div><div class="orb o3"></div>

    <transition name="swap" mode="out-in">
      <div v-if="step === 'welcome'" key="w" class="stage">
        <div class="logo-wrap">
          <span class="halo"></span>
          <div class="logo-disc"><AppLogo /></div>
        </div>

        <p class="l1">{{ returning ? 'Welcome back' + (greetingName() ? ', ' + greetingName() : '') : 'Welcome to' }}</p>
        <h1 class="l2">Youth Fellowship</h1>
        <div class="rule"></div>
        <p class="l3">Foundational Class</p>
        <p class="l4">Cherubim &amp; Seraphim Movement Church · Zion (The City of God) Branch, Ojodu</p>

        <div class="actions">
          <template v-if="returning && resume">
            <button class="go" @click="close('/' + resume.slug)">Continue: {{ resume.title }} →</button>
            <button class="ghost" @click="close()">Go to home</button>
          </template>
          <button v-else class="go" @click="begin">{{ onboarded ? 'Enter' : 'Begin your journey' }} →</button>
        </div>
        <p class="vision">“Raising Champions in All That Pertains to Life and Godliness”</p>
      </div>

      <form v-else key="n" class="stage card" @submit.prevent="save">
        <div class="mini-logo"><AppLogo /></div>
        <h2>We’re glad you’re here</h2>
        <p class="sub">In Youth Fellowship we address each other as <b>Brother</b> or <b>Sister</b>. What should we call you?</p>

        <div class="seg" role="radiogroup" aria-label="Brother or Sister">
          <button type="button" role="radio" :aria-checked="draftHon === 'Brother'" :class="{ on: draftHon === 'Brother' }" @click="draftHon = 'Brother'">Brother</button>
          <button type="button" role="radio" :aria-checked="draftHon === 'Sister'" :class="{ on: draftHon === 'Sister' }" @click="draftHon = 'Sister'">Sister</button>
        </div>
        <input ref="nameInput" v-model="draftName" class="name" type="text" placeholder="Your first name" maxlength="40" autocomplete="given-name">

        <button class="go wide" type="submit" :disabled="!draftName.trim()">
          {{ draftName.trim() ? `Continue as ${[draftHon, draftName.trim()].filter(Boolean).join(' ')}` : 'Continue' }} →
        </button>
        <button class="skip" type="button" @click="skip">Skip for now</button>
        <p class="privacy">Your name stays on this device only. It is never sent anywhere.</p>
      </form>
    </transition>
  </div>
</template>

<style scoped>
.intro{position:fixed;inset:0;z-index:200;display:grid;place-items:center;overflow:hidden;color:#fff;text-align:center;padding:24px;
  background:radial-gradient(900px 600px at 50% 30%,#7dd3fc 0%,transparent 60%),linear-gradient(165deg,#38bdf8 0%,#0ea5e9 38%,#0369a1 78%,#0c4a6e 100%);
  transition:opacity .55s ease,transform .55s ease}
.intro.leaving{opacity:0;transform:scale(1.04)}
.rays{position:absolute;inset:-50%;background:repeating-conic-gradient(from 0deg at 50% 50%,rgba(255,255,255,.07) 0deg 6deg,transparent 6deg 18deg);animation:spin 80s linear infinite;mask:radial-gradient(circle at 50% 50%,#000 0,transparent 55%)}
@keyframes spin{to{transform:rotate(360deg)}}
.orb{position:absolute;border-radius:50%;background:#fff;filter:blur(1px)}
.o1{width:420px;height:420px;left:-140px;bottom:-200px;opacity:.16;animation:drift 12s ease-in-out infinite}
.o2{width:260px;height:260px;right:-80px;top:-60px;opacity:.12;animation:drift 14s ease-in-out infinite reverse}
.o3{width:12px;height:12px;left:22%;top:26%;opacity:.6;box-shadow:300px 120px 0 -3px #fff,620px -40px 0 -2px #fff,820px 260px 0 -4px #fff,140px 380px 0 -3px #fff;animation:twinkle 3s ease-in-out infinite}
@keyframes drift{50%{transform:translate(30px,-20px)}}
@keyframes twinkle{50%{opacity:.25}}

.stage{position:relative;max-width:640px;width:100%}
.logo-wrap{position:relative;width:150px;height:150px;margin:0 auto 26px;animation:pop .9s cubic-bezier(.2,1.4,.4,1) both}
.halo{position:absolute;inset:-18px;border-radius:50%;border:2px solid rgba(255,255,255,.5);animation:ring 2.6s ease-out .8s infinite}
@keyframes ring{0%{transform:scale(.85);opacity:.9}100%{transform:scale(1.35);opacity:0}}
.logo-disc{width:150px;height:150px;border-radius:50%;overflow:hidden;background:#fff;padding:22px;box-shadow:0 0 0 8px rgba(255,255,255,.18),0 30px 60px -20px rgba(3,30,60,.7)}
@keyframes pop{from{opacity:0;transform:scale(.4) rotate(-12deg)}}

.l1,.l2,.rule,.l3,.l4,.actions,.vision{animation:up .8s ease both}
.l1{font:600 .9rem Inter,sans-serif;letter-spacing:.3em;text-transform:uppercase;opacity:.9;margin:0;animation-delay:.6s}
.l2{font:800 clamp(2.6rem,8vw,4.6rem)/1.02 Fraunces,Georgia,serif;margin:10px 0 0;letter-spacing:-.02em;text-shadow:0 4px 30px rgba(3,40,70,.35);animation-delay:.9s}
.rule{width:80px;height:3px;border-radius:3px;background:linear-gradient(90deg,transparent,#fff,transparent);margin:20px auto;animation-delay:1.2s}
.l3{font:700 clamp(1.3rem,4vw,1.9rem) Fraunces,Georgia,serif;margin:0;color:#e0f2fe;animation-delay:1.4s}
.l4{font-size:.9rem;opacity:.85;margin:10px auto 0;max-width:460px;line-height:1.5;animation-delay:1.6s}
.actions{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:34px;animation-delay:2s}
.vision{font:italic 500 .95rem Fraunces,Georgia,serif;opacity:.8;margin-top:28px;animation-delay:2.3s}
@keyframes up{from{opacity:0;transform:translateY(16px)}}

.go{border:0;cursor:pointer;background:#fff;color:#0369a1;font:700 1rem Inter,sans-serif;padding:15px 28px;border-radius:16px;box-shadow:0 14px 34px -12px rgba(3,30,60,.7);transition:.2s}
.go:hover{transform:translateY(-2px);box-shadow:0 18px 40px -12px rgba(3,30,60,.8)}
.go:disabled{opacity:.6;cursor:not-allowed;transform:none}
.go.wide{width:100%;margin-top:14px}
.ghost{cursor:pointer;background:rgba(255,255,255,.14);color:#fff;border:1px solid rgba(255,255,255,.5);font:600 1rem Inter,sans-serif;padding:15px 24px;border-radius:16px}
.ghost:hover{background:rgba(255,255,255,.24)}

.card{max-width:440px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.35);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border-radius:28px;padding:34px 30px 26px;box-shadow:0 30px 80px -30px rgba(3,30,60,.8)}
.mini-logo{width:72px;height:72px;margin:0 auto 14px;background:#fff;border-radius:50%;overflow:hidden;padding:11px}
.card h2{font:800 1.8rem Fraunces,Georgia,serif;margin:0 0 8px}
.sub{margin:0 0 20px;opacity:.92;line-height:1.55}
.seg{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:5px;border-radius:14px;background:rgba(3,40,70,.25);margin-bottom:12px}
.seg button{border:0;cursor:pointer;padding:11px;border-radius:10px;background:transparent;color:#fff;font:600 .95rem Inter,sans-serif;transition:.2s}
.seg button.on{background:#fff;color:#0369a1;box-shadow:0 4px 12px -4px rgba(0,0,0,.3)}
.name{width:100%;border:1px solid rgba(255,255,255,.5);background:rgba(255,255,255,.95);color:#0b2540;font:500 1.05rem Inter,sans-serif;padding:14px 16px;border-radius:14px;outline:none}
.name:focus{box-shadow:0 0 0 4px rgba(255,255,255,.35)}
.skip{margin-top:10px;background:none;border:0;color:#fff;opacity:.8;cursor:pointer;font:500 .9rem Inter,sans-serif;text-decoration:underline;text-underline-offset:3px}
.privacy{font-size:.78rem;opacity:.7;margin:14px 0 0}

.swap-enter-active,.swap-leave-active{transition:opacity .35s ease,transform .35s ease}
.swap-enter-from{opacity:0;transform:translateY(18px)}
.swap-leave-to{opacity:0;transform:translateY(-18px)}

@media (prefers-reduced-motion:reduce){
  .rays,.orb,.halo{animation:none}
  .logo-wrap,.l1,.l2,.rule,.l3,.l4,.actions,.vision{animation-duration:.01s;animation-delay:0s}
}
@media (max-width:520px){
  .logo-wrap,.logo-disc{width:120px;height:120px}
  .card{padding:28px 20px 22px}
}
</style>
