<template>
  <div class="container">
    <div class="post" v-on:click="onPostClickHandler">
      <div v-if="props.place !== 'profile'" class="avatar-container">
        <img
          class="avatar"
          src="https://static.vecteezy.com/system/resources/previews/009/292/244/non_2x/default-avatar-icon-of-social-media-user-vector.jpg"
          alt="Profile picture"
        />
      </div>
      <div class="post-content">
        <div v-if="props.place !== 'profile'" class="about-container">
          <span
            class="post-username"
            @click.stop.prevent
            v-on:click="onUsernameClickHandler"
            >{{ post.username }}</span
          >

          <span class="post-time">{{ createdAt }}</span>
          <div v-if="post.username !== userStore.username">
            <button
              v-if="isFollowing(post.username, post.postedBy)"
              @click.stop.prevent="
                onUnFollowClickHandler(post.username, post.postedBy)
              "
            >
              Unfollow
            </button>
            <button
              v-else
              @click.stop.prevent="
                onFollowClickHandler(post.username, post.postedBy)
              "
            >
              Follow
            </button>
          </div>

          <div v-if="post.username != userStore.username">
            <button
              v-if="props.place == 'feed'"
              @click.stop.prevent="
                onMuteClickHandler(post.username, post.postedBy)
              "
            >
              mute
            </button>
          </div>
        </div>
        <div>
          <p class="post-text">{{ post.content }}</p>
        </div>
        <div class="image">
          <img class="post-image" :src="post.imageURL" alt="" />
        </div>

        <router-link
          :to="{
            name: 'newpost',
            query: { reply: true, postId: post['@rid'] },
          }"
          tag="button"
          class="reply-link"
          @click.stop.prevent
          >Reply</router-link
        >
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from "vue";
import { useRouter } from "vue-router";
import { DateTime } from "luxon";
import { useUserStore } from "../../store/useUserStore";
import { usePostsStore } from "../../store/usePostsStore";

const userStore = useUserStore();
const postsStore = usePostsStore();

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

const onUsernameClickHandler = () => {
  // event.stopPropagation();
  router.push({ name: "profile", params: { username: props.post.username } });
};

const onPostClickHandler = () => {
  router.push({ name: "SinglePost", params: { postId: props.post["@rid"] } });
};

const onMuteClickHandler = (username, id) => {
  userStore.addNewMute(username, id);
  postsStore.filterOutNewMute(id);
};

const isFollowing = (username, id) => {
  const following = userStore.following.includes(id);

  return following;
};
const onFollowClickHandler = (username, id) => {
  const profile = { username: username, "@rid": id };

  userStore.addNewFollow(profile);
};

const onUnFollowClickHandler = (username, id) => {
  const profile = { username: username, "@rid": id };
  userStore.unFollowUser(profile);
};

const createdAt = new DateTime(props.post.createdAt).toFormat("dd LLL yyyy");
</script>

<style scoped>
.container {
  padding-inline: 16px;
  border: 4px white;
  padding: 15px;
}

.post {
  cursor: pointer;
  display: grid;
  grid-template-columns: 50px auto;
  column-gap: 10px;
  background-color: #474747;
  padding: 16px;
  border-radius: 10px;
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
  overflow: hidden;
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
  max-width: 100%;
}

.reply-link {
  align-self: flex-end;
  font-weight: 400;
  margin-right: 10px;
  color: rgb(29, 155, 240);
  cursor: pointer;
}
</style>
