<!--  -->

<script setup>
import { onMounted, onUnmounted, ref } from "vue";

import { DateTime } from "luxon";
import SocketsController from "../hooks/SocketsController.vue";
import Header from "./components/Header.vue";
import { useRouter } from "vue-router";
import { useUserStore } from "../store/useUserStore";

const initializing = ref(true);
const isLoggedIn = ref(false);

const checkAuth = async () => {
  const userStore = useUserStore();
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

  if (isLoggedIn.value) {
    try {
      await userStore.getLoggedInUserInfo();
    } catch {
      localStorage.removeItem("token");
      localStorage.removeItem("loggedInAt");

      isLoggedIn.value = false;
      initializing.value = false;
    }
  }

  initializing.value = false;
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
  <div v-if="initializing">Loading...</div>
  <Header v-if="isLoggedIn">
    <SocketsController v-if="isLoggedIn" />
    <main>
      <RouterView />
    </main>
  </Header>
  <RouterView v-else />
</template>

<style></style>
