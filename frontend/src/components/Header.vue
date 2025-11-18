<template>
  <nav class="nav">
    <div v-if="!auth.isAuthenticated" class="wrapper">
      <LoginModal />
      <RegistrationModal />
    </div>
    <div v-else class="wrapper">
      <router-link to="/user" class="nav-item">User Info</router-link>
      <p @click="onLogout" class="nav-item">Logout</p>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { useAuthStore } from "@/stores/useAuthStore";
import LoginModal from "@/features/auth/LoginModal.vue";
import RegistrationModal from "@/features/auth/RegistrationModal.vue";
import { useRouter } from "vue-router";

const auth = useAuthStore();
const router = useRouter();

const onLogout = () => {
  auth.logout();
  router.push("/");
};
</script>

<style scoped>
.nav {
  background-color: rgb(48, 47, 45);
  display: flex;
  justify-content: center;
  gap: 50px;
}

.wrapper {
  display: flex;
}

.nav-item {
  font-size: 26px;
  margin: 10px;
  cursor: pointer;
  text-decoration: none;
}

.nav-item:hover {
  text-decoration: underline;
  text-decoration-color: rgb(240, 226, 147);
}
</style>
