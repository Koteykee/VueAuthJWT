<template>
  <Modal title="Login">
    <template #default="{ close }">
      <LoginForm @success="close" />
    </template>
  </Modal>
</template>

<script setup lang="ts">
import Modal from "@/components/Modal.vue";
import LoginForm from "./LoginForm.vue";
</script>

<style scoped></style>
