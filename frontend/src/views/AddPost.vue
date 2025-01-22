<template>
  <p v-if="reply">Reply</p>
  <p v-else>New Post</p>
  <form @submit.prevent="submitForm">
    <div>
      <textarea
        class="textarea"
        type="content"
        v-model="content"
        placeholder="content"
        required
      />
    </div>
    <div>
      <input type="url" placeholder="link to image" v-model="imageURL" />
    </div>
    <button type="submit">Create</button>
  </form>
</template>

<script setup>
import { onMounted, ref, defineProps } from "vue";
import apiDataService from "../services/serviceAPI";
import { useUserStore } from "../../store/useUserStore";
import { useRouter } from "vue-router";
const router = useRouter();
const userStore = useUserStore();
const error = ref(false);
const content = ref("");
const imageURL = ref("");

onMounted(() => {
  userStore.getLoggedInUserInfo();
});

const submitForm = async () => {
  error.value = false;

  try {
    if (props.reply != false && props.postId != null) {
      await apiDataService.createNewPost(
        content.value,
        imageURL.value,
        props.reply,
        props.postId
      );
      router.go(-1);
      return;
    }
    await apiDataService.createNewPost(content.value, imageURL.value);
    router.push("/feed");
  } catch (e) {
    console.log(e.response.data);
    error.value = true;
  }
};

const props = defineProps({
  reply: {
    type: [String, Boolean],
    default: false,
  },
  postId: {
    type: String,
    default: null,
  },
});
</script>

<style scoped>
.textarea {
  width: 100%;
  height: 150px;
}

button {
  margin: 10px;
}
</style>
