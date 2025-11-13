import { createRouter, createWebHistory } from "vue-router";

import UserPage from "@/features/user/UserPage.vue";
import App from "@/App.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "Home",
      component: App,
    },
    {
      path: "/user",
      name: "User",
      component: UserPage,
    },
  ],
});

export default router;
