<template>
  <p>LOGIN PAGE</p>

  <form @submit.prevent="submitForm">
    <div>
      <label for="username">Your username</label>
      <input
        type="username"
        v-model="username"
        placeholder="username"
        required
      />
    </div>
    <div>
      <label for="password">Your password</label>
      <input
        type="password"
        v-model="password"
        placeholder="password"
        required
      />
    </div>
    <div>
      <router-link :to="'/register'">nie masz konta? </router-link>
    </div>
    <button type="submit">Log in</button>
    <p v-if="error">Złe hasło albo email</p>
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
