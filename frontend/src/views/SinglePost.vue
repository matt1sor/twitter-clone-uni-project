<template>
  <div class="container">
    <div>SINGLE POST</div>
    <div v-if="loading" class="loading">Loading...</div>
    <div v-if="error" class="error">{{ error }}</div>
    <div v-if="post" class="container">
      <Post :post="post" place="feed"></Post>
      <h2>Replys</h2>
      <div>
        <div
          v-if="postsStore.posts"
          class="posts-container"
          v-for="post in postsStore.posts"
          :key="post['@rid']"
        >
          <Post :post="post" place="feed"></Post>
        </div>
        <p v-else>No replys yet. Be first to reply!!</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import Post from "../components/Post.vue";
import { ref, onMounted, computed, watch } from "vue";
import { useRouter, useRoute } from "vue-router";
import { usePostsStore } from "../../store/usePostsStore";
import { DateTime } from "luxon";

const router = useRouter();
const route = useRoute();
const postsStore = usePostsStore();

watch(
  () => route.params.postId,
  async (newPostId) => {
    await postsStore.resetState();
    await postsStore.getOnePost(newPostId);
    await postsStore.getAllReplys(newPostId);

    post.value = postsStore.post;
  }
);

// const props = defineProps({
//   postId: String,
// });

const createdAt = computed(() => {
  return post.value?.createdAt
    ? DateTime.fromISO(post.value.createdAt).toFormat("dd LLL yyyy")
    : "";
});

const post = ref(null);
const loading = ref(true);
const error = ref(null);

onMounted(async () => {
  try {
    loading.value = true;
    error.value = null;

    postsStore.resetState();
    await postsStore.getOnePost(route.params.postId);
    await postsStore.getAllReplys(route.params.postId);

    post.value = postsStore.post;
  } catch (err) {
    error.value = "Failed to load the post. Please try again later.";
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.container {
  padding-inline: 16px;
}

.post {
  display: grid;
  grid-template-columns: 50px auto;
  column-gap: 10px;
}

.avatar-container {
  grid-column-start: 1;
  grid-column-end: 2;
  width: 100%;
}

.avatar {
  width: 100%;
  height: 50px;
  border-radius: 100%;
}

.post-content {
  grid-column-start: 2;
  grid-column-end: 3;
  display: flex;
  flex-direction: column;
}

.about-container {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  gap: 10px;
}

.post-username {
  font-weight: 700;
}

.post-time {
  color: rgb(113, 118, 123);
}

.post-text {
  text-align: start;
  white-space: pre;
}

.post-image {
  border-radius: 20px;
  margin-top: 12px;
  max-width: 500px;
}
</style>
