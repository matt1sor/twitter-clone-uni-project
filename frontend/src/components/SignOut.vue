<template>
  <button @click="logout" class="button">Logout</button>
</template>

<style scoped>
.button {
  border-radius: 30px;
  padding: 20px;
  font-weight: 700;
}
</style>

<script setup>
import { useRouter } from "vue-router";
const router = useRouter();
const logout = async () => {
  await router.push("/login");
  localStorage.removeItem("token");
  localStorage.removeItem("loggedInAt");

  window.dispatchEvent(new CustomEvent("authChanged", {}));
};
</script>
