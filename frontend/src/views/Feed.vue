<template>
  <router-link :to="'/addpost'" tag="button">Add post</router-link>
  <div v-if="loading">Loading...</div>
  <div v-if="error" class="error">{{ error }}</div>
  <div v-else>
    <div class="button-group">
      <button @click="getAllPosts">All Posts</button>
      <button @click="getFollowersPosts">Followers</button>
    </div>

    <div
      class="posts-container"
      v-for="post in postsStore.posts"
      :key="post['@rid']"
    >
      <Post :post="post" place="feed"></Post>
    </div>
  </div>

  <button v-if="postsStore.hasMore" @click="loadMore">Load more..</button>
</template>

<script setup>
import Post from "../components/Post.vue";
import { onMounted, ref } from "vue";
import { usePostsStore } from "../../store/usePostsStore";
import { useUserStore } from "../../store/useUserStore";
const posts = ref(null);
const loading = ref(true);
const error = ref(null);
const currentView = ref("all");

const postsStore = usePostsStore();
const userStore = useUserStore();

onMounted(async () => {
  try {
    loading.value = true;
    postsStore.resetState();
    await postsStore.getPosts();
    await userStore.getLoggedInUserInfo();
    posts.value = postsStore.posts;
  } catch (err) {
    error.value = "Failed to load the posts. Please try again later.";
    console.error(err);
  } finally {
    loading.value = false;
  }
});

const getAllPosts = async () => {
  currentView.value = "all";
  postsStore.resetState();
  await postsStore.getPosts();
  posts.value = postsStore.posts;
};

const getFollowersPosts = async () => {
  currentView.value = "followers";
  postsStore.resetState();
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
<style scoped>
.posts-container {
  max-width: 600px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
</style>
