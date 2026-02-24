import {createRouter, createWebHistory} from "vue-router";
import Home from "../pages/Home.vue"
import Login from "../pages/Login.vue"
import {userAuth} from "../stores/userLogin.js";

const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home,
        meta: {
            requiresAuth: true,
        }
    },
    {
        path: '/login',
        name: 'Login',
        component: Login,
        meta: {
            requiresAuth: false,
        }
    }

]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach((to, from, next) => {
    const isAuth = userAuth();
    if (!isAuth.isToken && to.meta.requiresAuth) {
        next({name: 'Login'})
    } else if (isAuth.isToken && to.path === '/login') {
        next({
            name: 'Home',
        })
    } else {
        next()
    }
})

export default router