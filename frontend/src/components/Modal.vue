<template>
  <button @click="toggleModal" class="btn">{{ title }}</button>
  <div v-if="isOpen" class="darkness" @click="toggleModal"></div>
  <div v-if="isOpen" class="modal-wrapper">
    <slot :close="toggleModal"></slot>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const emit = defineEmits(["close"]);

const isOpen = ref(false);

const toggleModal = () => {
  isOpen.value = !isOpen.value;
  if (!isOpen.value) emit("close");
};

const { title } = defineProps({
  title: {
    type: String,
    required: true,
  },
});
</script>

<style scoped>
.modal-wrapper {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 20;
  background-color: antiquewhite;
  width: 30%;
  max-width: 600px;
  min-width: 300px;
  padding: 20px;
  border-radius: 10px;
}

.darkness {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 10;
}

.btn {
  font-size: 26px;
  margin: 10px;
  cursor: pointer;
  background: transparent;
  border: none;
}

.btn:hover {
  text-decoration: underline;
  text-decoration-color: rgb(240, 226, 147);
}
</style>
