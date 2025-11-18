<template>
  <div class="container">
    <div class="wrapper">
      <div class="center-items">
        <img :src="user.avatar" alt="Avatar" />
        <h3 class="username">{{ user.username }}</h3>
      </div>
      <div class="left-items">
        <p class="about-title">About:</p>
        <p class="about">{{ user.about }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { type PropType } from "vue";
import type { User } from "@/api/user.api";

const { user } = defineProps({
  user: {
    type: Object as PropType<User>,
    required: true,
  },
});
</script>

<style scoped>
.container {
  width: 60%;
  min-width: 300px;
  display: flex;
  justify-content: center;
  padding: 20px;
  margin: 20px auto;
  background-color: rgb(224, 224, 224);
  border-radius: 20px;
}

.wrapper {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.center-items {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.left-items {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.username {
  color: black;
  font-size: 24px;
}

.about-title {
  color: black;
  font-size: 20px;
  text-decoration: underline;
}

.about {
  color: black;
  font-size: 18px;
}
</style>
