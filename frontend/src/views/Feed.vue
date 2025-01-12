<template>
  <div>
    <h1>FEED Z POSTAMI DLA {{ username }}</h1>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import apiDataService from "../services/serviceAPI";

const username = ref("Loading");

onMounted(() => {
  const result = getUserDetails();
  console.log(result);
});

const getUserDetails = async () => {
  try {
    const result = await apiDataService.userDetails();

    return result.data;
  } catch (error) {}
};
</script>
