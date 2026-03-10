import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import ChatView from "@/views/ChatView.vue";

const HISTORY = createWebHistory();

const ROUTES = [
  { path: "/", name: "home", component: HomeView },
  { path: "/chat/:id", name: "chat", component: ChatView, props: true },
];

const ROUTER = createRouter({
  history: HISTORY,
  routes: ROUTES,
});

export default ROUTER;
