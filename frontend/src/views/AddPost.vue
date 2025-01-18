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

onMounted(() => {
  userStore.getInfo();
});

const submitForm = async () => {
  error.value = false;
  // const data = {
  //   username: userStore.username,
  //   content: content.value,
  // };
  // console.log(data);

  try {
    await apiDataService.createNewPost(content.value);
    router.push("/feed");
  } catch (e) {
    console.log(e.response.data);
    error.value = true;
  }
};
</script>
