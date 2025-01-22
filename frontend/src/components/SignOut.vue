<template>
  <button v-if="isLoggedIn" @click="logout" class="button">Logout</button>
</template>

<style scoped>
.button {
  position: absolute;
  top: 10px;
  right: 10px;
  border-radius: 30px;
  padding: 20px;
  font-weight: 700;
}
</style>

<script setup>
import { defineProps } from "vue";

const { isLoggedIn, logout } = defineProps({
  isLoggedIn: {
    type: Boolean,
    required: true,
  },
  logout: {
    type: Function,
    required: true,
  },
});
</script>
