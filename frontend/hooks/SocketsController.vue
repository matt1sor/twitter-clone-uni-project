<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import io from "socket.io-client";
import { usePostsStore } from "../store/usePostsStore";
import { useUserStore } from "../store/useUserStore";

const socketRef = ref(null);
const postsStore = usePostsStore();
const userStore = useUserStore();

onMounted(() => {
  // console.log("CONNECTING");
  const socket = io(import.meta.env.VITE_SOCKETS_URL, {
    extraHeaders: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  socket.on("connect", () => {
    socket.on("newPost", (newPost) => {
      if (newPost.postedBy == userStore.id) {
        return;
      }

      postsStore.addPost(newPost);
    });

    // socket.on("newFollow", (data) => {
    //   if (data.user != userStore.id) {
    //     return;
    //   }
    //   userStore.addNewFollow(data.followed);
    // });

    // socket.on("newMute", (data) => {
    //   if (data.user != userStore.id) {
    //     return;
    //   }

    //   userStore.addNewMute(data.muted);
    //   postsStore.filterNewMute(data.muted);
    // });

    // socket.on("disconnect", () => {
    //   socket.disconnect();
    // });

    socketRef.value = socket;
  });
});

onUnmounted(() => {
  socketRef.value?.close();
});
</script>

<template></template>
