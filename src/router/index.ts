import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  // Creates a router instance using HTML5 History API mode, 
  // enabling clean URLs without hash (#) and allowing proper server-side rendering support, 
  // but requires server configuration to handle direct URL access.
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: {
        title: "Home",
      },
    },
  ],
})

export default router
