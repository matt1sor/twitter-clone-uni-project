<template>
  <p>Register Page</p>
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
      <label for="email">Your email</label>
      <input type="email" v-model="email" placeholder="email" required />
    </div>
    <div>
      <label for="passowrd">Your password</label>
      <input
        v-model="password"
        type="password"
        placeholder="password"
        required
      />
    </div>
    <button type="submit">Register</button>
    <div>
      <router-link :to="'/login'">Masz juz konto? Zaloguj sie! </router-link>
    </div>
    <p v-if="error">User already exists</p>
  </form>
</template>

<script setup>
import { ref } from "vue";
import apiDataService from "../services/serviceAPI";
const username = ref("");
const email = ref("");
const password = ref("");
const error = ref(false);

const submitForm = async () => {
  error.value = false;
  const data = {
    username: username.value,
    email: email.value,
    password: password.value,
  };
  console.log(data);

  try {
    await apiDataService.register(data);
  } catch (e) {
    console.log(e.response.data);
    error.value = true;
  }
};
</script>
