<!--  -->

<script setup>
import { onMounted, onUnmounted, ref, watch } from "vue";

import { DateTime } from "luxon";
import { useSockets } from "../hooks/useSockets";

const initializing = ref(true);
const isLoggedIn = ref(false);

watch(isLoggedIn, (value) => {
  if (value) {
    useSockets();
  }
});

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
</script>

<template>
  <!-- <p v-if="initializing">Loading...</p> -->
  <!-- <Login v-if="!isLoggedIn" /> -->
  <!-- <Register /> -->

  <div v-if="isLoggedIn">
    <button @click="logout">Logout</button>
  </div>
  <main>
    <RouterView />
  </main>
</template>

<style></style>
