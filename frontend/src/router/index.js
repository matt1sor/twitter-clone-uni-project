import { createRouter, createWebHistory } from "vue-router";
import Login from "../views/Login.vue";
import Register from "../views/Register.vue";
import Feed from "../views/Feed.vue";
import AddPost from "../views/AddPost.vue";
import Profile from "../views/Profile.vue";
import SinglePost from "../views/SinglePost.vue";

const routes = [
  {
    path: "/login",
    name: "Login",
    component: Login,
    meta: { requiresGuest: true },
  },
  {
    path: "/register",
    name: "register",
    component: Register,
    meta: { requiresGuest: true },
  },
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
    props: (route) => ({
      reply: route.query.reply || false,
      postId: route.query.postId || null,
    }),
    component: AddPost,
    meta: { requiresAuth: true },
  },
  {
    path: "/profile/:username",
    name: "profile",
    props: true,
    component: Profile,
    meta: { requiresAuth: true },
  },
  {
    path: "/posts/:postId",
    name: "SinglePost",
    props: true,
    component: SinglePost,
    meta: { requiresAuth: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to, from) => {
  const token = localStorage.getItem("token");
  const isLoggedIn = !!token;

  if (to.matched.some((route) => route.meta.requiresAuth)) {
    if (!isLoggedIn) {
      return { name: "Login" };
    }
  }

  if (to.matched.some((route) => route.meta.requiresGuest)) {
    if (isLoggedIn) {
      return { name: "feed" };
    }
  }
});

export default router;
