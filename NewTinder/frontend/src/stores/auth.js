import { defineStore } from "pinia";
import api from "../api/api";

export const useAuthStore = defineStore("auth", {
    state: () => ({
        user: null,
        token: localStorage.getItem("token") || null,
    }),
    actions: {
        async login(email, password){
            const res = await api.post("/auth/login", {email, password});
            this.user = res.data.user;
            this.token = res.data.token;
            localStorage.setItem("token", this.token);
        },
        async register(data){
            const res = await api.post("/auth/register", data);
            this.user = res.data.user;
            this.token = res.data.token;
            localStorage.setItem("token", this.token);
        },
        logout(){
            this.user = null;
            this.token = null;
            localStorage.removeItem("token");
        },
    },
});