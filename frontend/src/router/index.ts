import { createRouter, createWebHistory } from "vue-router";

import UserPage from "@/features/user/UserPage.vue";
import HomePage from "@/components/HomePage.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "Home",
      component: HomePage,
    },
    {
      path: "/user",
      name: "User",
      component: UserPage,
    },
  ],
});

export default router;
