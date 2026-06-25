import DashboardPage from "@/pages/dashboard/DashboardPage.vue";
import { createRouter, createWebHistory } from "vue-router";

const routes = [
    {
        path: '/',
        redirect: '/dashboard'
    },
    {
        path: '/dashboard',
        name: 'dashboard',
        component: DashboardPage
    }
]

const router = createRouter({
    routes, 
    history: createWebHistory()
})

console.log('Routes:', router.getRoutes())

export default router