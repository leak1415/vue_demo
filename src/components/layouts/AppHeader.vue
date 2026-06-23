<template>
  <header class="header">
    <h3>PNC Partnership System</h3>

    <nav>
      <router-link
        v-for="menu in menuItems"
        :key="menu.path"
        :to="menu.path"
      >
        {{ menu.name }}
      </router-link>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref } from "vue";

const menuItems = ref([
  { path: "/", name: "Home" },
  { path: "/about", name: "About" },
  { path: "/contact", name: "Contact" },
]);
</script>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 20px;
  background: #f5f5f5;
}

nav {
  display: flex;
  gap: 15px;
}

a {
  text-decoration: none;
  color: black;
}

.router-link-exact-active {
  color: blue;
  border-bottom: 2px solid blue;
}
</style>
