<template>
  <p>New Post</p>
  <form @submit.prevent="submitForm">
    <div>
      <label for="content">Content</label>
      <textarea
        type="content"
        v-model="content"
        placeholder="content"
        required
      />
    </div>
    <div>
      <label for="image">Img link</label>
      <input type="url" placeholder="link to image" v-model="imageURL" />
    </div>
    <button type="submit">Create</button>
  </form>
</template>

<script setup>
import { onMounted, ref } from "vue";
import apiDataService from "../services/serviceAPI";
import { useUserStore } from "../../store/useUserStore";
import { useRouter } from "vue-router";
const router = useRouter();
const userStore = useUserStore();
const error = ref(false);
const content = ref("");
const imageURL = ref("");

onMounted(() => {
  userStore.getInfo();
});

const submitForm = async () => {
  error.value = false;

  try {
    await apiDataService.createNewPost(content.value, imageURL.value);
    router.push("/feed");
  } catch (e) {
    console.log(e.response.data);
    error.value = true;
  }
};
</script>
