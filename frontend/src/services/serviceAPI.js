import axios from "axios";

const apiClient = axios.create({
  baseURL: `https://localhost:3000`,
  //   withCredentials: true,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

export default {
  login(data) {
    return apiClient.post("/login", data);
  },
  register(data) {
    return apiClient.post("/register", data);
  },
};
