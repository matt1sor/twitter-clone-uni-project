<template>
  <AddPost />
  <div v-if="loading">Loading...</div>
  <div v-if="error" class="error">{{ error }}</div>
  <div v-else>
    <Posts
      :posts="postsStore.posts"
      :currentView="currentView"
      :getAllPosts="getAllPosts"
      :getFollowersPosts="getFollowersPosts"
    />
  </div>

  <button v-if="postsStore.hasMore" @click="loadMore">Load more..</button>
</template>

<script setup>
import Posts from "../components/Posts.vue";
import AddPost from "../components/AddPost.vue";

import { onMounted, ref } from "vue";
import { usePostsStore } from "../../store/usePostsStore";
import { useUserStore } from "../../store/useUserStore";
const posts = ref(null);
const loading = ref(true);
const error = ref(null);
const currentView = ref("all");

const postsStore = usePostsStore();
const userStore = useUserStore();
// postsStore.getPosts();
// postsStore.getPosts();
// userStore.getLoggedInUserInfo();
// posts.value = postsStore.posts;

onMounted(async () => {
  try {
    loading.value = true;
    postsStore.resetState();
    await postsStore.getPosts();
    await userStore.getLoggedInUserInfo();
    posts.value = postsStore.posts;

    console.log(posts.value);
  } catch (err) {
    error.value = "Failed to load the posts. Please try again later.";
    console.error(err);
  } finally {
    loading.value = false;
  }
});

const getAllPosts = async () => {
  if (currentView.value === "all") return;
  currentView.value = "all";
  postsStore.resetState();
  await postsStore.getPosts();
  console.log("posts");
  posts.value = postsStore.posts;
};

const getFollowersPosts = async () => {
  if (currentView.value === "followers") return;
  currentView.value = "followers";
  postsStore.resetState();
  console.log("followers", currentView.value);
  await postsStore.getFollwersPosts();
  posts.value = postsStore.posts;
};

const loadMore = async () => {
  if (currentView.value == "all") {
    return await postsStore.getPosts();
  }
  await postsStore.getFollwersPosts();
};
</script>
