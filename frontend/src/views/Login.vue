<template>
  <h2>Projekt Y</h2>
  <form @submit.prevent="submitForm">
    <div>
      <label for="username">Username</label>
      <input
        type="username"
        v-model="username"
        placeholder="username"
        required
      />
    </div>
    <div>
      <label for="password">Password</label>
      <input
        type="password"
        v-model="password"
        placeholder="password"
        required
      />
    </div>
    <div>
      <router-link :to="'/register'">Register</router-link>
    </div>
    <button type="submit">Log in</button>
    <p v-if="error">Wrong passowrd or emial</p>
  </form>
</template>

<script setup>
import { ref } from "vue";
import apiDataService from "../services/serviceAPI";
import { useRouter } from "vue-router";

const username = ref("");
const password = ref("");
const error = ref(false);
const router = useRouter();

const submitForm = async () => {
  error.value = false;
  const data = {
    username: username.value,
    password: password.value,
  };

  try {
    await apiDataService.login(data);
    router.push("/feed");
  } catch (e) {
    console.log(e);
    error.value = true;
  }
};
</script>
