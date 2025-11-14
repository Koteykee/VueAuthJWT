<template>
  <form @submit.prevent="login">
    <label for="username" class="text">Username</label>
    <input v-model="username" type="text" id="username" class="input" />
    <label for="password" class="text">Password</label>
    <input v-model="password" type="password" id="password" class="input" />
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    <button class="btn">Login</button>
  </form>
</template>

<script setup lang="ts">
import axios from "axios";
import { ref } from "vue";
import { useAuthStore } from "@/stores/counter";

const username = ref("");
const password = ref("");
const errorMessage = ref<string | null>(null);
const auth = useAuthStore();
const emit = defineEmits(["success"]);

const login = async () => {
  try {
    const { data } = await axios.post("http://localhost:8080/login", {
      username: username.value,
      password: password.value,
    });

    auth.setToken(data.token);
    errorMessage.value = null;
    emit("success");
  } catch (err: any) {
    if (axios.isAxiosError(err)) {
      errorMessage.value = err.response?.data?.error || "Authorization error";
    } else {
      console.error("Неизвестная ошибка:", err);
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
