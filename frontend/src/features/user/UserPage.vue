<template>
  <Layout>
    <h1 class="title">{{ auth.userInfo?.username }} Info</h1>
  </Layout>
</template>

<script setup lang="ts">
import { useAuthStore } from "@/stores/counter";

import Layout from "@/components/Layout.vue";

const auth = useAuthStore();
</script>

<style scoped>
.title {
  margin: 20px;
}
</style>
