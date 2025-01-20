import { defineStore } from "pinia";
import apiDataService from "../src/services/serviceAPI";
import { useUserStore } from "./useUserStore";
import Profile from "../src/views/Profile.vue";

export const usePostsStore = defineStore("posts", {
  state: () => {
    return {
      // feed: {
      //   posts: [],
      //   limit: 2,
      //   offset: 0,
      //   hasMore: true,
      //   loading: false,
      //   error: null,
      // },
      // profile: {
      //   posts: [],
      //   limit: 2,
      //   offset: 0,
      //   hasMore: true,
      //   loading: false,
      //   error: null,
      // },

      // singlePost: {
      //   post: null,
      //   replys: [],
      //   limit: 2,
      //   offset: 0,
      //   hasMore: true,
      //   loading: false,
      //   error: null,
      // },

      posts: [],
      post: null,
      limit: 2,
      offset: 0,
      hasMore: true,
      loading: false,
      error: null,
    };
  },

  actions: {
    async getOnePost(id) {
      this.loading = true;
      this.error = null;

      try {
        const [newPost] = await apiDataService.getPost(id);

        this.post = newPost;
      } catch (err) {
        console.error("Failed to fetch post:", err);
        this.error = "Failed to fetch the post.";
      } finally {
        this.loading = false;
      }
    },

    async getPosts() {
      if (this.loading) return;
      this.loading = true;
      this.error = null;

      try {
        const newposts = await apiDataService.getAllPosts(
          this.limit,
          this.offset
        );

        this.posts.push(...newposts);
        this.offset += this.limit;
        this.hasMore = newposts.length === this.limit;
      } catch (err) {
        console.error("Failed to fetch posts:", err);
        this.error = "Failed to fetch posts.";
      } finally {
        this.loading = false;
      }
    },
    async getAllPostsFromUser(username) {
      if (this.loading) return;
      this.loading = true;
      this.error = null;

      try {
        const newposts = await apiDataService.getAllPostsFromUser(
          username,
          this.limit,
          this.offset
        );

        this.posts.push(...newposts);
        this.offset += this.limit;
        this.hasMore = newposts.length === this.limit;
      } catch (err) {
        console.error("Failed to fetch posts:", err);
        this.error = "Failed to fetch posts.";
      } finally {
        this.loading = false;
      }
    },

    async getFollwersPosts() {
      if (this.loading) return;
      this.loading = true;
      this.error = null;

      try {
        const newposts = await apiDataService.getAllFollowersPosts(
          this.limit,
          this.offset
        );

        this.posts.push(...newposts);
        this.offset += this.limit;
        this.hasMore = newposts.length === this.limit;
      } catch (err) {
        console.error("Failed to fetch followers posts:", err);
        this.error = "Failed to fetch followers posts.";
      } finally {
        this.loading = false;
      }
    },

    async addPost({ id, postedBy }) {
      const userStore = useUserStore();
      const muted = userStore.muted;

      if (muted.includes(postedBy)) return;

      try {
        const [newPost] = await apiDataService.getPost(id);
        this.posts.unshift(newPost);
      } catch (err) {
        console.error("Failed to add post:", err);
        this.error = "Failed to add the post.";
      }
    },

    async resetState() {
      this.posts = [];
      this.loading = false;
      this.limit = 2;
      this.offset = 0;
    },
  },
});
