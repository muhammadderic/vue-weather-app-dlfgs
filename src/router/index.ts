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

// The code is a global navigation guard that updates the document title dynamically based on route parameters
// showing city/state from params if available, otherwise using meta title, and appends a consistent site name suffix before allowing navigation to proceed.
router.beforeEach((to, from, next) => {
  document.title = `${to.params.state
    ? `${to.params.city}, ${to.params.state}`
    : to.meta.title
    } | The Local Weather`;
  next();
});

export default router
