<template>
  <div class="container">
    <div class="wrapper">
      <img :src="user.avatar" alt="Avatar" />
      <h3 class="username">{{ user.username }}</h3>
      <div>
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
  display: flex;
  padding: 20px;
  margin: 20px auto;
  background-color: rgb(224, 224, 224);
  border-radius: 20px;
}

.wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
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
