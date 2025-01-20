<template>
  <div class="container">
    <div>SINGLE POST</div>
    <div v-if="loading" class="loading">Loading...</div>
    <div v-if="error" class="error">{{ error }}</div>
    <div v-if="post" class="container">
      <div class="post">
        <div class="avatar-container">
          <img
            class="avatar"
            src="https://static.vecteezy.com/system/resources/previews/009/292/244/non_2x/default-avatar-icon-of-social-media-user-vector.jpg"
            alt="Profile picture"
          />
        </div>
        <div class="post-content">
          <div class="about-container">
            <router-link
              :to="{ name: 'profile', params: { username: post.username } }"
              class="post-username"
              >{{ post.username }}</router-link
            >
            <span class="post-time">{{ createdAt }}</span>
          </div>
          <div class="post-text">
            {{ post.content }}
          </div>
          <img class="post-image" :src="post.imageURL" alt="" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRouter } from "vue-router";
import { usePostsStore } from "../../store/usePostsStore";
import { DateTime } from "luxon";

const router = useRouter();
const postsStore = usePostsStore();

const props = defineProps({
  postId: String,
});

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
    await postsStore.getOnePost(props.postId);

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
