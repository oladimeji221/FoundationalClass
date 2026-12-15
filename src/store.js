import { reactive, watch } from 'vue'

const load = (k, d) => {
  try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d }
}

// Reader preferences and progress, kept on the reader's own device.
export const store = reactive({
  theme: load('fc-theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
  fontSize: load('fc-fs', 1.0625),
  done: load('fc-done', []),
  last: load('fc-last', null),
  name: load('fc-name', ''),
  honorific: load('fc-honorific', ''),
  searchOpen: false,
  tocOpen: false,
})

watch(() => store.theme, (v) => { document.documentElement.dataset.theme = v; localStorage.setItem('fc-theme', JSON.stringify(v)) }, { immediate: true })
watch(() => store.fontSize, (v) => { document.documentElement.style.setProperty('--fs', v + 'rem'); localStorage.setItem('fc-fs', JSON.stringify(v)) }, { immediate: true })
watch(() => [...store.done], (v) => localStorage.setItem('fc-done', JSON.stringify(v)))
watch(() => store.name, (v) => localStorage.setItem('fc-name', JSON.stringify(v)))
watch(() => store.honorific, (v) => localStorage.setItem('fc-honorific', JSON.stringify(v)))
watch(() => store.last, (v) => localStorage.setItem('fc-last', JSON.stringify(v)))

export const toggleDone = (slug) => {
  const i = store.done.indexOf(slug)
  i === -1 ? store.done.push(slug) : store.done.splice(i, 1)
}

// "Sister Ada", "Brother Tunde" or just "Ada" — empty if the reader skipped.
export const greetingName = () => [store.honorific, store.name].filter(Boolean).join(' ')
