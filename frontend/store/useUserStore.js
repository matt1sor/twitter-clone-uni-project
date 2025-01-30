import { defineStore } from "pinia";
import apiDataService from "../src/services/serviceAPI";

const getInitialState = () => {};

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
      this.$reset();
      this.loading = true;

      try {
        const userInfo = await apiDataService.getLoggedInUserInfo();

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
    async addNewFollow(follow) {
      try {
        await apiDataService.addNewFollow(follow.username);

        this.following.push(follow["@rid"]);
      } catch (error) {
        console.error("Failed to follow user");
        this.error = "Failed to follow user. Please try again.";
      }
    },
    async addNewMute(muted_username, muted_id) {
      try {
        await apiDataService.addNewMute(muted_username);

        this.muted.push(muted_id);
      } catch (error) {
        console.error("Failed to mute user:");
        this.error = "Failed to mute user. Please try again.";
      }
    },

    async unFollowUser(profile) {
      try {
        await apiDataService.unFollowUser(profile.username);

        this.following = this.following.map((el) => el !== profile["@rid"]);
        this;
      } catch (error) {
        console.error("Failed to mute user:");
        this.error = "Failed to mute user. Please try again.";
      }
    },
  },
});
