<template>
  <router-link :to="'/addpost'" tag="button">Add post</router-link>

  
  <div v-if="postsStore.loading">Loading...</div>
  <div v-if="postsStore.error">{{ postsStore.error }}</div>
  <div v-for="post in postsStore.posts" :key="post['@rid']">
    <p>{{ post.content }}</p>
  </div>
  <div>
    <p>{{ userStore.$state }}</p>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import apiDataService from "../services/serviceAPI";
import { usePostsStore } from "../../store/usePostsStore";
import { useUserStore } from "../../store/useUserStore";

const postsStore = usePostsStore();
const userStore = useUserStore();

onMounted(() => {
  postsStore.getPosts();
  userStore.getInfo();
  // console.log(useUserStore.username);
});

// const getUserDetails = async () => {
//   try {
//     const result = await apiDataService.userDetails();

//     return result.data;
//   } catch (error) {}
// };
</script>
