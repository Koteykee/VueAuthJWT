<template>
  <form @submit.prevent="onLogin">
    <label for="username" class="text">Username</label>
    <input v-model="username" type="text" id="username" class="input" />
    <label for="password" class="text">Password</label>
    <input v-model="password" type="password" id="password" class="input" />
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    <button class="btn">Login</button>
  </form>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useAuthStore } from "@/stores/useAuthStore";
import axios from "axios";

const username = ref("");
const password = ref("");
const errorMessage = ref<string | null>(null);
const auth = useAuthStore();
const emit = defineEmits(["success"]);

const onLogin = async () => {
  errorMessage.value = null;
  try {
    await auth.login(username.value, password.value);
    emit("success");
  } catch (err: any) {
    if (axios.isAxiosError(err)) {
      errorMessage.value = err.response?.data?.error || "Ошибка авторизации";
    } else {
      console.log("Неизвестная ошибка:", err);
      errorMessage.value = "Неизвестная ошибка";
    }
  }
};
</script>

<style scoped>
form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

.text {
  font-size: 20px;
  color: black;
}

.input {
  font-size: 18px;
  color: black;
  padding: 4px;
}

.error {
  font-size: 18px;
  color: rgb(230, 40, 40);
}

.btn {
  font-size: 18px;
  color: black;
  padding: 4px;
  cursor: pointer;
}
</style>
