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
  async getUserInfo() {
    const response = await apiClient.get("/user");

    return response.data;
  },

  async createNewPost(content) {
    const response = await apiClient.post("/posts/create", {
      content: content,
    });

    return response.data;
  },

  async getPost(id) {
    const response = await apiClient.get(`/posts/${id.replace("#", "")}`);

    return response.data;
  },
  async getAllPosts() {
    const response = await apiClient.get("/posts/feed");

    return response.data;
  },
};
