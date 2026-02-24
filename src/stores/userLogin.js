import {defineStore} from "pinia";
import axios from 'axios'
import router from "../router/index.js";

export const userAuth = defineStore("userAuth", {
    state: () => {
        return {
            token: localStorage.getItem("token") || null
        }
    },
    getters: {
        isToken: state => !!state.token,
    },
    actions: {
        async login(token) {
            const res = await axios.post(`${import.meta.env.VITE_BASE_URL}/Accounts/login`, token);
            if (res.data.token) {
                this.token = res.data.token;
                localStorage.setItem('token', this.token);
                router.push('/');
            } else {
                router.push('/login');
            }
        },
        async logOut() {
            localStorage.removeItem('token');
            router.push('/login');
            this.token = null;
        }
    }
})