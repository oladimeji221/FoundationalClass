import { createRouter, createWebHashHistory } from 'vue-router'
import Home from './views/Home.vue'
import Chapter from './views/Chapter.vue'
import { chapters } from './content/index.js'

// Hash URLs (#/week-4) work on any host without server configuration.
export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: Home },
    {
      path: '/:slug',
      name: 'chapter',
      component: Chapter,
      beforeEnter: (to) => (chapters.some((c) => c.slug === to.params.slug) ? true : { name: 'home' }),
    },
  ],
  scrollBehavior: () => ({ top: 0 }),
})
