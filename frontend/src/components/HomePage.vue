<template>
  <Layout>
    <h1 class="title">
      Hello {{ auth.userInfo?.username ? auth.userInfo?.username : "Guest!" }}
    </h1>
  </Layout>
</template>

<script setup lang="ts">
import { useAuthStore } from "@/stores/useAuthStore";
import Layout from "./Layout.vue";

const auth = useAuthStore();
</script>

<style scoped>
.title {
  margin: 20px;
}
</style>
