<template>
  <div class="container">
    <div class="header">
      <button @click="onGoBackClickHandler">Go back</button>

      <div class="header-nav">
        <router-link to="/feed" class="nav-link">Home</router-link>
        <a class="nav-link" @click="profileHandler">My Profile</a>
      </div>
      <SignOut />
    </div>
    <div class="content">
      <slot></slot>
    </div>
  </div>
  <!-- <button class="back-button" @click="onGoBackClickHandler">Go back</button>
  <button @click="onHomelickHandler">Home</button>
  <button @click="onMyProfileClickHandler">My Profile</button> -->
</template>

<style scoped>
.container {
  width: 100%;
  height: 100vh;
  display: grid;
  grid-template-rows: 80px auto;
  justify-items: center;
  row-gap: 20px;
}
.header {
  width: 100;
  justify-self: stretch;
  grid-row: 1, 2;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
}
.header-nav {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 16px;
}
.nav-link {
  color: white;
  cursor: pointer;
  font-size: 1.2rem;

  &:hover {
    color: gray;
  }
}
.content {
  grid-row: 2, 3;
  max-width: 1280px;
}
</style>

<script setup>
import { defineProps, ref, watch } from "vue";
import { useRouter } from "vue-router";
import { useUserStore } from "../../store/useUserStore";
import SignOut from "./SignOut.vue";
const router = useRouter();
const userStore = useUserStore();
const onGoBackClickHandler = () => {
  router.back();
};

const profileHandler = () => {
  router.push({
    name: "profile",
    params: { username: `${userStore.username}` },
  });
  // { name: "SinglePost", params: { postId: props.post["@rid"] } }
  // router.push(`/profile/${userStore.username}`);
};
</script>
