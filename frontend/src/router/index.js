import { createRouter, createWebHistory } from "vue-router";
import Login from "../views/Login.vue";
import Register from "../views/Register.vue";
import Feed from "../views/Feed.vue";
import AddPost from "../views/AddPost.vue";

const routes = [
  { path: "/login", name: "Login", component: Login },
  { path: "/register", name: "register", component: Register },
  { path: "/", name: "home", redirect: "/login" },
  {
    path: "/feed",
    name: "feed",
    component: Feed,
    meta: { requiresAuth: true },
  },
  {
    path: "/addpost",
    name: "newpost",
    component: AddPost,
    meta: { requiresAuth: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to, from) => {
  if (to.matched.some((route) => route.meta.requiresAuth)) {
    if (localStorage.getItem("token") == null && to.name !== "Login") {
      return { name: "Login" };
    }
  }
});

export default router;
