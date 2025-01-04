<script setup>

const onSubmit
</script>

<template>
  <form class="max-w-sm mx-auto" @submit.prevent="onSubmit">
    <a class="m-0">LOGIN IN </a>
    <div class="mb-5">
      <label for="username" class="label-form">Your username</label>
      <input
        type="username"
        v-model="username"
        id="username"
        class="input-form"
        placeholder="username"
        required
      />
    </div>
    <div class="mb-5">
      <label for="password" class="label-form">Your password</label>
      <input
        type="password"
        v-model="password"
        id="password"
        class="input-form"
        required
      />
    </div>
    <button type="submit" class="btn-primary">Log in</button>
    <router-link class="router-link" to="/register">REGISTER</router-link>
    <div v-if="error.isError">
      <a class="error"> {{ this.error.message }} !!! </a>
    </div>
  </form>
</template>
