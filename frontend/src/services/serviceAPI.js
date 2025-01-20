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

  async createNewPost(content, imageURL) {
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
};
