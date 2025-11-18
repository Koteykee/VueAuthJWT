<template>
  <form @submit="onRegister">
    <label for="username" class="text">Username</label>
    <input
      v-model="username"
      name="username"
      id="username"
      type="text"
      class="input"
    />
    <span>{{ errors.username }}</span>
    <label for="password" class="text">Password</label>
    <input
      v-model="password"
      name="password"
      id="password"
      type="password"
      class="input"
    />
    <span>{{ errors.password }}</span>
    <label for="confirm-password" class="text">Confirm password</label>
    <input
      v-model="confirmPassword"
      name="confirmPassword"
      id="confirm-password"
      type="password"
      class="input"
    />
    <span>{{ errors.confirmPassword }}</span>
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    <p v-if="message" class="message">{{ message }}</p>
    <button type="submit" class="btn">Register</button>
  </form>
</template>

<script setup lang="ts">
import { ref } from "vue";
import axios from "axios";
import { useForm, useField } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import * as z from "zod";
import { useAuthStore } from "@/stores/useAuthStore";

const { value: username } = useField("username");
const { value: password } = useField("password");
const { value: confirmPassword } = useField("confirmPassword");

const errorMessage = ref<string | null>(null);
const message = ref<string | null>(null);
const auth = useAuthStore();

const schema = toTypedSchema(
  z
    .object({
      username: z.string().min(3, "Минимум 3 символа"),
      password: z.string().min(4, "Минимум 4 символа"),
      confirmPassword: z.string().min(1, "Подтвердите пароль"),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: "Пароли не совпадают",
      path: ["confirmPassword"],
    })
);

const { handleSubmit, errors, resetForm } = useForm({
  validationSchema: schema,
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
