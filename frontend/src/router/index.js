import { createRouter, createWebHistory } from "vue-router"
import Landing from "../pages/Landing.vue"
import Home from "../pages/Home.vue"
import Login from "../pages/Login.vue"
import Register from "../pages/Register.vue"

const routes = [
  { path: "/", name: "Pocetna", component: Landing, meta: { requiresAuth: true } },
  { path: "/vjezbe", name: "Vjezbe", component: Home, meta: { requiresAuth: true } },
  { path: "/login", name: "Login", component: Login },
  { path: "/register", name: "Register", component: Register },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Guard za login
router.beforeEach((to, from, next) => {
  const publicPages = ["/login", "/register"]
  const authRequired = !publicPages.includes(to.path)
  const user = localStorage.getItem("user")

  if (authRequired && !user) {
    return next("/login")
  }
  next()
})

export default router
