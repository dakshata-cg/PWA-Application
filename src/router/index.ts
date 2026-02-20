import { createRouter, createWebHistory } from 'vue-router'
import { routes } from 'vue-router/auto-routes'

const router = createRouter({
    history: createWebHistory(),
    routes, // Manually pass the auto-generated routes
})

export default router