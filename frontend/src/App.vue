<!--  -->

<script setup>
import { onMounted, onUnmounted, ref, watch } from "vue";

import { DateTime } from "luxon";
import SocketsController from "../hooks/SocketsController.vue";
import SignOut from "./components/SignOut.vue";
import { useRouter } from "vue-router";

const initializing = ref(true);
const isLoggedIn = ref(false);

const checkAuth = () => {
  const token = localStorage.getItem("token");
  const loggedInAt = localStorage.getItem("loggedInAt");
  const loggedInAtDate = DateTime.fromISO(loggedInAt);

  const { minutes } = DateTime.now()
    .diff(loggedInAtDate, ["minutes"])
    .toObject();

  if (minutes > 50) {
    localStorage.removeItem("token");
    localStorage.removeItem("loggedInAt");

    isLoggedIn.value = false;
    initializing.value = false;

    return;
  }

  isLoggedIn.value = Boolean(token);
  initializing.value = false;
};

const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("loggedInAt");

  window.dispatchEvent(new CustomEvent("authChanged", {}));
  router.push("/login");
};

const authChangedHandler = () => {
  checkAuth();
};

onMounted(() => {
  checkAuth();

  window.addEventListener("authChanged", authChangedHandler);
});

onUnmounted(() => {
  window.addEventListener("authChanged", authChangedHandler);
});

const router = useRouter();
</script>

<template>
  <SignOut :isLoggedIn="isLoggedIn" :logout="logout" />
  <SocketsController v-if="isLoggedIn" />
  <main>
    <RouterView />
  </main>
</template>

<style></style>
