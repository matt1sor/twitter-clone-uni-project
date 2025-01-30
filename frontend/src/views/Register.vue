<template>
  <p>Register</p>
  <form @submit.prevent="submitForm">
    <div class="container">
      <div class="input-container">
        <label for="username">Username</label>
        <input
          type="username"
          autocomplete="username"
          v-model="username"
          placeholder="username"
          required
        />
      </div>

      <div class="input-container">
        <label for="email">E-mail</label>
        <input
          type="email"
          autocomplete="email"
          v-model="email"
          placeholder="email"
          required
        />
      </div>

      <div class="input-container">
        <label for="passowrd">Password</label>
        <input
          v-model="password"
          type="password"
          autocomplete="new-password"
          placeholder="password"
          required
        />
      </div>
    </div>

    <button type="submit">Register</button>
    <div>
      <router-link :to="'/login'"
        >Already have an account? Login...
      </router-link>
    </div>
    <p v-if="error">User or e-mail already exists</p>
  </form>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.input-container {
  display: flex;
  flex-direction: column;
  & > label {
    align-self: flex-start;
    font-size: 0.8rem;
  }
}
</style>

<script setup>
import { ref } from "vue";
import apiDataService from "../services/serviceAPI";
import { useRouter } from "vue-router";
const username = ref("");
const email = ref("");
const password = ref("");
const error = ref(false);
const router = useRouter();

const submitForm = async () => {
  error.value = false;
  const data = {
    username: username.value,
    email: email.value,
    password: password.value,
  };

  try {
    await apiDataService.register(data);
    router.push("/login");
  } catch (e) {
    console.log(e.response.data);
    error.value = true;
  }
};
</script>
