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
  register(data) {
    return apiClient.post("/auth/register", data);
  },
  userDetails() {
    return apiClient.get("/user");
  },
};
