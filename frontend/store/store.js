import { defineStore } from "pinia";
import io from "socket.io-client";

export const useSocketStore = defineStore("socket", {
  state: () => {
    return {
      socket: null,
      posts: [],
      connectionPromise: null,
    };
  },

  actions: {
    connect() {
      this.socket = io("http://localhost:3000/connect", {
        extraHeaders: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      this.connectionPromise = new Promise((resolve) => {
        this.socket.on("connect", () => {
          console.log("# Socket.io: połączono");
          resolve();
        });
      });

      this.socket.emit("allPosts");
      this.socket.on("allPosts", (data) => {
        console.log(data);
      });

      return this.connectionPromise;
    },
  },
});
