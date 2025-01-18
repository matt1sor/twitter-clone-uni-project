import { defineStore } from "pinia";
import apiDataService from "../src/services/serviceAPI";

export const useUserStore = defineStore("user", {
  state: () => {
    return {
      username: null,
      id: null,
      following: [],
      muted: [],
      loading: false,
      error: false,
    };
  },

  actions: {
    async getInfo() {
      try {
        const userInfo = await apiDataService.getUserInfo();

        this.$patch({
          ...userInfo,
        });
      } catch {
        console.error("failed to fetch user");
      }
    },
    async addNewFollow(id) {
      try {
      } catch {}
    },
    async addNewMute(id) {
      try {
      } catch {}
    },
  },
});
