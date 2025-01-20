import { defineStore } from "pinia";
import apiDataService from "../src/services/serviceAPI";

export const useUserStore = defineStore("user", {
  state: () => {
    return {
      username: null,
      id: null,
      avatar: null,
      userProfile: null,
      following: [],
      muted: [],
      loading: false,
      error: false,
    };
  },

  actions: {
    async getLoggedInUserInfo() {
      this.loading = true;
      try {
        const userInfo = await apiDataService.getLoggedInUserInfo();
        console.log(userInfo);

        this.$patch({
          ...userInfo,
        });
      } catch {
        console.error("Failed to fetch user:", err);
        this.error = "Failed to fetch user info. Please try again.";
      } finally {
        this.loading = false;
      }
    },

    async getUserProfileInfo(username) {
      this.loading = true;
      try {
        const userInfo = await apiDataService.getUserProfileInfo(username);

        this.userProfile = userInfo;
      } catch (err) {
        console.error("Failed to fetch user:", err);
        this.error = "Failed to fetch user info. Please try again.";
      } finally {
        this.loading = false;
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
