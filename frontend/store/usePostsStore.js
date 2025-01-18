import { defineStore } from "pinia";
import apiDataService from "../src/services/serviceAPI";
import { useUserStore } from "./useUserStore";

export const usePostsStore = defineStore("posts", {
  state: () => {
    return {
      // posts: {
      //   items: [],
      //   loading: false,
      //   error: null,
      // },
      // post: {
      //   loading: false,
      //   error: null,
      // },
      posts: [],
      loading: false,
      error: null,
    };
  },

  actions: {
    async addPost({ id, postedBy }) {
      const userStore = useUserStore();

      const muted = userStore.muted;

      if (muted.includes(postedBy)) {
        return;
      }

      try {
        const [newPost] = await apiDataService.getPost(id);

        this.$patch({ posts: [newPost, ...this.posts] });
      } catch {
        console.error("failed to fetch post");
      }
    },

    async getPosts() {
      this.$patch({ loading: true });

      try {
        const posts = await apiDataService.getAllPosts();
        console.log(posts);

        this.$patch({ posts });
      } catch (e) {
        this.$patch({ error: "Failed to fetch posts" });
      } finally {
        this.$patch({ loading: false });
      }
    },
  },
});
