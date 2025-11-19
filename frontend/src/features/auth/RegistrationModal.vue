<template>
  <Modal title="Register">
    <template #default="{ close }">
      <RegistrationForm @success="close" />
    </template>
  </Modal>
</template>

<script setup lang="ts">
import Modal from "@/components/Modal.vue";
import RegistrationForm from "./RegistrationForm.vue";
</script>

<style scoped></style>
