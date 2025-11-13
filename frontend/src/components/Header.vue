<template>
  <nav class="nav">
    <div v-if="unauthorized" class="unauthorized">
      <LoginModal />
      <RegistrationModal />
    </div>
    <div v-else class="authorized">
      <router-link to="/user" class="nav-item">User Info</router-link>
      <p class="nav-item">Logout</p>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref } from "vue";
import LoginModal from "@/features/auth/LoginModal.vue";
import RegistrationModal from "@/features/auth/RegistrationModal.vue";

const unauthorized = ref(true);
</script>

<style scoped>
.nav {
  background-color: rgb(48, 47, 45);
  display: flex;
  justify-content: center;
  gap: 50px;
}

.unauthorized {
  display: flex;
}

.authorized {
  display: flex;
}

.nav-item {
  font-size: 26px;
  margin: 10px;
  cursor: pointer;
}

.nav-item:hover {
  text-decoration: underline;
  text-decoration-color: rgb(240, 226, 147);
}
</style>
