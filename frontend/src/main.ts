import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./router";

import Vue3Toastify, { type ToastContainerOptions } from "vue3-toastify";
import "vue3-toastify/dist/index.css";

import "@/main.css";

const app = createApp(App);

app.use(router);
app.use(createPinia());

app.use(Vue3Toastify, {
  autoClose: 3000,
  position: "top-right",
  theme: "dark",
} as ToastContainerOptions);

app.mount("#app");
