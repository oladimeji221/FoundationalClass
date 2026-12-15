<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { store } from '../store.js'
import { searchIndex } from '../content/index.js'

const router = useRouter()
const q = ref('')
const input = ref(null)
const sel = ref(0)

watch(() => store.searchOpen, async (open) => {
  if (open) { q.value = ''; sel.value = 0; await nextTick(); input.value?.focus() }
})

const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const results = computed(() => {
  const term = q.value.trim().toLowerCase()
  if (term.length < 2) return []
  const out = []
  for (const c of searchIndex) {
    const lower = c.text.toLowerCase()
    let i = lower.indexOf(term), n = 0
    while (i !== -1 && n < 3) {
      const s = Math.max(0, i - 60)
      const snip = (s ? '…' : '') + c.text.slice(s, i + term.length + 90) + (i + term.length + 90 < c.text.length ? '…' : '')
      out.push({ slug: c.slug, label: `${c.kicker} · ${c.title}`, html: esc(snip).replace(new RegExp('(' + reEsc(esc(term)) + ')', 'ig'), '<mark>$1</mark>') })
      i = lower.indexOf(term, i + term.length + 120); n++
    }
  }
  return out.slice(0, 40)
})

const go = (r) => {
  store.searchOpen = false
  router.push({ name: 'chapter', params: { slug: r.slug }, query: { q: q.value.trim() } })
}
const onKey = (e) => {
  if (e.key === 'ArrowDown') { sel.value = Math.min(sel.value + 1, results.value.length - 1); e.preventDefault() }
  else if (e.key === 'ArrowUp') { sel.value = Math.max(sel.value - 1, 0); e.preventDefault() }
  else if (e.key === 'Enter' && results.value[sel.value]) go(results.value[sel.value])
  else if (e.key === 'Escape') store.searchOpen = false
}
watch(q, () => (sel.value = 0))
</script>

<template>
  <div v-if="store.searchOpen" class="modal" @click.self="store.searchOpen = false" role="dialog" aria-modal="true" aria-label="Search">
    <div class="box">
      <input ref="input" v-model="q" type="search" placeholder="Search e.g. baptism, Baba Aladura, bands…" autocomplete="off" @keydown="onKey">
      <div class="results">
        <div v-if="q.trim().length < 2" class="empty">Type to search the whole manual.</div>
        <div v-else-if="!results.length" class="empty">No results for “{{ q }}”.</div>
        <a v-for="(r, i) in results" :key="i" href="#" :class="{ sel: i === sel }" @click.prevent="go(r)" @mouseenter="sel = i">
          <small>{{ r.label }}</small><span v-html="r.html"></span>
        </a>
      </div>
    </div>
  </div>
</template>
