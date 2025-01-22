<template>
  <router-link :to="'/addpost'" tag="button" class="button"
    >Add post</router-link
  >
</template>

<style scoped>
.button {
  position: absolute;
  bottom: 20px;
  right: 20px;
  border-radius: 80px;
  background-color: white;
  color: black;
  padding-inline: 8rem;
  padding-block: 1.2rem;

  &:hover {
    background-color: #f5f5f5;
  }
}
</style>
