<template>
  <div v-if="loading"></div>
  <div v-if="error" class="error">{{ error }}</div>
  <div v-if="profile" class="profile-container">
    <img
      class="avatar"
      src="https://static.vecteezy.com/system/resources/previews/009/292/244/non_2x/default-avatar-icon-of-social-media-user-vector.jpg"
      alt="Profile picture"
    />
    <div class="profile-info">
      <span>@{{ profile.username }}</span>

      <span>{{ createdAt }}</span>
      <!-- <p>Following</p>
      <p>Muted</p> -->
      <div
        v-if="profile.username === userStore.username"
        class="stats-container"
      >
        <span class="stat-item">Following: 3</span>
        <span class="stat-item">Muted: 10</span>
      </div>
      <button
        v-if="profile.username !== userStore.username"
        @click="onFollowClickHandler(profile)"
      >
        {{ followButtonContent }}
      </button>
    </div>
  </div>
  <Posts :posts="postsStore.posts" />
  <button v-if="postsStore.hasMore" @click="loadMore">Load more..</button>
</template>
<script setup>
import Posts from "../components/Posts.vue";
import { onMounted, ref, computed, watch } from "vue";
import { usePostsStore } from "../../store/usePostsStore";
import { useUserStore } from "../../store/useUserStore";
import { DateTime } from "luxon";
const props = defineProps({
  username: String,
});
const postsStore = usePostsStore();
const userStore = useUserStore();
const userPosts = ref(null);
const profile = ref(null);
const loading = ref(true);
const error = ref(null);

const loadProfile = async () => {
  try {
    postsStore.resetState();
    loading.value = true;

    await userStore.getUserProfileInfo(props.username);
    await postsStore.getAllPostsFromUser(props.username);

    profile.value = userStore.userProfile;
    userPosts.value = postsStore.post;
  } catch (err) {
    error.value = "Failed to load the post. Please try again later.";
    console.error(err);
  } finally {
    loading.value = false;
  }
};

watch(
  () => props.username,
  async (newUsername, oldUsername) => {
    if (newUsername === oldUsername) return;

    await loadProfile();
  }
);

onMounted(async () => {
  await loadProfile();
});

const loadMore = async () => {
  await postsStore.getAllPostsFromUser(props.username);
};

const isFollowing = (profile) => {
  const following = userStore.following.includes(profile["@rid"]);

  return following;
};

const followButtonContent = isFollowing(profile) ? "Unfollow" : "Follow";

const onFollowClickHandler = (profile) => {
  if (isFollowing(profile)) {
    userStore.unFollowUser(profile);
  } else {
    userStore.addNewFollow(profile);
  }
};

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
.profile-container {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 20px;
  align-items: flex-start;
}
.profile-info {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-start;
}
.stats-container {
  display: flex;
  flex-direction: row;
  gap: 10px;
}
.stat-item {
  color: gray;
  cursor: pointer;

  &:hover {
    color: darkgray;
  }
}
</style>
