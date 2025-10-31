import { createRouter, createWebHistory } from "vue-router";
import LoginView from "../views/LoginView.vue";
import RegisterView from "../views/RegisterView.vue";
import HomeView from "../views/HomeView.vue";
import WelcomeView from "../views/WelcomeView.vue";
import MatchView from "../views/MatchView.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: WelcomeView },
    { path: "/login", component: LoginView },
    { path: "/register", component: RegisterView },
    { path: "/home", component: HomeView },
    { path: "/matches", component: MatchView}
  ],
});

export default router;
