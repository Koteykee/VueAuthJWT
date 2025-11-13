<template>
  <form>
    <label for="name" class="text">Name</label>
    <input type="text" id="name" />
    <label for="password" class="text">Password</label>
    <input type="password" id="password" />
    <button>Login</button>
  </form>
</template>

<script setup lang="ts"></script>

<style scoped>
form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

.text {
  color: black;
}
</style>
