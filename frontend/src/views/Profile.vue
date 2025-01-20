<template>
  <div v-if="loading"></div>
  <div v-if="error" class="error">{{ error }}</div>
  <div v-if="profile">
    <p>{{ profile.username }}</p>

    <img
      class="avatar"
      src="https://static.vecteezy.com/system/resources/previews/009/292/244/non_2x/default-avatar-icon-of-social-media-user-vector.jpg"
      alt="Profile picture"
    />
    <p>Joined Y {{ createdAt }}</p>

    <h2>POSTS</h2>
    <div>
      <router-link
        :to="{ name: 'SinglePost', params: { postId: post['@rid'] } }"
        class="posts-container"
        v-for="post in postsStore.posts"
        :key="post['@rid']"
      >
        <Post :post="post" place="profile"></Post>
      </router-link>
    </div>
  </div>
  <div v-else><p>User NOT FOUND</p></div>
  <button v-if="postsStore.hasMore" @click="loadMore">Load more..</button>
</template>
<script setup>
import Post from "../components/Post.vue";
import { onMounted, ref, computed } from "vue";
import { usePostsStore } from "../../store/usePostsStore";
import { useUserStore } from "../../store/useUserStore";
import { DateTime } from "luxon";
const postsStore = usePostsStore();
const userStore = useUserStore();
const userPosts = ref(null);
const profile = ref(null);
const loading = ref(true);
const error = ref(null);

onMounted(async () => {
  try {
    postsStore.resetState();
    loading.value = true;
    await userStore.getUserProfileInfo(props.username);
    await postsStore.getAllPostsFromUser(props.username);
    console.log(userStore.userProfile);

    profile.value = userStore.userProfile;
    userPosts.value = postsStore.post;
  } catch (err) {
    error.value = "Failed to load the post. Please try again later.";
    console.error(err);
  } finally {
    loading.value = false;
  }
});
const loadMore = async () => {
  await postsStore.getAllPostsFromUser(props.username);
};
const props = defineProps({
  username: String,
});

const createdAt = computed(() => {
  if (!profile.value || !profile.value.createdAt) {
    return "";
  }
  return DateTime.fromISO(profile.value.createdAt).toFormat("dd LLL yyyy");
});
</script>

<style scoped>
.avatar {
  width: 50px;
  height: 50px;
  border-radius: 100%;
}
</style>
