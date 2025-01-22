<template>
  <div class="posts-container">
    <div class="button-group" v-if="currentView">
      <button
        @click="getAllPosts"
        class="main-button"
        :class="{ active: currentView === 'all' }"
      >
        All Posts
      </button>
      <button
        @click="getFollowersPosts"
        class="main-button"
        :class="{ active: currentView === 'followers' }"
      >
        Followers
      </button>
    </div>
    <Post v-for="post in posts" :key="post['@rid']" :post="post" place="feed" />
  </div>
</template>

<style scoped>
.button-group {
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: stretch;
  align-items: center;
}

.main-button {
  width: 100%;
  background-color: transparent;
  border-radius: 0;
  border: none;

  &:hover {
    background-color: #333333;
    border: none;
  }

  &.active {
    font-weight: 700;
    background-color: #333333;
  }
}

.posts-container {
  width: 600px;
  display: flex;
  flex-direction: column;
}
</style>

<script setup>
import Post from "./Post.vue";
const props = defineProps({
  posts: {
    type: Array,
    required: true,
  },
  place: {
    type: String,
  },
  currentView: {
    type: String,
    required: false,
  },
  getAllPosts: {
    type: Function,
    required: false,
  },
  getFollowersPosts: {
    type: Function,
    required: false,
  },
});
</script>
