<template>
  <Layout>
    <!-- <UserInfo :user="user" /> -->
    <h1>{{ user?.username }}</h1>
  </Layout>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import axios from "axios";

import { useUserStore } from "@/stores/useUserStore";
import Layout from "@/components/Layout.vue";
import UserInfo from "./UserInfo.vue";
import type { User } from "@/api/user.api";

const userStore = useUserStore();
const user = ref<User | null>(null);
const errorMessage = ref<string | null>(null);

const getUser = async () => {
  errorMessage.value = null;
  try {
    const data = await userStore.getUserProfile();
    user.value = data;
    console.log(user.value);
  } catch (err: any) {
    if (axios.isAxiosError(err)) {
      errorMessage.value = err.response?.data?.error || "Ошибка авторизации";
    } else {
      console.log("Неизвестная ошибка:", err);
      errorMessage.value = "Неизвестная ошибка";
    }
  }
};

onMounted(async () => {
  await getUser();
});
</script>

<style scoped>
.title {
  margin: 20px;
}
</style>
