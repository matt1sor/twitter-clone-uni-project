import axios from "axios";

const apiClient = axios.create({
  baseURL: `http://localhost:3000`,
  //   withCredentials: true,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default {
  async login(data) {
    const { data: token } = await apiClient.post("/auth/login", data);

    localStorage.setItem("token", token);
    localStorage.setItem("loggedInAt", new Date().toISOString());

    window.dispatchEvent(new CustomEvent("authChanged", {}));
  },
  async register(data) {
    return apiClient.post("/auth/register", data);
  },
  async getLoggedInUserInfo() {
    const response = await apiClient.get(`/user`);

    return response.data;
  },

  async getUserProfileInfo(username) {
    const response = await apiClient.get(`/user/${username}`);

    return response.data;
  },

  async createNewPost(content, imageURL, reply, postId) {
    if (reply != false && postId != null) {
      const response = await apiClient.post(
        "/posts/reply",
        { content: content, imageURL: imageURL },
        {
          params: {
            reply: true,
            postId: postId,
          },
        }
      );
      return response.data;
    }

    const response = await apiClient.post("/posts/create", {
      content: content,
      imageURL: imageURL,
    });

    return response.data;
  },

  async getPost(id) {
    const response = await apiClient.get(`/posts/${id.replace("#", "")}`);

    return response.data;
  },
  async getAllPosts(limit, offset) {
    const response = await apiClient.get("/posts/feed", {
      params: {
        limit: limit,
        offset: offset,
      },
    });

    return response.data;
  },

  async getAllFollowersPosts(limit, offset) {
    const response = await apiClient.get("/posts/feed/follow", {
      params: {
        limit: limit,
        offset: offset,
      },
    });

    return response.data;
  },

  async getAllPostsFromUser(username, limit, offset) {
    const response = await apiClient.get(`/posts/`, {
      params: {
        username: username,
        limit: limit,
        offset: offset,
      },
    });

    return response.data;
  },

  async getAllReplysToPost(postId, limit, offset) {
    const response = await apiClient.get(`/posts/replys/`, {
      params: {
        replyTo: postId,
        limit: limit,
        offset: offset,
      },
    });

    return response.data;
  },

  async addNewFollow(follower) {
    const response = await apiClient.post(`/user/follow/${follower}`);
    return response;
  },

  async unFollowUser(user) {
    console.log(user);

    const response = await apiClient.post(`/user/unfollow/${user}`);
    return response;
  },

  async addNewMute(muted) {
    const response = await apiClient.post(`/user/mute/${muted}`);
    return response;
  },
};
