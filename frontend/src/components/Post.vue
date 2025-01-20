<template>
  <div class="container">
    <div class="post">
      <div v-if="props.place !== 'profile'" class="avatar-container">
        <img
          class="avatar"
          src="https://static.vecteezy.com/system/resources/previews/009/292/244/non_2x/default-avatar-icon-of-social-media-user-vector.jpg"
          alt="Profile picture"
        />
      </div>
      <div class="post-content">
        <div v-if="props.place !== 'profile'" class="about-container">
          <router-link
            :to="{ name: 'profile', params: { username: post.username } }"
            class="post-username"
            >{{ post.username }}</router-link
          >
          <button v-if="props.place == 'feed'">follow</button>
          <button v-if="props.place == 'feed'">mute</button>
        </div>

        <router-link
          class="post-text"
          :to="{ name: 'SinglePost', params: { postId: post['@rid'] } }"
        >
          <div>
            <p class="post-text">{{ post.content }}</p>
            <img class="post-image" :src="post.imageURL" alt="" />
            <span class="post-time">{{ createdAt }}</span>
          </div>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from "vue";
import { useRouter } from "vue-router";
import { DateTime } from "luxon";

const router = useRouter();

const props = defineProps({
  post: {
    type: Object,
    required: true,
  },
  place: {
    type: String,
    required: true,
  },
});

const createdAt = new DateTime(props.post.createdAt).toFormat("dd LLL yyyy");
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
