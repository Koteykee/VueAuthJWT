<template>
  <form @submit.prevent="register">
    <label for="username" class="text">Username</label>
    <input v-model="username" type="text" id="username" class="input" />
    <label for="password" class="text">Password</label>
    <input v-model="password" type="password" id="password" class="input" />
    <label for="confirm-password" class="text">Confirm password</label>
    <input
      v-model="confirmPassword"
      type="password"
      id="confirm-password"
      class="input"
    />
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    <p v-if="message" class="message">{{ message }}</p>
    <button class="btn">Login</button>
  </form>
</template>

<script setup lang="ts">
import axios from "axios";
import { ref } from "vue";

const username = ref("");
const password = ref("");
const confirmPassword = ref("");
const errorMessage = ref<string | null>(null);
const message = ref<string | null>(null);

const register = async () => {
  errorMessage.value = null;
  message.value = null;
  if (password.value !== confirmPassword.value) {
    errorMessage.value = "Пароли не совпадают";
    return;
  }
  try {
    const { data } = await axios.post("http://localhost:8080/register/", {
      username: username.value,
      password: password.value,
    });
    message.value = data.message;
    [username, password, confirmPassword].forEach(
      (field) => (field.value = "")
    );
  } catch (err: any) {
    if (axios.isAxiosError(err)) {
      errorMessage.value = err.response?.data?.error || "Ошибка авторизации";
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

.message {
  font-size: 18px;
  color: rgb(40, 230, 113);
}

.btn {
  font-size: 18px;
  color: black;
  padding: 4px;
  cursor: pointer;
}
</style>
