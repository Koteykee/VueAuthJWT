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
import { useAuthStore } from "@/stores/useAuthStore";
import { registrationSchema } from "./validation/registration.schema";
import { toast } from "vue3-toastify";

const errorMessage = ref<string | null>(null);
const message = ref<string | null>(null);
const auth = useAuthStore();
const emit = defineEmits(["success"]);

const { errors, handleSubmit, defineField } = useForm({
  validationSchema: registrationSchema,
});

const onRegister = handleSubmit(async (values) => {
  errorMessage.value = null;
  message.value = null;

  try {
    const data = await auth.register(values.username, values.password);
    message.value = data.message;
    emit("success");
    toast.success(message.value);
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
