<template>
  <form @submit="onRegister">
    <label for="username" class="text">Username</label>
    <input
      v-model="username"
      v-bind="usernameAttrs"
      id="username"
      type="text"
      class="input"
    />
    <div class="error">{{ errors.username }}</div>
    <label for="password" class="text">Password</label>
    <input
      v-model="password"
      v-bind="passwordAttrs"
      id="password"
      type="password"
      class="input"
    />
    <div class="error">{{ errors.password }}</div>
    <label for="confirm-password" class="text">Confirm password</label>
    <input
      v-model="confirmPassword"
      v-bind="confirmPasswordAttrs"
      id="confirm-password"
      type="password"
      class="input"
    />
    <div class="error">{{ errors.confirmPassword }}</div>
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    <p v-if="message" class="message">{{ message }}</p>
    <button type="submit" class="btn">Register</button>
  </form>
</template>

<script setup lang="ts">
import { ref } from "vue";
import axios from "axios";
import { useForm } from "vee-validate";
import * as yup from "yup";
import { useAuthStore } from "@/stores/useAuthStore";

const errorMessage = ref<string | null>(null);
const message = ref<string | null>(null);
const auth = useAuthStore();

const { errors, handleSubmit, defineField, resetForm } = useForm({
  validationSchema: yup.object({
    username: yup
      .string()
      .min(3, "Минимум 3 символа")
      .required("Введите логин"),
    password: yup
      .string()
      .min(3, "Минимум 3 символа")
      .required("Введите пароль"),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref("password")], "Пароли не совпадают")
      .required("Подтвердите пароль"),
  }),
});

const onRegister = handleSubmit(async (values) => {
  errorMessage.value = null;
  message.value = null;

  try {
    const data = await auth.register(values.username, values.password);
    message.value = data.message;
    resetForm();
  } catch (err: any) {
    if (axios.isAxiosError(err)) {
      errorMessage.value = err.response?.data?.error || "Ошибка авторизации";
    } else {
      console.log("Неизвестная ошибка:", err);
      errorMessage.value = "Неизвестная ошибка";
    }
  }
});

const [username, usernameAttrs] = defineField("username");
const [password, passwordAttrs] = defineField("password");
const [confirmPassword, confirmPasswordAttrs] = defineField("confirmPassword");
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
