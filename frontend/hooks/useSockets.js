import { ref } from "vue";
import io from "socket.io-client";
import { usePostsStore } from "../store/usePostsStore";
import { useUserStore } from "../store/useUserStore";

export const useSockets = () => {
  const client = ref(null);
  const postsStore = usePostsStore();
  const userStore = useUserStore();

  const socket = io("http://localhost:3000", {
    extraHeaders: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  socket.on("connect", () => {
    socket.on("newPost", (newPost) => {
      postsStore.addPost(newPost);
    });

    socket.on("newFollow", (user, followed) => {
      if (!user == userStore.id) {
        return;
      }
      userStore.addNewFollow(followed);
    });
    socket.on("newMute", (user, muted) => {
      if (!user == userStore.id) {
        return;
      }
      userStore.addNewMute(muted);
    });
  });

  client.value = socket;
};
